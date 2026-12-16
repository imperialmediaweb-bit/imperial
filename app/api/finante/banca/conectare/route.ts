// Pornește conectarea la Banca Transilvania (doar admin): întoarce linkul spre autentificarea în BT.
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { audit, requireUser, signState } from "@/lib/finante/auth";
import { bankingConfigured, startAuth } from "@/lib/finante/enablebanking";
import { publicOrigin } from "@/lib/finante/public-origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const u = await requireUser("admin");
  if (!u) return NextResponse.json({ error: "Neautorizat" }, { status: 401 });
  if (!bankingConfigured()) return NextResponse.json({ error: "Lipsesc ENABLEBANKING_APP_ID / ENABLEBANKING_PRIVATE_KEY în Railway." }, { status: 503 });
  const origin = publicOrigin(req);
  const b = await req.json().catch(() => ({}));
  const firma = Number(b?.firma) || 0;
  const state = signState(`${Date.now()}-${firma}-${randomBytes(6).toString("hex")}`);
  try {
    const url = await startAuth(`${origin}/api/finante/banca/callback`, state);
    await audit(u.email, "banca-conectare-start");
    return NextResponse.json({ url });
  } catch (e: any) {
    const msg = String(e?.message ?? e).slice(0, 500);
    console.error("[banca/conectare]", msg);
    // 400, nu 502: Cloudflare înlocuiește răspunsurile 502 cu pagina lui și ascunde mesajul.
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
