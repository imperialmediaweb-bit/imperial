"use client";

// Formularul demo (rezervare / programare / ofertă), pe pași. NU trimite nimic:
// la final arată ce s-ar întâmpla în site-ul real al clientului.

import { useMemo, useState } from "react";
import type { Demo } from "@/lib/demos";

const ZILE = ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sâm"];
const ORE = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

export function DemoForm({ demo }: { demo: Demo }) {
  const t = demo.theme;
  const f = demo.form;
  const [step, setStep] = useState(0);
  const [opt, setOpt] = useState<string | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [extra, setExtra] = useState("");

  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 6) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d));
    }
    return out;
  }, []);

  const steps = f.askDate ? 3 : 2;
  const chip = (active: boolean) => ({
    background: active ? t.accent : "transparent",
    color: active ? t.accentText : t.text,
    borderColor: active ? t.accent : t.dark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.14)",
  });
  const btn = { background: t.accent, color: t.accentText };
  const input = {
    background: t.dark ? "rgba(255,255,255,0.06)" : "#fff",
    color: t.text,
    borderColor: t.dark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.14)",
  };

  if (step === steps) {
    return (
      <div className="rounded-2xl border p-6 text-center" style={{ borderColor: t.accent, background: t.surface }}>
        <p className="text-2xl">✓</p>
        <p className="mt-2 text-lg font-semibold">Cererea a fost înregistrată (demo)</p>
        <p className="mt-2 text-[15px]" style={{ color: t.muted }}>
          În site-ul tău, aici primești cererea pe e-mail și pe telefon, iar clientul primește confirmarea automat.
        </p>
        <button type="button" onClick={() => { setStep(0); setOpt(null); setDay(null); setHour(null); }} className="mt-5 min-h-[48px] rounded-full px-6 font-semibold" style={btn}>
          Încearcă din nou
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border p-5 sm:p-6" style={{ background: t.surface, borderColor: t.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)" }}>
      <p className="text-sm" style={{ color: t.muted }}>Pasul {step + 1} din {steps}</p>

      {step === 0 && (
        <>
          <p className="mt-2 text-lg font-semibold">{f.kind === "rezervare" ? "Câte persoane?" : f.kind === "oferta" ? "Ce lucrare vrei?" : "Ce serviciu dorești?"}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {f.options.map((o) => (
              <button key={o} type="button" onClick={() => setOpt(o)} className="min-h-[44px] rounded-full border px-4 text-[15px] transition" style={chip(opt === o)}>
                {o}
              </button>
            ))}
          </div>
          <button type="button" disabled={!opt} onClick={() => setStep(1)} className="mt-6 min-h-[50px] w-full rounded-full font-semibold disabled:opacity-40" style={btn}>
            Continuă
          </button>
        </>
      )}

      {f.askDate && step === 1 && (
        <>
          <p className="mt-2 text-lg font-semibold">Alege ziua și ora</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {days.map((d, i) => (
              <button key={i} type="button" onClick={() => setDay(i)} className="min-h-[56px] rounded-xl border text-sm transition" style={chip(day === i)}>
                <span className="block">{ZILE[d.getDay()]}</span>
                <span className="block font-semibold">{d.getDate()}.{String(d.getMonth() + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
          {day !== null && (
            <div className="mt-4 flex flex-wrap gap-2">
              {ORE.map((h) => (
                <button key={h} type="button" onClick={() => setHour(h)} className="min-h-[44px] rounded-full border px-4 text-[15px] transition" style={chip(hour === h)}>
                  {h}
                </button>
              ))}
            </div>
          )}
          <div className="mt-6 flex gap-2">
            <button type="button" onClick={() => setStep(0)} className="min-h-[50px] rounded-full border px-5" style={chip(false)}>Înapoi</button>
            <button type="button" disabled={day === null || !hour} onClick={() => setStep(2)} className="min-h-[50px] flex-1 rounded-full font-semibold disabled:opacity-40" style={btn}>Continuă</button>
          </div>
        </>
      )}

      {step === steps - 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault(); // demo: nu trimitem nimic
            setStep(steps);
          }}
        >
          <p className="mt-2 text-lg font-semibold">Datele tale</p>
          <label className="mt-4 block text-sm" style={{ color: t.muted }}>
            Nume
            <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block min-h-[48px] w-full rounded-xl border px-4 text-[16px]" style={input} />
          </label>
          <label className="mt-3 block text-sm" style={{ color: t.muted }}>
            Telefon
            <input value={phone} onChange={(e) => setPhone(e.target.value)} required inputMode="tel" className="mt-1 block min-h-[48px] w-full rounded-xl border px-4 text-[16px]" style={input} />
          </label>
          {f.extraLabel && (
            <label className="mt-3 block text-sm" style={{ color: t.muted }}>
              {f.extraLabel}
              <textarea value={extra} onChange={(e) => setExtra(e.target.value)} rows={3} className="mt-1 block w-full rounded-xl border px-4 py-3 text-[16px]" style={input} />
            </label>
          )}
          <p className="mt-3 text-xs" style={{ color: t.muted }}>Exemplu: nimic nu se trimite din această pagină.</p>
          <div className="mt-5 flex gap-2">
            <button type="button" onClick={() => setStep(step - 1)} className="min-h-[50px] rounded-full border px-5" style={chip(false)}>Înapoi</button>
            <button type="submit" className="min-h-[50px] flex-1 rounded-full font-semibold" style={btn}>{f.cta}</button>
          </div>
        </form>
      )}
    </div>
  );
}
