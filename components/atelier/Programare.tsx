"use client";

// Programare reală a unui apel: vizitatorul alege ziua și ora, iar cererea ajunge ca lead
// prin /api/lead (aceeași cale și aceleași e-mailuri ca formularul de contact).

import { useMemo, useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

const HOURS = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
const DAY = new Intl.DateTimeFormat("ro-RO", { weekday: "short", day: "numeric", month: "short", timeZone: "Europe/Bucharest" });

// Sărbătorile legale cu dată fixă (lună-zi); zilele lor nu se oferă pentru apel.
const HOLIDAYS = new Set(["01-01", "01-02", "01-06", "01-07", "01-24", "05-01", "06-01", "08-15", "11-30", "12-01", "12-25", "12-26"]);

/** Următoarele `n` zile lucrătoare, începând de mâine, fără sărbătorile legale cu dată fixă. */
function workdays(n: number, from: Date): Date[] {
  const out: Date[] = [];
  const d = new Date(from);
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    const md = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (wd !== 0 && wd !== 6 && !HOLIDAYS.has(md)) out.push(new Date(d));
  }
  return out;
}

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; message: string };

export function Programare() {
  // Zilele se calculează o singură dată, la prima randare pe client.
  const days = useMemo(() => workdays(8, new Date()), []);
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!hour) {
      setStatus({ kind: "error", message: "Alege o oră pentru apel." });
      return;
    }
    const f = new FormData(e.currentTarget);
    const when = `${DAY.format(days[day]!)}, ora ${hour}`;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          industry: f.get("business"),
          hp: f.get("company_website"),
          source: "atelier-programare",
          selectedPackage: "apel de 15 minute",
          message: `Programare apel: ${when}.\nAfacerea: ${String(f.get("business") ?? "").trim() || "nespecificată"}`,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Nu am putut trimite. Încearcă din nou.");
      setStatus({ kind: "ok" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Nu am putut trimite." });
    }
  };

  if (status.kind === "ok") {
    return (
      <div className="rounded-[20px] border border-[color:var(--at-line)] p-10 text-center">
        <p className="font-serifd text-[2.4rem] leading-none">Mulțumim.</p>
        <p className="mt-4 text-[color:var(--at-mute)]">
          Am primit cererea pentru {DAY.format(days[day]!)}, ora {hour}. Îți confirmăm ora pe e-mail sau pe WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-8 gap-y-7 rounded-[20px] border border-[color:var(--at-line)] p-6 md:grid-cols-2 md:grid-rows-[auto_1fr] md:p-10">
      <fieldset>
        <legend className="text-[13px] uppercase tracking-[0.18em] text-[color:var(--at-mute)]">Ziua</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {days.map((dt, i) => (
            <button
              key={dt.toISOString()}
              type="button"
              aria-pressed={i === day}
              onClick={() => setDay(i)}
              className="at-slot rounded-full border border-[color:var(--at-line)] px-4 py-2 text-[14px] capitalize"
            >
              {DAY.format(dt)}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="md:col-start-1 md:row-start-2">
        <legend className="text-[13px] uppercase tracking-[0.18em] text-[color:var(--at-mute)]">Ora</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {HOURS.map((h) => (
            <button
              key={h}
              type="button"
              aria-pressed={h === hour}
              onClick={() => setHour(h)}
              className="at-slot rounded-full border border-[color:var(--at-line)] px-4 py-2 font-jmono text-[13px]"
            >
              {h}
            </button>
          ))}
        </div>
        <p className="mt-5 text-[13px] text-[color:var(--at-mute)]">
          Apel de 15 minute, gratuit. Îți confirmăm ora; dacă nu se potrivește, propunem alta.
        </p>
      </fieldset>

      <div className="grid gap-3 md:col-start-2 md:row-span-2 md:row-start-1">
        {[
          { name: "name", label: "Numele tău", type: "text", required: true, auto: "name" },
          { name: "email", label: "E-mail", type: "email", required: true, auto: "email" },
          { name: "phone", label: "Telefon (opțional)", type: "tel", required: false, auto: "tel" },
          { name: "business", label: "Afacerea ta (ex. salon în Iași)", type: "text", required: false, auto: "organization" },
        ].map((fl) => (
          <label key={fl.name} className="grid gap-1.5 text-[13px] text-[color:var(--at-mute)]">
            {fl.label}
            <input
              name={fl.name}
              type={fl.type}
              required={fl.required}
              autoComplete={fl.auto}
              className="at-input rounded-xl border border-[color:var(--at-line)] bg-transparent px-4 py-3 text-[16px] text-[color:var(--at-ink)]"
            />
          </label>
        ))}
        <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="at-btn mt-2 rounded-full bg-[color:var(--at-gold)] px-6 py-3.5 text-[15px] font-semibold text-[#140f02] disabled:opacity-60"
        >
          {status.kind === "sending" ? "Se trimite…" : hour ? `Programează apelul · ${hour}` : "Programează apelul"}
        </button>
        <p aria-live="polite" className="min-h-[1.25rem] text-[14px] text-[#ff8a7a]">
          {status.kind === "error" ? status.message : ""}
        </p>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          className="text-[14px] text-[color:var(--at-mute)] underline decoration-[color:var(--at-line)] underline-offset-4 hover:text-[color:var(--at-ink)]"
        >
          Sau scrie-ne direct pe WhatsApp: {siteConfig.phone}
        </a>
      </div>
    </form>
  );
}
