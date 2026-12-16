// Asistentul de vânzări pentru echipă (Bogdan): știe prețurile, pachetele, regulile și
// răspunsurile la obiecții. Prețurile vin DIRECT din cod (aceleași ca pe site), deci se
// actualizează singure. Protejat cu DEMO_CODE (variabilă Railway).

import { NextResponse } from "next/server";
import { CLAUDE_MODEL, getAnthropic } from "@/lib/ai";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { SITE_START_ADDONS, addonPriceLabel } from "@/lib/site-start-addons";
import { SHOP_ADDONS, SHOP_BASE } from "@/lib/shop-addons";
import { packages } from "@/lib/packages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Turn = { role: "user" | "assistant"; content: string };

const lei = (n: number) => `${n.toLocaleString("ro-RO")} lei`;

function knowledge(): string {
  return `PACHETE (de pe site):
${packages.map((p) => `- ${p.name}: ${p.price}${p.priceUnit ?? ""} (${p.priceNote})`).join("\n")}

SITE START (1.500 lei) — opționale cu preț fix:
${SITE_START_ADDONS.map((a) => `- ${a.name}: ${addonPriceLabel(a)} — ${a.desc}`).join("\n")}

MAGAZIN ONLINE — Magazin Start ${lei(SHOP_BASE)} (design unic, până la 30 de produse, coș, comenzi, plată ramburs). Opțiuni:
${SHOP_ADDONS.map((a) => `- ${a.name}: ${addonPriceLabel(a)} — ${a.desc}`).join("\n")}

ALTE PREȚURI ESTIMATIVE (lei):
- Site complet, pe măsură: de la 3.500 · Site cu funcții (programări, plăți, conturi): de la 7.500
- Redesign site vechi: 1.500 (mic) / 3.500 (complet) / 7.500 (cu funcții); mutăm conținutul, păstrăm pozițiile din Google
- Site primărie: de la 7.000 (Monitorul Oficial Local, transparență, accesibilitate, asistent AI, import site vechi, găzduire)
- Politician / persoană publică: ~5.600 (site autonom: Senat/presă/Facebook automat + asistent AI); complet ~9.600
- Aplicații web / platforme: de la 17.500
- Fără site: Pachet Start Online (Facebook + Google Business + logo simplu) 500
- Funcții în plus (interval orientativ): funcție simplă 750–1.500 · programări/conturi complexe 1.200–2.000 · legătură cu alt program (facturare, stocuri, ERP) 2.500–5.000 · modul mare de la 2.500, cu ofertă separată
- Administrare lunară (găzduire + domeniu incluse): 100 · cu asistent AI 200 · Complet 300 (cu articol de presă lunar)

CADOURI: la orice site — Radiografia Afacerii (299 lei), articol în Botoșani Expres, campanie 5 zile pe Facebook; la site complet și magazin — promovare în 50 de ziare (1.500 lei).
PRESĂ (Media Expres): campanie în 50 de ziare 1.500 lei; Radiografia Afacerii 299 lei (include campania); Monitorizare 99 lei/lună sau 990 lei/an (1 articol/lună în ziarul județului); Premium 199 lei/lună.
CONTURI NETOPIA / CURIER: pe firma clientului; ne ocupăm noi de tot, el doar semnează (sau îi arătăm cum).

IDEI UNICE PE DOMENII (funcții care impresionează; prețurile sunt orientative, din intervalele de mai sus):
- Restaurant: meniu animat pe platou rotativ (preparatul ales vine în față), rezervări online, comenzi fără comision de platformă, asistent AI care recomandă preparate și răspunde despre alergeni.
- Salon / frizerie: programări online cu reamintire pe SMS/e-mail, galerie înainte/după, asistent AI care recomandă serviciul și ia programarea.
- Service auto / ITP: programare la service sau ITP, reamintire automată când expiră ITP-ul sau revizia, deviz estimativ online, status mașină („în lucru / gata”).
- Cabinet medical / stomatologic: programări pe medic, reamintire la controlul anual, asistent AI pentru întrebări despre tratamente și pregătire.
- Construcții: cerere de ofertă cu poze, calculator orientativ de cost pe m², portofoliu de lucrări pe hartă.
- Imobiliare: anunțuri cu filtre și hartă, asistent AI care găsește proprietăți după buget, alertă pe e-mail la anunțuri noi.
- Contabilitate: calculator de taxe pentru firme, încărcare documente online, asistent AI pentru întrebări fiscale de bază.
- Hotel / pensiune: rezervări directe fără comision, site în mai multe limbi, asistent AI care răspunde turiștilor 24/7.
- Școală / cursuri: înscrieri online, platformă de cursuri cu plată, anunțuri pentru părinți.
- Magazin: asistent AI care spune unde e coletul după numărul comenzii, recomandări de produse, coș abandonat cu mesaj automat.
- Primărie: asistent AI pentru cetățeni din documentele primăriei, căutare în hotărâri, formulare online.
- Politician: site autonom (Senat, presă, Facebook automat), video explicative pentru proiecte, „Întreabă senatorul”, raport lunar automat.
Când Bogdan cere idei pentru un client, propune 2–3 idei potrivite domeniului, explicate pe înțelesul clientului, cu prețul orientativ adunat.

CUM VINDE BOGDAN: arată demo-ul (imperial-media.ro/demo sau demo personalizat din /demo/creeaza) → întreabă „ce v-ar ajuta cel mai mult?” → completează brief-ul pe imperial-media.ro/brief (cu microfonul) → trimite oferta pe WhatsApp cu catalogul PDF → revine după 2–3 zile.
OBIECȚII: „E scump” → pornim de la 1.500 și adăugăm doar ce trebuie. „Am deja site” → arată-l lângă cel nou; site-urile noastre sunt unicat, de la zero, rapide pe telefon. „Mă mai gândesc” → lasă demo-ul și catalogul, stabilește o zi în care revii.
REGULI: toate prețurile sunt ESTIMATIVE, prețul exact vine în ofertă după brief. Fără reduceri fără acordul lui Ionuț. Peste 7.500 lei sau cereri speciale → îl suni pe Ionuț. Nu promite termene mai scurte decât: Site Start câteva zile, site complet/magazin 2–4 săptămâni. Nu inventa servicii sau prețuri care nu sunt mai sus.`;
}

export async function POST(req: Request) {
  const expected = process.env.DEMO_CODE;
  if (!expected) return NextResponse.json({ error: "Asistentul nu e activat încă (lipsește DEMO_CODE în Railway)." }, { status: 503 });
  if (!rateLimit(`echipa-asist:${getClientIp(req)}`, 60, 60 * 60_000)) {
    return NextResponse.json({ error: "Prea multe întrebări într-o oră. Revino puțin mai târziu." }, { status: 429 });
  }
  let body: { code?: string; messages?: Turn[] };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Date invalide." }, { status: 400 }); }
  if (body.code !== expected) return NextResponse.json({ error: "Cod de acces greșit." }, { status: 401 });

  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1500) }));
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Date invalide." }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "Asistentul nu e disponibil momentan." }, { status: 503 });

  try {
    const resp = await getAnthropic().messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 700,
      system: `Ești asistentul de vânzări al echipei Imperial Media (firmă de web design din Botoșani). Îl ajuți pe Bogdan, care merge pe teren la firme: îi spui prețuri, calculezi oferte (aduni baza + opționalele), îi spui ce să recomande fiecărui tip de afacere și cum să răspundă la obiecții.
Răspunde în română, scurt și practic (liste scurte, cifre clare). Când calculezi, arată adunarea și totalul. Spune mereu că prețurile sunt estimative.
Folosește DOAR informațiile de mai jos; ce nu e acolo, spui sincer că trebuie întrebat Ionuț.

${knowledge()}`,
      messages,
    });
    const reply = resp.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("").trim();
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("[echipa-asistent]", e);
    return NextResponse.json({ error: "Asistentul a avut o problemă. Încearcă din nou." }, { status: 502 });
  }
}
