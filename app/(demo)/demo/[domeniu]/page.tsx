// Demo general pe domeniu: o firmă inventată, ca exemplu de site. Neindexat.

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { DemoForm } from "@/components/demo/DemoForm";
import { DEMOS, getDemo } from "@/lib/demos";

export function generateStaticParams() {
  return DEMOS.map((d) => ({ domeniu: d.slug }));
}

export async function generateMetadata(props: { params: Promise<{ domeniu: string }> }): Promise<Metadata> {
  const d = getDemo((await props.params).domeniu);
  return d ? { title: `${d.name} — exemplu de site pentru ${d.domain.toLowerCase()} · Imperial Media` } : {};
}

export default async function DemoPage(props: { params: Promise<{ domeniu: string }> }) {
  const d = getDemo((await props.params).domeniu);
  if (!d) notFound();
  const t = d.theme;
  const heading = t.serif ? "var(--font-fraunces), Georgia, serif" : "var(--font-inter), system-ui, sans-serif";
  const line = t.dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
  const H = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-[clamp(1.7rem,4.5vw,2.6rem)] font-semibold leading-tight" style={{ fontFamily: heading }}>{children}</h2>
  );

  return (
    <div style={{ background: t.bg, color: t.text }}>
      <DemoBanner />

      {/* meniu simplu al firmei */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <span className="text-xl font-semibold" style={{ fontFamily: heading }}>{d.name}</span>
        <a href="#formular" className="min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold" style={{ background: t.accent, color: t.accentText }}>
          {d.form.title}
        </a>
      </nav>

      {/* hero */}
      <header className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[4/5] sm:aspect-[16/8]">
            <Image src={d.hero} alt={`Imagine de prezentare pentru ${d.domain.toLowerCase()} (exemplu)`} fill priority sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-12">
            <p className="text-sm uppercase tracking-[0.2em] text-white/80">{d.domain} · exemplu</p>
            <h1 className="mt-3 max-w-2xl text-[clamp(2.2rem,7vw,4.4rem)] font-semibold leading-[1.02]" style={{ fontFamily: heading }}>{d.tagline}</h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/85">{d.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#formular" className="inline-flex min-h-[52px] items-center justify-center rounded-full px-7 font-semibold" style={{ background: t.accent, color: t.accentText }}>{d.form.title}</a>
              <a href="tel:0741970247" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-7 font-medium text-white">Sună acum</a>
            </div>
          </div>
        </div>
      </header>

      {/* de ce site-ul ăsta lucrează pentru firmă */}
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-16 sm:grid-cols-3 sm:px-6">
        {d.highlights.map((h) => (
          <div key={h.title} className="rounded-2xl border p-6" style={{ background: t.surface, borderColor: line }}>
            <p className="text-lg font-semibold">{h.title}</p>
            <p className="mt-2 text-[15px] leading-relaxed" style={{ color: t.muted }}>{h.text}</p>
          </div>
        ))}
      </section>

      {/* meniu / servicii */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <H>{d.listTitle}</H>
        <p className="mt-2 text-sm" style={{ color: t.muted }}>Prețuri de exemplu. În site-ul tău le modifici singur, din telefon.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {d.list.map((g) => (
            <div key={g.group}>
              <p className="text-sm font-semibold uppercase tracking-[0.15em]" style={{ color: t.accent }}>{g.group}</p>
              <ul className="mt-3 divide-y" style={{ borderColor: line }}>
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-baseline justify-between gap-4 py-3" style={{ borderColor: line }}>
                    <span>
                      <span className="font-medium">{it.name}</span>
                      {it.desc && <span className="block text-sm" style={{ color: t.muted }}>{it.desc}</span>}
                    </span>
                    <span className="shrink-0 font-semibold">{it.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* galerie */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <H>{d.slug === "constructii" ? "Lucrări realizate" : "Galerie"}</H>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {d.gallery.map((src, i) => (
            <div key={src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"}`}>
              <Image src={src} alt={`Fotografie de exemplu ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm" style={{ color: t.muted }}>În site-ul tău apar pozele tale: localul, produsele, lucrările.</p>
      </section>

      {/* echipa */}
      {d.team && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <H>Echipa</H>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {d.team.map((m) => (
              <div key={m.role} className="rounded-2xl border p-6" style={{ background: t.surface, borderColor: line }}>
                <div className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-semibold" style={{ background: t.accent, color: t.accentText }}>
                  {m.role.charAt(0)}
                </div>
                <p className="mt-4 font-semibold">{m.role}</p>
                <p className="mt-1 text-[15px]" style={{ color: t.muted }}>{m.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm" style={{ color: t.muted }}>În site-ul tău: poza, numele și experiența fiecărui om din echipă.</p>
        </section>
      )}

      {/* recenzii: loc marcat, fără recenzii inventate */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-dashed p-8 text-center" style={{ borderColor: t.accent }}>
          <p className="text-lg font-semibold">Aici apar recenziile tale de pe Google</p>
          <p className="mt-2 text-[15px]" style={{ color: t.muted }}>Nota și cele mai bune păreri ale clienților, preluate de pe profilul tău.</p>
        </div>
      </section>

      {/* formular + program */}
      <section id="formular" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-4 pb-20 sm:px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <H>{d.form.title}</H>
          <div className="mt-6"><DemoForm demo={d} /></div>
        </div>
        <div>
          <H>Program</H>
          <ul className="mt-6 space-y-2 text-[16px]">
            {d.hours.map((h) => <li key={h}>{h}</li>)}
          </ul>
          {d.areas && (
            <>
              <p className="mt-8 font-semibold">Zone deservite</p>
              <p className="mt-2" style={{ color: t.muted }}>{d.areas.join(" · ")}</p>
            </>
          )}
          <div className="mt-8 flex aspect-[4/3] items-center justify-center rounded-2xl border text-center text-sm" style={{ borderColor: line, background: t.surface, color: t.muted }}>
            Aici apare harta cu adresa ta
          </div>
        </div>
      </section>

      <footer className="border-t px-4 py-8 text-center text-sm" style={{ borderColor: line, color: t.muted }}>
        {d.name} este o firmă de exemplu. Site realizat de{" "}
        <a href="https://imperial-media.ro" className="underline underline-offset-2">Imperial Media</a> · 0741 970 247
      </footer>
    </div>
  );
}
