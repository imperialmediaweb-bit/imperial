/* eslint-disable @typescript-eslint/no-explicit-any */
// Blog automat. Apelat zilnic de cron (Bearer CRON_SECRET sau ?key=); publică doar dacă au trecut 2 zile.
// ?action=approve&id=X&t=TOKEN — linkul din emailul de aprobare (primele 3 articole).
import { NextResponse, after } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { runAutoBlog, approveToken, afterPublish } from "@/lib/auto-blog";
import { getPool, ensureSchema } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function GET(req: Request) {
  return handle(req);
}
export async function POST(req: Request) {
  return handle(req);
}

async function handle(req: Request) {
  const u = new URL(req.url);

  if (u.searchParams.get("action") === "approve") {
    const id = Number(u.searchParams.get("id"));
    const t = u.searchParams.get("t") ?? "";
    if (!id || !process.env.CRON_SECRET || !same(t, approveToken(id))) {
      return new NextResponse("Link invalid.", { status: 401 });
    }
    const pool = getPool();
    if (!pool) return new NextResponse("Fără bază de date.", { status: 503 });
    await ensureSchema();
    const r = await pool.query(
      `UPDATE blog_posts SET status='published', published_at=NOW() WHERE id=$1 AND status='pending' RETURNING slug`,
      [id]
    );
    if (!r.rows[0]) return new NextResponse("Articolul e deja publicat sau nu există.", { status: 200 });
    const log = await afterPublish(id);
    return new NextResponse(
      `<meta charset="utf-8"><p>✅ Publicat: <a href="/blog/${r.rows[0].slug}">/blog/${r.rows[0].slug}</a></p><p>${log.join("<br>")}</p>`,
      { headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
  }

  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  const key = u.searchParams.get("key") ?? "";
  const auth = req.headers.get("authorization") ?? "";
  if (!same(auth, `Bearer ${secret}`) && !same(key, secret)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  // Scrierea durează câteva minute (peste limita de 100s a Cloudflare): răspundem imediat
  // și lucrăm în fundal; rezultatul vine pe email (publicat sau motivul respingerii).
  const force = u.searchParams.get("force") === "1";
  after(async () => {
    try {
      const res = await runAutoBlog({ force });
      console.log("[blog-auto]", JSON.stringify(res));
    } catch (e: any) {
      console.error("[blog-auto] eroare:", e?.message ?? e);
    }
  });
  return NextResponse.json({ ok: true, status: "started" });
}
