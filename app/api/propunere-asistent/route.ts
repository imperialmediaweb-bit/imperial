// Asistentul demo din propunerea pentru senatorul Ovidiu Jitaru („Întreabă senatorul”).
// Răspunde DOAR din date publice verificate (senat.ro, presă); nu vorbește în numele lui.

import { NextResponse } from "next/server";
import { CLAUDE_MODEL, getAnthropic } from "@/lib/ai";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { INITIATIVE, PRESA } from "@/lib/propunere-jitaru";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Turn = { role: "user" | "assistant"; content: string };

const FAPTE = `Ovidiu Jitaru — senator PNL, ales în Circumscripția nr. 7 Botoșani (01.12.2024, validat 21.12.2024).
Secretar al Comisiei pentru energie, infrastructură energetică și resurse minerale; membru al Comisiei pentru comunicații, tehnologia informației și inteligență artificială; membru al Grupului parlamentar de prietenie cu Danemarca.
Antreprenor: a fondat Elsaco în 1994 la Botoșani, alături de Valeriu Iftime, Petru Parfenov și Doru Popa (grup cu afaceri de circa 180 de milioane de euro în 2023, conform presei).
Inițiative legislative (senat.ro):
${INITIATIVE.map((i) => `- ${i.nr}: ${i.titlu} — ${i.rol}; ${i.stadiu}`).join("\n")}
Apariții recente în presă (doar titluri):
${PRESA.map((p) => `- ${p.data}, ${p.sursa}: ${p.titlu}`).join("\n")}`;

export async function POST(req: Request) {
  if (!rateLimit(`prop-asist:${getClientIp(req)}`, 20, 10 * 60_000)) {
    return NextResponse.json({ error: "Prea multe întrebări. Reveniți în câteva minute." }, { status: 429 });
  }
  let body: { messages?: Turn[] };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Date invalide." }, { status: 400 }); }
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-10)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Date invalide." }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "Asistentul nu e disponibil momentan." }, { status: 503 });

  try {
    const resp = await getAnthropic().messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 350,
      system: `Ești asistentul de pe site-ul senatorului Ovidiu Jitaru (variantă demonstrativă) și răspunzi cetățenilor în română, scurt (2–4 propoziții), politicos și concret.
Date publice:
${FAPTE}
Reguli stricte: folosește DOAR datele de mai sus. Nu inventa poziții, promisiuni, declarații sau cifre și nu vorbi la persoana întâi în numele senatorului. Ce nu știi: spui că cabinetul parlamentar revine cu răspunsul și ceri numele și telefonul. Pentru o problemă sau o audiență ceri localitatea, descrierea și un telefon, apoi spui că cererea ajunge la cabinet. Fără atacuri politice.`,
      messages,
    });
    const reply = resp.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("").trim();
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("[propunere-asistent]", e);
    return NextResponse.json({ error: "Asistentul a avut o problemă. Încercați din nou." }, { status: 502 });
  }
}
