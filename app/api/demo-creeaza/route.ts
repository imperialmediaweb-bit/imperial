// Creează un demo personalizat din pozele făcute de Bogdan la firmă (logo, bannere, local).
// Protejat cu un cod de acces (variabila DEMO_CODE din Railway). AI-ul extrage DOAR ce
// se vede în poze: culoarea logo-ului, serviciile și prețurile scrise pe bannere.

import { NextResponse } from "next/server";
import { CLAUDE_MODEL, getAnthropic } from "@/lib/ai";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { saveCustomDemo, type DemoCustomData } from "@/lib/demo-custom";
import { getDemo } from "@/lib/demos";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

type Body = {
  code?: string;
  domeniu?: string;
  nume?: string;
  telefon?: string;
  oras?: string;
  logo?: string; // data URI jpeg
  bannere?: string[]; // data URI jpeg
  poze?: string[]; // data URI jpeg (local, produse)
};

const isJpeg = (s: unknown): s is string => typeof s === "string" && s.startsWith("data:image/jpeg;base64,") && s.length < 3_000_000;

async function readPhotos(logo: string | undefined, bannere: string[], domeniu: string) {
  const imgs = [...(logo ? [logo] : []), ...bannere].slice(0, 4);
  if (imgs.length === 0 || !process.env.ANTHROPIC_API_KEY) return {};
  const resp = await getAnthropic().messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 700,
    messages: [{
      role: "user",
      content: [
        ...imgs.map((d) => ({ type: "image" as const, source: { type: "base64" as const, media_type: "image/jpeg" as const, data: d.split(",")[1] } })),
        { type: "text" as const, text:
`Pozele sunt de la o firmă din domeniul „${domeniu}”${logo ? " (prima poză e logo-ul)" : ""}. Răspunde DOAR cu JSON valid, fără alt text:
{"accent":"#rrggbb","dark":false,"tagline":"","servicii":[{"name":"","price":""}]}
Reguli stricte:
- accent = culoarea principală a logo-ului (sau a firmei, dacă nu e logo), în hex.
- dark = true dacă identitatea firmei e pe fond închis.
- servicii = DOAR serviciile/produsele scrise efectiv în poze (bannere, meniuri, afișe), maxim 10; price exact cum scrie (ex. „35 lei”), sau "" dacă nu e scris. Nu inventa nimic.
- tagline = un slogan scris efectiv în poze, sau "".` },
      ],
    }],
  });
  const text = resp.content.find((b) => b.type === "text");
  if (!text || text.type !== "text") return {};
  const m = text.text.match(/\{[\s\S]*\}/);
  if (!m) return {};
  try {
    const j = JSON.parse(m[0]);
    const servicii = Array.isArray(j.servicii)
      ? j.servicii
          .filter((s: { name?: unknown }) => typeof s?.name === "string" && s.name.trim())
          .slice(0, 10)
          .map((s: { name: string; price?: unknown }) => ({ name: s.name.trim().slice(0, 80), price: typeof s.price === "string" && s.price.trim() ? s.price.trim().slice(0, 30) : "la cerere" }))
      : [];
    return {
      accent: typeof j.accent === "string" ? j.accent : undefined,
      dark: typeof j.dark === "boolean" ? j.dark : undefined,
      tagline: typeof j.tagline === "string" ? j.tagline.slice(0, 120) : undefined,
      servicii,
    };
  } catch {
    return {};
  }
}

export async function POST(req: Request) {
  const expected = process.env.DEMO_CODE;
  if (!expected) return NextResponse.json({ error: "Creatorul de demo-uri nu e activat încă (lipsește DEMO_CODE în Railway)." }, { status: 503 });
  if (!rateLimit(`demo-creeaza:${getClientIp(req)}`, 20, 60 * 60 * 1000)) {
    return NextResponse.json({ error: "Prea multe demo-uri într-o oră. Încearcă mai târziu." }, { status: 429 });
  }

  let b: Body;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Date invalide." }, { status: 400 }); }
  if (b.code !== expected) return NextResponse.json({ error: "Cod de acces greșit." }, { status: 401 });

  const domeniu = String(b.domeniu ?? "");
  const nume = String(b.nume ?? "").trim().slice(0, 60);
  if (!getDemo(domeniu) || nume.length < 2) return NextResponse.json({ error: "Alege domeniul și scrie numele firmei." }, { status: 400 });

  const logo = isJpeg(b.logo) ? b.logo : undefined;
  const bannere = (b.bannere ?? []).filter(isJpeg).slice(0, 3);
  const poze = (b.poze ?? []).filter(isJpeg).slice(0, 4);

  // pozele se urcă pe Cloudinary; cele cu localul/produsele devin hero + galerie
  const up = async (d: string) => (await uploadImageToCloudinary(d, "demo-firme"))?.url ?? null;
  const [logoUrl, ...pozeUrls] = await Promise.all([logo ? up(logo) : Promise.resolve(null), ...[...poze, ...bannere].map(up)]);

  let ai: Partial<DemoCustomData> = {};
  try { ai = await readPhotos(logo, bannere, getDemo(domeniu)!.domain); } catch (e) { console.error("[demo-creeaza] AI:", e); }

  const data: DemoCustomData = {
    domeniu,
    nume,
    telefon: String(b.telefon ?? "").replace(/[^\d+ ]/g, "").slice(0, 20) || undefined,
    oras: String(b.oras ?? "").trim().slice(0, 40) || undefined,
    logo: logoUrl ?? undefined,
    poze: pozeUrls.filter((u): u is string => !!u),
    ...ai,
  };
  const id = await saveCustomDemo(data);
  if (!id) return NextResponse.json({ error: "Baza de date nu e disponibilă." }, { status: 503 });
  return NextResponse.json({ ok: true, id, url: `/demo/f/${id}`, servicii: data.servicii?.length ?? 0 });
}
