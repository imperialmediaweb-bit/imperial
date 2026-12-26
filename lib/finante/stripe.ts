// Stripe în Finanțe (16.12.2026, proprietarul: „să vezi acolo toate plățile"): DOAR CITIRE.
// Pentru fiecare virare Stripe → bancă din luna aleasă se aduc plățile din ea (client, sumă, comision),
// se salvează în fin_stripe și se leagă factura StartCo a clientului de rândul băncii cu virarea.
// Cheia: FIN_STRIPE_KEY dacă e pusă, altfel STRIPE_SECRET_KEY. Firma: FIN_STRIPE_FIRMA (implicit Legio, CUI 46466484).

import { getPool, ensureSchema } from "@/lib/db";

const key = () => process.env.FIN_STRIPE_KEY || process.env.STRIPE_SECRET_KEY || "";
export const stripeConfigured = () => !!key();

async function sget<T>(path: string, params: Record<string, string | string[]> = {}): Promise<T> {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) (Array.isArray(v) ? v : [v]).forEach((x) => q.append(k, x));
  const res = await fetch(`https://api.stripe.com/v1/${path}?${q}`, {
    headers: { Authorization: `Bearer ${key()}` },
    signal: AbortSignal.timeout(20_000),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Stripe ${path} → ${res.status}: ${j?.error?.message ?? ""}`.slice(0, 300));
  return j as T;
}

async function all<T extends { id: string }>(path: string, params: Record<string, string | string[]>): Promise<T[]> {
  const out: T[] = [];
  let after: string | undefined;
  for (let i = 0; i < 20; i++) {
    const r = await sget<{ data: T[]; has_more: boolean }>(path, { ...params, limit: "100", ...(after ? { starting_after: after } : {}) });
    out.push(...r.data);
    if (!r.has_more || !r.data.length) break;
    after = r.data[r.data.length - 1].id;
  }
  return out;
}

type Payout = { id: string; amount: number; currency: string; arrival_date: number; status: string };
type BalTx = {
  id: string; type: string; amount: number; fee: number; net: number; currency: string; created: number; description: string | null;
  source: null | string | {
    id?: string; object?: string; description?: string | null; receipt_email?: string | null;
    billing_details?: { name?: string | null; email?: string | null };
    customer?: null | string | { name?: string | null; email?: string | null };
  };
};

const day = (s: number) => new Date(s * 1000).toISOString().slice(0, 10);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ");
const cuvinte = (s: string) => norm(s).split(/\s+/).filter((w) => w.length >= 3 && !["srl", "s r l", "sa", "pfa", "asociatia", "ltd", "the"].includes(w));

/** Leagă plata Stripe de factura StartCo: aceeași sumă (±1 leu), un cuvânt comun din nume, factura cu ≤45 zile înainte / ≤10 după. */
async function potrivesteFacturi(from: string, to: string, firma: number): Promise<number> {
  const pool = getPool()!;
  const { rows } = await pool.query(
    `SELECT s.id, s.client, s.email, s.amount::float AS amount, s.created::text AS created, s.bank_tx_id
     FROM fin_stripe s WHERE s.payout_date BETWEEN $1 AND $2 AND s.company_id = $3 AND s.type = 'charge' AND s.bank_tx_id IS NOT NULL AND s.invoice_id IS NULL`,
    [from, to, firma]
  );
  let n = 0;
  for (const s of rows) {
    const nume = cuvinte(`${s.client ?? ""} ${(s.email ?? "").split("@")[1]?.split(".")[0] ?? ""}`);
    if (!nume.length) continue;
    const cand = await pool.query(
      `SELECT id, partner FROM fin_invoices
       WHERE kind = 'emisa' AND transaction_id IS NULL AND (company_id = $1 OR company_id IS NULL)
         AND abs(amount::float - $2) <= 1 AND issue_date BETWEEN ($3::date - 45) AND ($3::date + 10)`,
      [firma, s.amount, s.created]
    );
    const bune = cand.rows.filter((f) => cuvinte(f.partner ?? "").some((w) => nume.includes(w)));
    if (bune.length !== 1) continue; // doar potrivirile clare
    await pool.query(`UPDATE fin_invoices SET transaction_id = $1, match_kind = 'stripe' WHERE id = $2 AND transaction_id IS NULL`, [s.bank_tx_id, bune[0].id]);
    await pool.query(`UPDATE fin_stripe SET invoice_id = $1 WHERE id = $2`, [bune[0].id, s.id]);
    n++;
  }
  return n;
}

export async function syncStripe(from: string, to: string) {
  if (!stripeConfigured()) return { note: "Stripe nu e configurat" };
  await ensureSchema();
  const pool = getPool()!;
  const cont = await sget<{ id: string; business_profile?: { name?: string | null }; settings?: { dashboard?: { display_name?: string | null } } }>("account");
  const numeCont = cont.settings?.dashboard?.display_name || cont.business_profile?.name || cont.id;
  const firmaQ = process.env.FIN_STRIPE_FIRMA
    ? await pool.query(`SELECT id FROM fin_companies WHERE id = $1`, [Number(process.env.FIN_STRIPE_FIRMA)])
    : await pool.query(`SELECT id FROM fin_companies WHERE cui = '46466484' LIMIT 1`);
  const firma: number | null = firmaQ.rows[0]?.id ?? null;
  if (!firma) return { error: "Nu găsesc firma pentru Stripe (FIN_STRIPE_FIRMA)", cont: numeCont };

  const t0 = Math.floor(new Date(`${from}T00:00:00Z`).getTime() / 1000);
  const t1 = Math.floor(new Date(`${to}T23:59:59Z`).getTime() / 1000) + 7 * 86400;
  const payouts = (await all<Payout>("payouts", { "arrival_date[gte]": String(t0), "arrival_date[lte]": String(t1) })).filter((p) => p.status === "paid");

  let plati = 0;
  for (const p of payouts) {
    const arr = day(p.arrival_date);
    // rândul băncii cu virarea: aceeași sumă, ±4 zile, descriere/partener cu STRIPE
    const bt = await pool.query(
      `SELECT id FROM bank_transactions WHERE company_id = $1 AND abs(amount::float - $2) < 0.01
         AND booking_date BETWEEN ($3::date - 4) AND ($3::date + 4)
         AND (counterparty ILIKE '%stripe%' OR description ILIKE '%stripe%' OR description ILIKE '%RFB/%')
       ORDER BY abs(booking_date - $3::date) LIMIT 1`,
      [firma, p.amount / 100, arr]
    );
    const bankTx = bt.rows[0]?.id ?? null;
    const txs = await all<BalTx>("balance_transactions", { payout: p.id, "expand[]": ["data.source", "data.source.customer"] });
    for (const t of txs) {
      if (t.type === "payout") continue;
      const src = typeof t.source === "object" && t.source ? t.source : null;
      const cust = src && typeof src.customer === "object" && src.customer ? src.customer : null;
      const client = src?.billing_details?.name || cust?.name || null;
      const email = src?.billing_details?.email || src?.receipt_email || cust?.email || null;
      const descriere = src?.description || t.description || null;
      await pool.query(
        `INSERT INTO fin_stripe (id, payout_id, payout_date, payout_amount, bank_tx_id, type, created, amount, fee, net, currency, client, email, description, company_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
         ON CONFLICT (id) DO UPDATE SET bank_tx_id = COALESCE(fin_stripe.bank_tx_id, EXCLUDED.bank_tx_id), client = COALESCE(EXCLUDED.client, fin_stripe.client), email = COALESCE(EXCLUDED.email, fin_stripe.email)`,
        [t.id, p.id, arr, p.amount / 100, bankTx, t.type, day(t.created), t.amount / 100, t.fee / 100, t.net / 100, t.currency.toUpperCase(), client, email, descriere, firma]
      );
      plati++;
    }
  }
  const legate = await potrivesteFacturi(from, new Date(new Date(`${to}T00:00:00Z`).getTime() + 7 * 864e5).toISOString().slice(0, 10), firma);
  return { cont: numeCont, virari: payouts.length, plati, facturi_legate: legate };
}

export type StripeRow = { id: string; payout_id: string; payout_date: string; payout_amount: number; type: string; created: string; amount: number; fee: number; net: number; currency: string; client: string | null; email: string | null; description: string | null; invoice_number: string | null };

export async function stripeLuna(from: string, to: string, firma: number): Promise<StripeRow[]> {
  const pool = getPool();
  if (!pool) return [];
  await ensureSchema();
  const { rows } = await pool.query(
    `SELECT s.id, s.payout_id, s.payout_date::text AS payout_date, s.payout_amount::float AS payout_amount, s.type, s.created::text AS created,
            s.amount::float AS amount, s.fee::float AS fee, s.net::float AS net, s.currency, s.client, s.email, s.description, i.number AS invoice_number
     FROM fin_stripe s LEFT JOIN fin_invoices i ON i.id = s.invoice_id
     WHERE s.payout_date BETWEEN $1 AND $2 AND s.company_id = $3 ORDER BY s.payout_date, s.created, s.id`,
    [from, to, firma]
  );
  return rows as StripeRow[];
}
