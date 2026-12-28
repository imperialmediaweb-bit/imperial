import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { getPool, ensureSchema } from "@/lib/db";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Cheltuielile unei luni (doar citire): plățile din bancă și facturile primite.
// Acces doar cu RAPORT_KEY, în header-ul x-raport-key. ?luna=YYYY-MM
export async function GET(req: NextRequest) {
  const expected = process.env.RAPORT_KEY;
  const got = req.headers.get("x-raport-key") ?? "";
  if (!expected || got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const luna = req.nextUrl.searchParams.get("luna") ?? "";
  if (!/^\d{4}-\d{2}$/.test(luna)) return NextResponse.json({ error: "luna=YYYY-MM" }, { status: 400 });
  const pool = getPool();
  if (!pool) return NextResponse.json({ error: "no db" }, { status: 503 });
  await ensureSchema();
  const start = `${luna}-01`;
  const plati = await pool.query(
    `SELECT booking_date::text AS data, amount::float AS suma, currency AS moneda, COALESCE(counterparty,'') AS cui, COALESCE(description,'') AS descriere
       FROM bank_transactions
      WHERE amount < 0 AND booking_date >= $1::date AND booking_date < ($1::date + INTERVAL '1 month')
      ORDER BY booking_date`,
    [start]
  );
  const facturi = await pool.query(
    `SELECT issue_date::text AS data, COALESCE(partner,'') AS furnizor, COALESCE(number,'') AS numar, amount::float AS suma, currency AS moneda, source
       FROM fin_invoices
      WHERE kind = 'primita' AND issue_date >= $1::date AND issue_date < ($1::date + INTERVAL '1 month')
      ORDER BY issue_date`,
    [start]
  );
  const lines: string[] = [];
  lines.push(`# Cheltuieli ${luna}`, "", `## Plăți din bancă (${plati.rowCount})`, "| Data | Suma | Monedă | Către | Descriere |", "|---|---|---|---|---|");
  for (const r of plati.rows) lines.push(`| ${r.data} | ${r.suma} | ${r.moneda} | ${r.cui.slice(0, 50)} | ${r.descriere.replace(/\s+/g, " ").slice(0, 90)} |`);
  lines.push("", `## Facturi primite (${facturi.rowCount})`, "| Data | Furnizor | Număr | Suma | Monedă | Sursă |", "|---|---|---|---|---|---|");
  for (const r of facturi.rows) lines.push(`| ${r.data} | ${r.furnizor.slice(0, 50)} | ${r.numar} | ${r.suma} | ${r.moneda} | ${r.source} |`);
  return new NextResponse(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
