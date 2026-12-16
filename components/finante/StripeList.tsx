// Plățile cu cardul din fiecare virare Stripe a lunii (doar citire): client, sumă, comision, factura legată.
import type { StripeRow } from "@/lib/finante/stripe";

const bani = (n: number, c = "RON") => `${n.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${c === "RON" ? "lei" : c}`;

export function StripeList({ rows }: { rows: StripeRow[] }) {
  if (!rows.length) return null;
  const virari = new Map<string, StripeRow[]>();
  for (const r of rows) virari.set(r.payout_id, [...(virari.get(r.payout_id) ?? []), r]);
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">Stripe — plățile cu cardul din fiecare virare ({rows.filter((r) => r.type === "charge").length})</h2>
      <p className="mt-1 text-sm text-white/50">Fiecare virare de la Stripe din extras, desfăcută pe clienți. Factura se leagă singură când numele și suma se potrivesc.</p>
      <div className="mt-4 space-y-4">
        {[...virari.entries()].map(([po, list]) => (
          <div key={po} className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2 text-sm">
              <span className="font-semibold">Virare în bancă · {list[0].payout_date}</span>
              <span className="text-emerald-400">{bani(list[0].payout_amount)}</span>
            </div>
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/40">
                <tr>
                  <th className="px-4 py-2">Data</th>
                  <th className="px-4 py-2">Client</th>
                  <th className="px-4 py-2 text-right">Suma</th>
                  <th className="px-4 py-2 text-right">Comision</th>
                  <th className="px-4 py-2">Factura</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id} className="border-t border-white/5">
                    <td className="px-4 py-2 whitespace-nowrap text-white/70">{r.created}</td>
                    <td className="px-4 py-2">
                      {r.type === "charge" ? r.client || r.email || "—" : r.type === "refund" ? "Rambursare" : r.type}
                      {r.email && r.client ? <span className="block text-xs text-white/40">{r.email}</span> : null}
                      {r.description ? <span className="block text-xs text-white/40">{r.description}</span> : null}
                    </td>
                    <td className={`px-4 py-2 text-right whitespace-nowrap ${r.amount < 0 ? "text-rose-400" : ""}`}>{bani(r.amount, r.currency)}</td>
                    <td className="px-4 py-2 text-right whitespace-nowrap text-white/50">{r.fee ? bani(-r.fee, r.currency) : "—"}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{r.invoice_number ? <span className="text-emerald-400">{r.invoice_number}</span> : <span className="text-white/30">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  );
}
