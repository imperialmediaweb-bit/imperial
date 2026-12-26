// Blog automat: 1 articol la 2 zile, scris și verificat după REGULI-ARTICOLE.md.
// Pași: cuvânt cheie real din Search Console → verificare dubluri → scriere → verificarea faptelor
// → verificări automate (lungime, cuvânt cheie, linkuri, poze) → publicare (sau aprobare pe email)
// → IndexNow + Google Indexing API → postare pe pagina de Facebook.
// Dacă o verificare pică, articolul NU se publică (status 'rejected' + email la proprietar).

/* eslint-disable @typescript-eslint/no-explicit-any */
import { createHmac } from "node:crypto";
import { getPool, ensureSchema } from "@/lib/db";
import { getAnthropic, REPORT_MODEL, CLAUDE_MODEL } from "@/lib/ai";
import { getAllArticles } from "@/lib/blog-articles";
import { LOCATIONS } from "@/lib/locations";
import { googleTools } from "@/lib/raport";
import { sendSimpleEmail, ownerEmail } from "@/lib/email";
import { siteConfig } from "@/lib/site";

export const MIN_HOURS_BETWEEN = 46; // „1 articol la 2 zile” (cu 2h toleranță pentru ora cron-ului)
export const APPROVAL_FIRST_N = 0; // fără aprobare: articolele care trec verificările se publică direct
const MAX_FIXES = 2; // câte corecturi automate încercăm înainte să respingem articolul
const INDEXNOW_KEY = "imperialmedia-a7f3e9c2b1d48056";

export type DbPost = {
  id: number;
  slug: string;
  keyword: string;
  title: string;
  description: string;
  category: string;
  content_html: string;
  faq: { q: string; a: string }[];
  photos: { url: string; alt: string }[];
  word_count: number;
  status: string;
  published_at: string | null;
  created_at: string;
};

// ───────────────────────── Citire (pentru pagini) ─────────────────────────

export async function getPublishedPosts(): Promise<DbPost[]> {
  const pool = getPool();
  if (!pool) return [];
  try {
    await ensureSchema();
    const r = await pool.query(
      `SELECT * FROM blog_posts WHERE status='published' ORDER BY published_at DESC LIMIT 500`
    );
    return r.rows;
  } catch {
    return [];
  }
}

export async function getPublishedPost(slug: string): Promise<DbPost | null> {
  const pool = getPool();
  if (!pool) return null;
  try {
    await ensureSchema();
    const r = await pool.query(`SELECT * FROM blog_posts WHERE slug=$1 AND status='published'`, [slug]);
    return r.rows[0] ?? null;
  } catch {
    return null;
  }
}

export function approveToken(id: number): string {
  return createHmac("sha256", process.env.CRON_SECRET || "x").update(`blog-approve:${id}`).digest("hex").slice(0, 32);
}

// ───────────────────────── Reguli (din REGULI-ARTICOLE.md) ─────────────────────────

const RULES = `REGULI OBLIGATORII (încălcarea oricăreia = articol respins):
CONȚINUT
- Scrii pentru oameni: răspuns clar și complet la ce caută omul. Domeniul: creare site-uri, magazine online, SEO, promovare online, marketing digital pentru firme mici din România.
- Fără umplutură, repetiții sau fraze goale („în concluzie”, „nu ratați”, „o experiență de neuitat”, „în era digitală”).
- Română corectă, cu diacritice (ă, â, î, ș, ț), ton prietenos și direct, persoana a II-a.
- NU inventa nimic. Doar fapte stabile și verificabile.
- INTERZIS: sume, prețuri, procente, statistici, ani, nume de firme, bănci, produse, platforme sau unelte, telefoane, adrese, program, „cel mai nou / cel mai bun”. Unde omul are nevoie de cifre, trimite-l la sursa oficială fără să dai cifra.
- Juridic/fiscal (GDPR, facturare, ANPC etc.): doar informații generale, fără sfaturi personalizate și fără promisiuni; adaugă nota „Informațiile au caracter general; verifică la instituția oficială.”
- NU pretinde experiență proprie („am încercat”, „am lucrat cu”, „clienții noștri”).
- Fără promisiuni de rezultate („garantat pe prima pagină”).
STIL (să sune scris de un om, nu de AI)
- Scrii ca un consultant cu experiență care îi explică unui patron de firmă mică, la o cafea: direct, cald, concret.
- Variază lungimea frazelor: propoziții scurte amestecate cu unele mai lungi. Paragrafe de 2–4 fraze.
- Dă exemple concrete din viața unei firme mici (o cofetărie, un service auto, un cabinet, un magazin de cartier), fără nume reale și fără cifre.
- Spune și ce NU merită făcut și greșelile frecvente; arată ce să facă omul pas cu pas.
- Nu pune totul în liste: majoritatea textului e proză; listele doar unde chiar ajută.
- INTERZIS (sună a AI): „în era digitală”, „în lumea de azi”, „în peisajul actual”, „este important de menționat”, „este esențial”, „joacă un rol crucial”, „așadar”, „în plus” la începutul a două fraze la rând, „descoperă”, „hai să explorăm”, „ghidul suprem”, „ghid complet”, „fără îndoială”, „cu siguranță”, „nu în ultimul rând”, „în concluzie”, „pe scurt” (în afara casetei), „deblochează”, „revoluționează”, „navighează”, emoji.
STRUCTURĂ
- Primul paragraf răspunde direct la întrebare și conține expresia-cheie exactă.
- 6–8 secțiuni <h2> cu subtitluri clare și diferite, unele cu <h3>, liste <ul>/<ol>, un <table> dacă are sens.
- Lungime: 1.700–2.000 de cuvinte utile în corpul articolului (fără FAQ).
CUVÂNT CHEIE
- Expresia exactă: în titlu (la început), în primul paragraf, în cel mult 2 subtitluri, de 4–8 ori în total. În rest sinonime naturale.
SEO
- Titlu max. 60 de caractere, începe cu expresia-cheie. Dacă pui un an în titlu, anul e 2027 (niciodată 2026 sau mai vechi).
- Meta descriere 140–155 de caractere, care îndeamnă la clic.
- Slug scurt, fără diacritice, cu cratime.
- 2–5 linkuri interne DOAR din lista primită, cu text descriptiv. Niciun alt link.`;

// ───────────────────────── Utilitare ─────────────────────────

const stripTags = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&[a-z]+;/g, " ");
const words = (t: string) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const norm = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

function countPhrase(text: string, phrase: string): number {
  const t = ` ${norm(text).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ")} `;
  const p = ` ${norm(phrase).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ")} `;
  if (!p.trim()) return 0;
  let n = 0;
  let i = t.indexOf(p);
  while (i !== -1) {
    n++;
    i = t.indexOf(p, i + p.length - 1);
  }
  return n;
}

export function slugify(s: string): string {
  return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70);
}

// Allowlist simplu: doar etichete de text; atribute scoase, cu excepția href pe linkuri interne.
const ALLOWED = new Set(["h2", "h3", "p", "ul", "ol", "li", "strong", "em", "table", "thead", "tbody", "tr", "th", "td", "a", "br", "blockquote"]);
function sanitize(html: string): string {
  return html
    .replace(/<(script|style|iframe|object|embed|form)[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (m, tag: string, attrs: string) => {
      const t = tag.toLowerCase();
      if (!ALLOWED.has(t)) return "";
      if (m.startsWith("</")) return `</${t}>`;
      if (t === "a") {
        const href = /href\s*=\s*"([^"]*)"/i.exec(attrs)?.[1] ?? "";
        return /^\/[a-z0-9\-/]*$/i.test(href) ? `<a href="${href}">` : "<a>";
      }
      return `<${t}>`;
    })
    .replace(/<a>([\s\S]*?)<\/a>/g, "$1");
}

async function callTool(model: string, system: string, user: string, tool: any, maxTokens = 16000): Promise<any> {
  const client = getAnthropic();
  const models = Array.from(new Set([model, "claude-sonnet-4-5", CLAUDE_MODEL]));
  let lastErr: any;
  for (const m of models) {
    try {
      const res: any = await client.messages.create({
        model: m,
        max_tokens: maxTokens,
        system,
        tools: [tool],
        tool_choice: { type: "tool", name: tool.name },
        messages: [{ role: "user", content: user }],
      });
      const block = res.content.find((b: any) => b.type === "tool_use");
      if (block) return block.input;
      lastErr = new Error("fără răspuns structurat");
    } catch (e: any) {
      lastErr = e;
      if (!(e?.status === 404 || /model/i.test(String(e?.message)))) throw e;
    }
  }
  throw lastErr;
}

// ───────────────────────── 1. Cuvânt cheie ─────────────────────────

// Județe și zone care nu apar ca oraș în LOCATIONS: căutările locale au deja pagini dedicate.
const COUNTIES = [
  "alba", "arad", "arges", "bacau", "bihor", "bistrita", "botosani", "braila", "brasov", "bucuresti", "buzau", "calarasi",
  "caras severin", "cluj", "constanta", "covasna", "dambovita", "dolj", "galati", "giurgiu", "gorj", "harghita", "hunedoara",
  "ialomita", "iasi", "ilfov", "maramures", "mehedinti", "mures", "neamt", "olt", "prahova", "salaj", "satu mare", "sibiu",
  "suceava", "teleorman", "timis", "tulcea", "valcea", "vaslui", "vrancea",
];

const DOMAIN_RE = /(site|web|magazin|online|seo|google|promovare|marketing|reclam|facebook|instagram|social|logo|hosting|domeniu|landing|wordpress|ecommerce|e-commerce|branding|agentie|optimizare|continut|copywriting|newsletter|email)/;

async function keywordCandidates(): Promise<{ query: string; impressions: number; position: number }[]> {
  const { readCredentials, getAccessToken, api, resolveSite, period } = googleTools as any;
  const token = await getAccessToken(readCredentials());
  const site = await resolveSite(token);
  const p = period(90, 3);
  const data = await api(token, `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    startDate: p.start,
    endDate: p.end,
    dimensions: ["query"],
    rowLimit: 1000,
  });
  const cities = [...LOCATIONS.flatMap((l: any) => [norm(l.name), l.slug.replace(/-/g, " ")]), ...COUNTIES];
  return (data.rows ?? [])
    .map((r: any) => ({ query: String(r.keys[0]), impressions: r.impressions, position: r.position }))
    .filter((r: any) => {
      const q = norm(r.query);
      if (q.split(" ").length < 2 || q.length > 70) return false;
      if (!DOMAIN_RE.test(q)) return false;
      if (/imperial|"|#|\d{5,}/.test(q)) return false; // brand propriu, căutări ciudate
      if (cities.some((c) => c && ` ${q} `.includes(` ${c} `))) return false; // orașele au deja pagini
      return true;
    })
    .sort((a: any, b: any) => b.impressions - a.impressions)
    .slice(0, 80);
}

// ───────────────────────── Pipeline ─────────────────────────

type RunResult = { ok: boolean; status: string; message: string; slug?: string };

export async function runAutoBlog(opts: { force?: boolean } = {}): Promise<RunResult> {
  const pool = getPool();
  if (!pool) return { ok: false, status: "error", message: "fără bază de date" };
  await ensureSchema();

  // Ritm: max. 1 articol la 2 zile (inclusiv cele în așteptarea aprobării)
  if (!opts.force) {
    const last = await pool.query(
      `SELECT created_at FROM blog_posts WHERE status IN ('published','pending') ORDER BY created_at DESC LIMIT 1`
    );
    const lastAt = last.rows[0]?.created_at ? new Date(last.rows[0].created_at).getTime() : 0;
    if (Date.now() - lastAt < MIN_HOURS_BETWEEN * 3600_000) {
      return { ok: true, status: "skip", message: "încă nu au trecut 2 zile de la ultimul articol" };
    }
    const pend = await pool.query(`SELECT COUNT(*)::int n FROM blog_posts WHERE status='pending'`);
    if (pend.rows[0].n > 0) return { ok: true, status: "skip", message: "un articol așteaptă aprobarea ta" };
  }
  if (!process.env.PEXELS_API_KEY) {
    return fail(null, "lipsește PEXELS_API_KEY (pozele reale sunt obligatorii)");
  }

  // Articole existente (statice + automate) → pentru dubluri și linkuri interne
  const dbPosts = (await pool.query(`SELECT slug, title, keyword FROM blog_posts WHERE status IN ('published','pending')`)).rows;
  const existing = [
    ...getAllArticles().map((a) => ({ slug: a.slug, title: a.title })),
    ...dbPosts.map((p: any) => ({ slug: p.slug, title: p.title })),
  ];
  const rejected = (await pool.query(`SELECT keyword FROM blog_posts WHERE status='rejected'`)).rows;
  const usedKeywords = new Set([...dbPosts, ...rejected].map((p: any) => norm(p.keyword)));

  // 1. Cuvânt cheie real, neacoperit
  let candidates;
  try {
    candidates = (await keywordCandidates()).filter((c) => !usedKeywords.has(norm(c.query)));
  } catch (e: any) {
    return fail(null, `Search Console indisponibil: ${e?.message ?? e}`);
  }
  if (!candidates.length) return fail(null, "niciun cuvânt cheie nou din Search Console pe domeniul nostru");

  const pick = await callTool(
    CLAUDE_MODEL,
    "Ești editor SEO pentru imperial-media.ro (creare site-uri, magazine online, SEO, promovare online pentru firme mici din România). Răspunzi doar prin unealtă.",
    `Căutări reale din Google Search Console (afișări în 90 de zile, poziție medie):
${candidates.map((c) => `- ${c.query} (${c.impressions} afișări, poz. ${Math.round(c.position)})`).join("\n")}

Articole care EXISTĂ deja pe site (nu scrie dubluri: aceeași intenție = dublură):
${existing.map((a) => `- ${a.title}`).join("\n")}

Alege O SINGURĂ căutare care: e în domeniul nostru; NU e despre un brand sau o firmă străină; NU e căutare de tip unealtă/generator/login; NU are aceeași intenție ca un articol existent; merită un ghid complet. Dacă nicio căutare nu se potrivește, pune keyword gol.
Pentru cea aleasă: corectează diacriticele expresiei (expresia rămâne aceeași), propune un titlu de max. 60 de caractere care ÎNCEPE cu expresia, și alege 2–5 articole existente pe același subiect pentru linkuri interne (doar slug-uri din lista de mai jos).
Slug-uri existente: ${existing.map((a) => a.slug).join(", ")}`,
    {
      name: "alege_subiect",
      description: "Subiectul ales",
      input_schema: {
        type: "object",
        properties: {
          keyword: { type: "string" },
          title: { type: "string" },
          category: { type: "string", enum: ["Ghiduri", "SEO", "Promovare", "Magazin online", "Prețuri"] },
          link_slugs: { type: "array", items: { type: "string" } },
          de_ce: { type: "string" },
        },
        required: ["keyword", "title", "category", "link_slugs"],
      },
    },
    2000
  );
  const keyword = String(pick.keyword ?? "").trim();
  if (!keyword) return fail(null, `niciun subiect potrivit și nedublat (${pick.de_ce ?? ""})`);
  const slugSet = new Set(existing.map((a) => a.slug));
  const links = (pick.link_slugs ?? []).filter((s: string) => slugSet.has(s)).slice(0, 5);
  const linkList = links.map((s: string) => `- /blog/${s} — ${existing.find((a) => a.slug === s)?.title}`).join("\n");

  // 2. Scriere
  const draft = await callTool(
    REPORT_MODEL,
    `Ești redactor pentru blogul imperial-media.ro. ${RULES}`,
    `Scrie articolul pentru expresia-cheie: „${keyword}”.
Titlu propus: ${pick.title}
Linkuri interne permise (folosește 2–5, cu text descriptiv, exact aceste adrese):
${linkList || "(niciunul disponibil — atunci nu pune linkuri)"}

Câmpul html conține DOAR corpul articolului (fără h1, fără „Pe scurt”, fără FAQ): primul <p> răspunde direct, apoi 6–8 <h2> cu <h3>, <ul>, eventual un <table>.
Dă și: „Pe scurt” (3–5 idei), 5 întrebări frecvente reale cu răspunsuri de 2–3 propoziții, și 4 interogări în engleză pentru poze de stock care arată exact subiectul (ex. „person building website on laptop”).`,
    {
      name: "articol",
      description: "Articolul complet",
      input_schema: {
        type: "object",
        properties: {
          title: { type: "string" },
          meta_description: { type: "string" },
          slug: { type: "string" },
          pe_scurt: { type: "array", items: { type: "string" } },
          html: { type: "string" },
          faq: { type: "array", items: { type: "object", properties: { q: { type: "string" }, a: { type: "string" } }, required: ["q", "a"] } },
          photo_queries: { type: "array", items: { type: "string" } },
          ymyl: { type: "boolean", description: "true dacă atinge juridic, fiscal sau bani" },
        },
        required: ["title", "meta_description", "slug", "pe_scurt", "html", "faq", "photo_queries", "ymyl"],
      },
    }
  );

  // 3. Verificarea faptelor (al doilea pas, independent)
  const checked = await callTool(
    REPORT_MODEL,
    `Ești verificator de fapte, strict. ${RULES}`,
    `Verifică articolul de mai jos (expresia-cheie: „${keyword}”). Scoate sau reformulează TOT ce e nesigur sau interzis: cifre, prețuri, procente, ani, statistici, nume de firme/produse/platforme, experiență pretinsă, promisiuni, fraze goale. Apoi citește-l ca un editor uman: rescrie orice frază care sună a text generat de AI (vezi lista INTERZIS de la STIL), ca să sune natural, ca scris de un om. Păstrează structura și lungimea (adaugă informație generală corectă dacă scoți ceva). Nu adăuga linkuri noi.
Întoarce versiunea curată și bifează lista.

PE SCURT: ${JSON.stringify(draft.pe_scurt)}
FAQ: ${JSON.stringify(draft.faq)}
HTML:
${draft.html}`,
    {
      name: "verificat",
      description: "Articolul verificat",
      input_schema: {
        type: "object",
        properties: {
          pe_scurt: { type: "array", items: { type: "string" } },
          html: { type: "string" },
          faq: { type: "array", items: { type: "object", properties: { q: { type: "string" }, a: { type: "string" } }, required: ["q", "a"] } },
          fara_cifre_sau_firme_neverificate: { type: "boolean" },
          fara_experienta_pretinsa: { type: "boolean" },
          fara_promisiuni: { type: "boolean" },
          probleme_ramase: { type: "string" },
        },
        required: ["pe_scurt", "html", "faq", "fara_cifre_sau_firme_neverificate", "fara_experienta_pretinsa", "fara_promisiuni"],
      },
    }
  );

  // 4. Verificări automate (checklist-ul din reguli)
  const slug = slugify(draft.slug || String(draft.title));
  const evaluate = (checked: any, rawTitle: unknown, rawDescription: unknown) => {
  const title = String(rawTitle ?? "").trim();
  const description = String(rawDescription ?? "").trim();
  const body = sanitize(String(checked.html ?? ""));
  const peScurt = (checked.pe_scurt ?? []).map(String).filter(Boolean);
  const faq = (checked.faq ?? []).map((f: any) => ({ q: String(f.q).trim(), a: String(f.a).trim() })).filter((f: any) => f.q && f.a);

  const text = stripTags(body);
  const wc = words(text).length;
  const kwCount = countPhrase(`${title} ${text}`, keyword);
  const density = (kwCount * words(keyword).length) / Math.max(wc, 1);
  const h2s = (body.match(/<h2>([\s\S]*?)<\/h2>/g) ?? []).map(stripTags);
  const kwInH2 = h2s.filter((h) => countPhrase(h, keyword) > 0).length;
  const firstP = stripTags(/<p>([\s\S]*?)<\/p>/.exec(body)?.[1] ?? "");
  const hrefs = Array.from(body.matchAll(/href="([^"]+)"/g)).map((m) => m[1]);
  const allowedHrefs = new Set(links.map((s: string) => `/blog/${s}`));

  const problems: string[] = [];
  if (slugSet.has(slug)) problems.push("slug deja folosit (dublură)");
  if (title.length > 60) problems.push(`titlu prea lung (${title.length})`);
  if (/\b20(1\d|2[0-6])\b/.test(`${title} ${description}`)) problems.push("an vechi în titlu sau descriere (de acum se folosește 2027)");
  if (!norm(title).startsWith(norm(keyword))) problems.push("titlul nu începe cu expresia-cheie");
  if (description.length < 140 || description.length > 155) problems.push(`meta descriere ${description.length} caractere (trebuie 140–155)`);
  if (wc < 1600 || wc > 2200) problems.push(`lungime ${wc} cuvinte (trebuie 1.600–2.200)`);
  if (countPhrase(firstP, keyword) < 1) problems.push("expresia lipsește din primul paragraf");
  if (kwCount < 4 || kwCount > 8) problems.push(`expresia apare de ${kwCount} ori (trebuie 4–8)`);
  if (density >= 0.015) problems.push(`densitate ${(density * 100).toFixed(1)}% (max. 1,5%)`);
  if (kwInH2 > 2) problems.push(`expresia în ${kwInH2} subtitluri (max. 2)`);
  if (h2s.length < 6 || h2s.length > 8) problems.push(`${h2s.length} secțiuni h2 (trebuie 6–8)`);
  if (peScurt.length < 3 || peScurt.length > 5) problems.push("„Pe scurt” nu are 3–5 idei");
  if (faq.length !== 5) problems.push(`FAQ are ${faq.length} întrebări (trebuie 5)`);
  if (hrefs.some((h) => !allowedHrefs.has(h))) problems.push("link intern inexistent sau nepermis");
  if (links.length >= 2 && hrefs.length < 2) problems.push("mai puțin de 2 linkuri interne");
  if (!checked.fara_cifre_sau_firme_neverificate) problems.push("verificatorul a găsit cifre/firme neverificate");
  if (!checked.fara_experienta_pretinsa) problems.push("experiență pretinsă");
  if (!checked.fara_promisiuni) problems.push("promisiuni");
  if (/\d+\s?(lei|ron|euro|€|\$|%)/i.test(text)) problems.push("sume sau procente în text");
  const aiPhrases = text.match(/în concluzie|nu ratați|nu ratati|experiență de neuitat|în era digitală|în lumea de azi|în peisajul actual|este important de menționat|joacă un rol crucial|hai să explorăm|ghidul suprem|fără îndoială|nu în ultimul rând|revoluționea|deblochea/gi) ?? [];
  if (aiPhrases.length) problems.push(`fraze care sună a AI: ${Array.from(new Set(aiPhrases.map((x) => x.toLowerCase()))).join(", ")}`);
  return { title, description, body, peScurt, faq, wc, problems };
  };

  // Verificatorul poate pierde câmpuri (FAQ, „Pe scurt”): dacă lipsesc, pornim de la cele din ciornă.
  // Orice corectură trece din nou prin aceleași verificări; regulile nu se relaxează.
  const current: any = {
    ...checked,
    pe_scurt: Array.isArray(checked.pe_scurt) && checked.pe_scurt.length >= 3 ? checked.pe_scurt : draft.pe_scurt,
    faq: Array.isArray(checked.faq) && checked.faq.length === 5 ? checked.faq : draft.faq,
  };
  let result = evaluate(current, draft.title, draft.meta_description);
  for (let attempt = 1; attempt <= MAX_FIXES && result.problems.length; attempt++) {
    try {
      const fixed = await callTool(
        REPORT_MODEL,
        `Ești redactor-șef pentru blogul imperial-media.ro. ${RULES}`,
        `Articolul de mai jos (expresia-cheie: „${keyword}”) a picat verificarea automată. Are acum ${result.wc} cuvinte în corp.
PROBLEME DE REPARAT:
${result.problems.map((p) => `- ${p}`).join("\n")}

Repară TOATE problemele și păstrează restul. Dacă e prea scurt, adaugă explicații utile și corecte, nu umplutură. Întoarce articolul COMPLET, nu doar ce ai schimbat, cu toate câmpurile completate: 3–5 idei la „Pe scurt” și exact 5 întrebări frecvente. După ce repari, verifică din nou faptele și bifează cinstit lista.
Linkuri interne permise (exact aceste adrese):
${linkList || "(niciunul)"}

TITLU: ${result.title}
META DESCRIERE: ${result.description}
PE SCURT: ${JSON.stringify(result.peScurt)}
FAQ: ${JSON.stringify(result.faq)}
HTML:
${result.body}`,
        {
          name: "reparat",
          description: "Articolul complet, reparat",
          input_schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              meta_description: { type: "string" },
              pe_scurt: { type: "array", items: { type: "string" } },
              html: { type: "string" },
              faq: { type: "array", items: { type: "object", properties: { q: { type: "string" }, a: { type: "string" } }, required: ["q", "a"] } },
              fara_cifre_sau_firme_neverificate: { type: "boolean" },
              fara_experienta_pretinsa: { type: "boolean" },
              fara_promisiuni: { type: "boolean" },
            },
            required: ["title", "meta_description", "pe_scurt", "html", "faq", "fara_cifre_sau_firme_neverificate", "fara_experienta_pretinsa", "fara_promisiuni"],
          },
        }
      );
      const next = evaluate(fixed, fixed.title, fixed.meta_description);
      if (next.problems.length <= result.problems.length) result = next;
    } catch (e: any) {
      console.error("[auto-blog] corectura a eșuat", e?.message ?? e);
      break;
    }
  }
  const { title, description, peScurt, faq, wc, problems } = result;
  let body = result.body;

  // 5. Poze reale (Pexels), 3–4
  const photos: { url: string; alt: string }[] = [];
  const seen = new Set<string>();
  for (const q of (draft.photo_queries ?? []).slice(0, 6)) {
    if (photos.length >= 4) break;
    const ph = await pexels(String(q), seen);
    if (ph) photos.push(ph);
  }
  if (photos.length < 3) problems.push(`doar ${photos.length} poze găsite (trebuie 3–4)`);

  // Asamblare: Pe scurt + corp (poze intercalate) + notă YMYL + notă finală
  const parts = body.split(/(?=<h2>)/);
  body = parts
    .map((part, i) => {
      const idx = [2, 4, 6].indexOf(i);
      const ph = idx >= 0 ? photos[idx + 1] : undefined;
      return ph ? `<figure><img src="${ph.url}" alt="${escapeAttr(ph.alt)}" loading="lazy" /></figure>${part}` : part;
    })
    .join("");
  const month = new Date().toLocaleDateString("ro-RO", { month: "long", year: "numeric" });
  const html =
    `<div class="pe-scurt"><h2>Pe scurt</h2><ul>${peScurt.map((p: string) => `<li>${escapeHtml(p)}</li>`).join("")}</ul></div>` +
    body +
    (draft.ymyl ? `<p><em>Informațiile au caracter general; verifică la instituția oficială.</em></p>` : "") +
    `<p class="nota-actualizare"><em>Articol actualizat în ${month}. Informațiile se pot schimba: verifică-le la sursa oficială.</em></p>`;

  const category = String(pick.category || "Ghiduri");
  if (problems.length) {
    await pool.query(
      `INSERT INTO blog_posts (slug, keyword, title, description, category, content_html, faq, photos, word_count, status, reject_reason)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'rejected',$10) ON CONFLICT (slug) DO NOTHING`,
      [`${slug}-respins-${Date.now()}`, keyword, title, description, category, html, JSON.stringify(faq), JSON.stringify(photos), wc, problems.join("; ")]
    );
    return fail(keyword, `articolul NU s-a publicat: ${problems.join("; ")}`);
  }

  // 6. Aprobare (primele N) sau publicare directă
  const approved = await pool.query(`SELECT COUNT(*)::int n FROM blog_posts WHERE status='published'`);
  const needsApproval = approved.rows[0].n < APPROVAL_FIRST_N;
  const ins = await pool.query(
    `INSERT INTO blog_posts (slug, keyword, title, description, category, content_html, faq, photos, word_count, status, published_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id`,
    [slug, keyword, title, description, category, html, JSON.stringify(faq), JSON.stringify(photos), wc,
      needsApproval ? "pending" : "published", needsApproval ? null : new Date()]
  );
  const id = ins.rows[0].id;

  if (needsApproval) {
    const link = `${siteConfig.url}/api/cron/articol?action=approve&id=${id}&t=${approveToken(id)}`;
    await sendSimpleEmail({
      to: ownerEmail(),
      subject: `📝 Articol nou de aprobat: ${title}`,
      html: `<p><b>Cuvânt cheie:</b> ${escapeHtml(keyword)} · ${wc} cuvinte · ${photos.length} poze</p>
        <p><a href="${link}" style="background:#f97316;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">✅ Aprobă și publică</a></p>
        <p style="color:#666">Dacă nu-l aprobi, nu se publică nimic. Primele ${APPROVAL_FIRST_N} articole vin spre aprobare; apoi publicarea e automată.</p>
        <hr/><h1>${escapeHtml(title)}</h1><p><i>${escapeHtml(description)}</i></p>${html}
        <h2>Întrebări frecvente</h2>${faq.map((f: any) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join("")}`,
    });
    return { ok: true, status: "pending", message: `trimis spre aprobare: ${title}`, slug };
  }

  await afterPublish(id);
  return { ok: true, status: "published", message: `publicat: ${title}`, slug };
}

// După publicare: indexare (o singură dată) + Facebook + email scurt
export async function afterPublish(id: number): Promise<string[]> {
  const pool = getPool()!;
  const post = (await pool.query(`SELECT * FROM blog_posts WHERE id=$1`, [id])).rows[0];
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const log: string[] = [];

  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(siteConfig.url).host, key: INDEXNOW_KEY, keyLocation: `${siteConfig.url}/${INDEXNOW_KEY}.txt`, urlList: [url, `${siteConfig.url}/blog`] }),
    });
    log.push(`IndexNow: ${r.status}`);
  } catch (e: any) {
    log.push(`IndexNow: eroare ${e?.message}`);
  }

  try {
    const { readCredentials, getAccessToken, api } = googleTools as any;
    const token = await getAccessToken(readCredentials());
    await api(token, "https://indexing.googleapis.com/v3/urlNotifications:publish", { url, type: "URL_UPDATED" });
    log.push("Google: trimis");
  } catch (e: any) {
    log.push(`Google: ${e?.message ?? "eroare"}`);
  }

  const pageId = process.env.FB_PAGE_ID;
  const pageToken = process.env.FB_PAGE_TOKEN;
  if (pageId && pageToken && !post.fb_post_id) {
    try {
      const firstP = stripTags(/<\/div><p>([\s\S]*?)<\/p>/.exec(post.content_html)?.[1] ?? post.description).trim();
      const message = `${post.title}\n\n${firstP.length > 400 ? `${firstP.slice(0, 397)}…` : firstP}\n\nCitește tot ghidul 👇`;
      const r = await fetch(`https://graph.facebook.com/v21.0/${pageId}/feed`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ message, link: url, access_token: pageToken }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.id) {
        await pool.query(`UPDATE blog_posts SET fb_post_id=$1 WHERE id=$2`, [d.id, id]);
        log.push("Facebook: postat");
      } else {
        log.push(`Facebook: ${d?.error?.message ?? r.status}`);
      }
    } catch (e: any) {
      log.push(`Facebook: eroare ${e?.message}`);
    }
  } else if (!pageId || !pageToken) {
    log.push("Facebook: lipsesc FB_PAGE_ID / FB_PAGE_TOKEN");
  }

  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);
    revalidatePath("/sitemap.xml");
  } catch {}

  await sendSimpleEmail({
    to: ownerEmail(),
    subject: `✅ Articol publicat: ${post.title}`,
    html: `<p><a href="${url}">${url}</a></p><p>${log.map(escapeHtml).join("<br/>")}</p>`,
  }).catch(() => {});
  return log;
}

async function pexels(query: string, seen: Set<string>): Promise<{ url: string; alt: string } | null> {
  try {
    const res = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5&orientation=landscape`, {
      headers: { Authorization: process.env.PEXELS_API_KEY! },
    });
    if (!res.ok) return null;
    const data = await res.json();
    for (const p of data?.photos ?? []) {
      if (seen.has(String(p.id))) continue;
      seen.add(String(p.id));
      // Alt-ul vine din descrierea Pexels a pozei (ce se vede cu adevărat), nu din interogare
      const alt = String(p.alt || "").trim();
      if (!alt) continue;
      return { url: String(p.src?.large ?? p.src?.original), alt };
    }
  } catch {}
  return null;
}

async function fail(keyword: string | null, reason: string): Promise<RunResult> {
  await sendSimpleEmail({
    to: ownerEmail(),
    subject: "⚠️ Blog automat: articolul de azi nu s-a publicat",
    html: `<p>${keyword ? `<b>Cuvânt cheie:</b> ${escapeHtml(keyword)}<br/>` : ""}<b>Motiv:</b> ${escapeHtml(reason)}</p><p>Se reîncearcă automat la următoarea rulare.</p>`,
  }).catch(() => {});
  return { ok: false, status: "rejected", message: reason };
}

const escapeHtml = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (s: string) => escapeHtml(s).replace(/"/g, "&quot;");
