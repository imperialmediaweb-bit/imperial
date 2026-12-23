"use client";

// „Fabrica live”: vizitatorul scrie ce afacere are și macheta site-ului lui se construiește
// sub ochii lui. Totul rulează în browser, fără cereri și fără cost pe vizitator.

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import Image from "next/image";
import { DOMAINS, businessName, matchDomain, type AtelierDomain } from "./domains";

interface Build {
  id: number;
  domain: AtelierDomain;
  name: string;
}

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function LiveBuild() {
  const [text, setText] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [build, setBuild] = useState<Build>({ id: 0, domain: DOMAINS[0], name: DOMAINS[0].sampleName });
  // Până atinge vizitatorul ceva, fabrica își construiește singură site-urile pe rând.
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      setBuild((b) => {
        const next = DOMAINS[(DOMAINS.indexOf(b.domain) + 1) % DOMAINS.length]!;
        return { id: b.id + 1, domain: next, name: next.sampleName };
      });
    }, 5200);
    return () => window.clearInterval(t);
  }, [touched]);

  const start = (domain: AtelierDomain, name: string) => {
    setTouched(true);
    setNotFound(false);
    setBuild((b) => ({ id: b.id + 1, domain, name }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const domain = matchDomain(text);
    if (!domain) {
      setNotFound(true);
      return;
    }
    start(domain, businessName(text, domain));
  };

  const { domain, name } = build;
  const dark = domain.surface === "dark";
  const initials = name
    .split(/\s+/)
    .filter((w) => /^[\p{L}]/u.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  const host = `${name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 20)}.ro`;

  return (
    <section className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 pb-20 pt-10 md:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:pt-14">
      <div className="min-w-0">
        <h1 className="font-serifd text-[clamp(2.5rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.01em]">
          Scrie afacerea ta.
          <br />
          <span className="italic text-[color:var(--at-gold)]">Vezi site‑ul</span> pe loc.
        </h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[color:var(--at-mute)]">
          Numele și domeniul firmei. În câteva secunde vezi site‑ul, cu programări.
        </p>

        <form onSubmit={onSubmit} className="mt-8 flex max-w-lg gap-2">
          <label htmlFor="at-business" className="sr-only">
            Ce afacere ai?
          </label>
          <input
            id="at-business"
            value={text}
            onChange={(e) => {
              setTouched(true);
              setText(e.target.value);
            }}
            placeholder="ex. Pizzeria Bella Botoșani"
            autoComplete="off"
            className="at-input min-w-0 flex-1 rounded-full border border-[color:var(--at-line)] bg-transparent px-5 py-3.5 text-[16px] placeholder:text-[color:var(--at-faint)]"
          />
          <button
            type="submit"
            className="at-btn rounded-full bg-[color:var(--at-ink)] px-6 py-3.5 text-[15px] font-medium text-[color:var(--at-bg)] transition-transform active:scale-[0.97]"
          >
            Construiește
          </button>
        </form>
        <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-[14px] text-[color:var(--at-mute)]">
          {notFound
            ? "Încă nu recunoaștem domeniul ăsta. Alege unul de mai jos sau scrie-ne: facem site pentru orice afacere."
            : ""}
        </p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Alege un domeniu">
          {DOMAINS.map((dm) => (
            <button
              key={dm.id}
              type="button"
              aria-pressed={dm.id === domain.id}
              onClick={() => {
                setText("");
                start(dm, dm.sampleName);
              }}
              className="at-chip rounded-full px-4 py-2 text-[14px]"
            >
              {dm.label}
            </button>
          ))}
        </div>

        <ol key={`log-${build.id}`} className="at-log mt-8 space-y-1.5 font-jmono text-[12.5px] text-[color:var(--at-mute)]">
          {[
            `logo din inițiale: ${initials}`,
            `culoare: ${domain.accent}`,
            "poza principală",
            `buton: „${domain.cta}”`,
            "programare online",
          ].map((line, i) => (
            <li key={line} style={d(0.25 + i * 0.35)}>
              <span className="mr-2 text-[color:var(--at-gold)]">✓</span>
              {line}
            </li>
          ))}
        </ol>
      </div>

      {/* Macheta: se reconstruiește de la zero la fiecare alegere */}
      <div
        key={`mock-${build.id}`}
        aria-label={`Machetă de site pentru ${name}`}
        role="img"
        className="min-w-0 overflow-hidden rounded-[18px] border border-[color:var(--at-line)] shadow-[0_40px_120px_-30px_var(--at-shadow)]"
        style={{ background: dark ? "var(--at-mock-dark)" : "var(--at-mock-light)", color: dark ? "var(--at-mock-dark-ink)" : "var(--at-mock-light-ink)" }}
      >
        <div className="flex items-center gap-2 border-b border-black/10 bg-[color:var(--at-chrome)] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--at-chrome-dot-1)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--at-chrome-dot-2)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--at-chrome-dot-3)]" />
          <span className="ml-3 truncate rounded-md bg-black/30 px-3 py-1 font-jmono text-[11.5px] text-[color:var(--at-mute)]">
            {host}
          </span>
        </div>

        <div className="at-step flex items-center justify-between px-6 py-4" style={d(0.1)}>
          <div className="flex items-center gap-3">
            <span
              className="grid h-9 w-9 place-items-center rounded-full text-[13px] font-semibold text-white"
              style={{ background: domain.accent }}
            >
              {initials}
            </span>
            <span className="font-serifd text-[20px]">{name}</span>
          </div>
          <div className="hidden gap-5 text-[13px] opacity-70 sm:flex">
            <span>Despre</span>
            <span>Servicii</span>
            <span>Contact</span>
          </div>
        </div>

        <div className="grid gap-0 sm:grid-cols-[1.15fr_1fr]">
          <div className="at-wipe relative aspect-[4/3] sm:aspect-auto sm:min-h-[340px]" style={d(0.45)}>
            <Image src={domain.image} alt={domain.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" priority={build.id === 0} />
          </div>
          <div className="flex flex-col justify-center gap-4 px-6 py-7">
            <p className="at-step font-serifd text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.05]" style={d(0.9)}>
              {domain.headline}
            </p>
            <ul className="space-y-1.5 text-[14px] opacity-80">
              {domain.features.map((f, i) => (
                <li key={f} className="at-step flex items-center gap-2" style={d(1.15 + i * 0.12)}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: domain.accent }} />
                  {f}
                </li>
              ))}
            </ul>
            <span
              className="at-step mt-1 inline-flex w-fit rounded-full px-5 py-2.5 text-[14px] font-medium text-white"
              style={{ ...d(1.55), background: domain.accent }}
            >
              {domain.cta}
            </span>
          </div>
        </div>

        <div className="at-step border-t border-black/10 px-6 py-4" style={d(1.85)}>
          <p className="text-[13px] opacity-60">Programare online, mâine</p>
          <div className="mt-2.5 flex flex-wrap gap-2 text-[13px]">
            {["09:00", "10:30", "12:00", "14:30", "16:00"].map((h, i) => (
              <span
                key={h}
                className="rounded-full border px-3 py-1"
                style={
                  i === 2
                    ? { background: domain.accent, borderColor: domain.accent, color: "var(--at-white)" }
                    : { borderColor: dark ? "var(--at-mock-dark-line)" : "var(--at-mock-light-line)" }
                }
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
