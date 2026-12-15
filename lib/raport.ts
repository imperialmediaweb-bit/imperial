// @ts-nocheck -- portat din scripts/raport.mjs (JavaScript simplu, fără tipuri)
// Raport de trafic: GA4 + Search Console, ultimele 7 și 28 de zile față de perioada dinainte.
// Rulare: railway run node scripts/raport.mjs
// Citește din mediu: GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON, GA4_PROPERTY_ID,
// opțional GSC_SITE_URL (implicit: domeniul din SITE_DOMAIN, ca sc-domain:, apoi https://) și
// SITE_DOMAIN (implicit imperial-media.ro), ca același script să meargă și pe alt site (ex. Imperial UK).
// Cheia nu se afișează nicăieri și nu se scrie pe disc.

import { createSign } from "node:crypto";
/* eslint-disable @typescript-eslint/no-explicit-any */

const SCOPES = [
  "https://www.googleapis.com/auth/analytics.readonly",
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/indexing",
];

function fail(msg: string): never {
  throw new Error(msg);
}

function readCredentials() {
  const raw = process.env.GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON;
  if (!raw) fail("lipsește GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON");
  let creds;
  try {
    creds = JSON.parse(raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
  } catch {
    fail("GOOGLE_INDEXING_SERVICE_ACCOUNT_JSON nu e JSON valid");
  }
  if (!creds.client_email || !creds.private_key) fail("cheia nu are client_email sau private_key");
  creds.private_key = creds.private_key.replace(/\\n/g, "\n");
  return creds;
}

async function getAccessToken(creds) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: creds.client_email,
    scope: SCOPES.join(" "),
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(creds.private_key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  const data = await res.json();
  if (!res.ok) fail(`autentificare Google refuzată (${data.error ?? res.status})`);
  return data.access_token;
}

async function api(token, url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message ?? `HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// ─── Perioade ───
const iso = (d) => d.toISOString().slice(0, 10);
function period(days, offsetDays) {
  // offsetDays: câte zile în urmă se termină perioada (GSC are întârziere ~2-3 zile)
  const end = new Date();
  end.setUTCDate(end.getUTCDate() - offsetDays);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  const prevEnd = new Date(start);
  prevEnd.setUTCDate(prevEnd.getUTCDate() - 1);
  const prevStart = new Date(prevEnd);
  prevStart.setUTCDate(prevStart.getUTCDate() - (days - 1));
  return { start: iso(start), end: iso(end), prevStart: iso(prevStart), prevEnd: iso(prevEnd) };
}

// ─── Formatare ───
const fmt = (n, dec = 0) =>
  n == null || Number.isNaN(n) ? "–" : Number(n).toLocaleString("ro-RO", { maximumFractionDigits: dec, minimumFractionDigits: dec });
function delta(cur, prev, lowerIsBetter = false) {
  if (!prev) return cur ? "nou" : "–";
  const p = ((cur - prev) / prev) * 100;
  const good = lowerIsBetter ? p < 0 : p > 0;
  const sign = p > 0 ? "+" : "";
  return `${sign}${p.toFixed(0)}%${Math.abs(p) < 1 ? "" : good ? " ▲" : " ▼"}`;
}
function table(headers, rows) {
  const w = headers.map((h, i) => Math.max(String(h).length, ...rows.map((r) => String(r[i]).length)));
  const line = (r) => "| " + r.map((c, i) => String(c).padEnd(w[i])).join(" | ") + " |";
  return [line(headers), "|" + w.map((x) => "-".repeat(x + 2)).join("|") + "|", ...rows.map(line)].join("\n");
}
const short = (s, n = 60) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

// ─── GA4 ───
async function ga4(token, propertyId, p) {
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;
  const ranges = [
    { startDate: p.start, endDate: p.end, name: "acum" },
    { startDate: p.prevStart, endDate: p.prevEnd, name: "inainte" },
  ];
  const totals = await api(token, url, {
    dateRanges: ranges,
    metrics: [{ name: "totalUsers" }, { name: "sessions" }, { name: "screenPageViews" }],
  });
  const pick = (name) => {
    const row = (totals.rows ?? []).find((r) => r.dimensionValues?.[0]?.value === name) ?? null;
    return row ? row.metricValues.map((m) => Number(m.value)) : [0, 0, 0];
  };
  const [cur, prev] = [pick("acum"), pick("inainte")];

  const by = async (dimension, limit, metric = "sessions") => {
    const r = await api(token, url, {
      dateRanges: ranges,
      dimensions: [{ name: dimension }],
      metrics: [{ name: metric }],
      orderBys: [{ metric: { metricName: metric }, desc: true }],
      limit: limit * 3,
    });
    const map = new Map();
    for (const row of r.rows ?? []) {
      const key = row.dimensionValues[0].value;
      const range = row.dimensionValues[1]?.value;
      const v = Number(row.metricValues[0].value);
      const e = map.get(key) ?? { cur: 0, prev: 0 };
      if (range === "inainte") e.prev += v;
      else e.cur += v;
      map.set(key, e);
    }
    return [...map.entries()].sort((a, b) => b[1].cur - a[1].cur).slice(0, limit);
  };

  return {
    cur,
    prev,
    sources: await by("sessionSourceMedium", 8),
    pages: await by("pagePath", 10, "screenPageViews"),
    countries: await by("country", 10, "totalUsers"),
  };
}

// ─── Search Console ───
async function resolveSite(token) {
  const domain = process.env.SITE_DOMAIN || "imperial-media.ro";
  const candidates = process.env.GSC_SITE_URL
    ? [process.env.GSC_SITE_URL]
    : [`sc-domain:${domain}`, `https://${domain}/`, `https://www.${domain}/`];
  const p = period(7, 3);
  for (const site of candidates) {
    try {
      await api(token, `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
        startDate: p.start,
        endDate: p.end,
        rowLimit: 1,
      });
      return site;
    } catch (e) {
      if (e.status !== 403 && e.status !== 404) throw e;
    }
  }
  fail("robotul nu are acces la nicio proprietate Search Console (setează GSC_SITE_URL)");
}

async function gsc(token, site, p) {
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const q = (startDate, endDate, extra = {}) => api(token, url, { startDate, endDate, ...extra });
  const [tCur, tPrev] = await Promise.all([q(p.start, p.end), q(p.prevStart, p.prevEnd)]);
  const tot = (r) => r.rows?.[0] ?? { clicks: 0, impressions: 0, position: 0 };

  const top = async (dimension, limit) => {
    const [a, b] = await Promise.all([
      q(p.start, p.end, { dimensions: [dimension], rowLimit: limit }),
      q(p.prevStart, p.prevEnd, { dimensions: [dimension], rowLimit: 1000 }),
    ]);
    const prev = new Map((b.rows ?? []).map((r) => [r.keys[0], r]));
    return (a.rows ?? []).map((r) => ({ key: r.keys[0], cur: r, prev: prev.get(r.keys[0]) }));
  };

  return {
    cur: tot(tCur),
    prev: tot(tPrev),
    queries: await top("query", 20),
    pages: await top("page", 10),
  };
}

// ─── Raport ───
export async function buildReport(): Promise<string> {
  const propertyId = (process.env.GA4_PROPERTY_ID ?? "").replace(/^properties\//, "");
  if (!propertyId) fail("lipsește GA4_PROPERTY_ID");
  const creds = readCredentials();
  const token = await getAccessToken(creds);
  const site = await resolveSite(token);
  const out = [];

  for (const days of [7, 28]) {
    const pGa = period(days, 1); // GA4: până ieri
    const pSc = period(days, 3); // Search Console: date complete până acum 3 zile
    out.push(`\n## Ultimele ${days} zile`);

    try {
      const g = await ga4(token, propertyId, pGa);
      out.push(`\n### Google Analytics (${pGa.start} → ${pGa.end}, față de ${pGa.prevStart} → ${pGa.prevEnd})`);
      out.push(
        table(
          ["", "Acum", "Înainte", "Schimbare"],
          [
            ["Utilizatori", fmt(g.cur[0]), fmt(g.prev[0]), delta(g.cur[0], g.prev[0])],
            ["Sesiuni", fmt(g.cur[1]), fmt(g.prev[1]), delta(g.cur[1], g.prev[1])],
            ["Afișări pagină", fmt(g.cur[2]), fmt(g.prev[2]), delta(g.cur[2], g.prev[2])],
          ],
        ),
      );
      out.push("\nSurse de trafic (sesiuni)");
      out.push(table(["Sursă / mediu", "Acum", "Înainte", "Schimbare"], g.sources.map(([k, v]) => [short(k, 40), fmt(v.cur), fmt(v.prev), delta(v.cur, v.prev)])));
      out.push("\nTop 10 pagini (afișări)");
      out.push(table(["Pagină", "Acum", "Înainte", "Schimbare"], g.pages.map(([k, v]) => [short(k), fmt(v.cur), fmt(v.prev), delta(v.cur, v.prev)])));
      out.push("\nTop 10 țări (utilizatori)");
      out.push(table(["Țară", "Acum", "Înainte", "Schimbare"], g.countries.map(([k, v]) => [k, fmt(v.cur), fmt(v.prev), delta(v.cur, v.prev)])));
    } catch (e) {
      out.push(`\nGoogle Analytics: eroare (${e.message})`);
    }

    try {
      const s = await gsc(token, site, pSc);
      out.push(`\n### Search Console (${pSc.start} → ${pSc.end}, față de ${pSc.prevStart} → ${pSc.prevEnd})`);
      out.push(
        table(
          ["", "Acum", "Înainte", "Schimbare"],
          [
            ["Clicuri", fmt(s.cur.clicks), fmt(s.prev.clicks), delta(s.cur.clicks, s.prev.clicks)],
            ["Afișări", fmt(s.cur.impressions), fmt(s.prev.impressions), delta(s.cur.impressions, s.prev.impressions)],
            ["Poziție medie", fmt(s.cur.position, 1), fmt(s.prev.position, 1), delta(s.cur.position, s.prev.position, true)],
          ],
        ),
      );
      out.push("\nTop 20 cuvinte cheie");
      out.push(
        table(
          ["Căutare", "Clicuri", "Afișări", "Poziție", "Poz. înainte"],
          s.queries.map((r) => [short(r.key, 45), fmt(r.cur.clicks), fmt(r.cur.impressions), fmt(r.cur.position, 1), r.prev ? fmt(r.prev.position, 1) : "nou"]),
        ),
      );
      out.push("\nTop 10 pagini din Google");
      out.push(
        table(
          ["Pagină", "Clicuri", "Afișări", "Poziție", "Poz. înainte"],
          s.pages.map((r) => [short(r.key.replace(/^https?:\/\/[^/]+/, "") || "/"), fmt(r.cur.clicks), fmt(r.cur.impressions), fmt(r.cur.position, 1), r.prev ? fmt(r.prev.position, 1) : "nou"]),
        ),
      );
    } catch (e) {
      out.push(`\nSearch Console: eroare (${e.message})`);
    }
  }

  return `# Raport trafic ${process.env.SITE_DOMAIN || "imperial-media.ro"} — ${iso(new Date())}\nSearch Console: ${site}\n` + out.join("\n");
}

// Refolosite de blogul automat (lib/auto-blog.ts)
export const googleTools = { readCredentials, getAccessToken, api, resolveSite, period };
