// Propunere de site pentru senatorul Ovidiu Jitaru — arătată de Bogdan pe teren.
// Neindexată (layout-ul /demo). Doar fapte publice, cu sursa lor; restul e marcat ca loc
// pentru conținutul lui. Fără declarații, realizări sau cifre inventate.

import type { Metadata } from "next";
import Image from "next/image";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { DemoForm } from "@/components/demo/DemoForm";
import type { Demo } from "@/lib/demos";
import { SenatorChat } from "@/components/demo/SenatorChat";
import { INITIATIVE, PRESA } from "@/lib/propunere-jitaru";

export const metadata: Metadata = { title: "Ovidiu Jitaru — propunere de site · Imperial Media" };

const BLUE = "#0b2a5b";
const GOLD = "#f2b705";
const line = "rgba(11,42,91,0.12)";

// formularul de sesizări folosește componenta demo (nu trimite nimic)
const formDemo = {
  theme: { bg: "#f6f8fb", surface: "#ffffff", text: "#0f1f3a", muted: "#5a6a82", accent: BLUE, accentText: "#ffffff", dark: false, serif: false },
  form: { kind: "oferta", title: "Trimiteți o sesizare", cta: "Trimite sesizarea", options: ["Drumuri și infrastructură", "Energie și utilități", "Digitalizare", "Altă problemă"], askDate: false, extraLabel: "Descrieți problema și localitatea" },
} as unknown as Demo;

const H2 = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <h2 className="text-[clamp(1.8rem,4.5vw,2.8rem)] font-bold leading-tight" style={{ color: light ? "#fff" : BLUE }}>{children}</h2>
);

const Src = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{children}</a>
);

export default function PropunereJitaru() {
  return (
    <div style={{ background: "#f6f8fb", color: "#0f1f3a" }}>
      <DemoBanner forName="Ovidiu Jitaru" subtle />

      {/* hero */}
      <header style={{ background: `linear-gradient(135deg, ${BLUE} 0%, #123d80 100%)` }} className="text-white">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 pt-10 sm:px-6 md:grid-cols-[1.2fr_1fr] md:pt-16">
          <div className="pb-10 md:pb-20">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD }}>Senator de Botoșani</p>
            <h1 className="mt-4 text-[clamp(2.6rem,8vw,5rem)] font-bold leading-[1.02]">Ovidiu Jitaru</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">Antreprenor. Senator. Proiecte și susținere pentru Botoșani.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#senat" className="inline-flex min-h-[52px] items-center justify-center rounded-full px-7 font-semibold" style={{ background: GOLD, color: BLUE }}>Activitatea în Senat</a>
              <a href="#sesizari" className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-7 font-medium">Scrieți-mi</a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-sm self-end">
            <div className="relative aspect-[2/3] overflow-hidden rounded-t-[2rem]">
              <Image src="/demo/propuneri/jitaru.jpg" alt="Ovidiu Jitaru, fotografie oficială" fill priority sizes="(max-width: 768px) 80vw, 380px" className="object-cover object-top" />
            </div>
            <figcaption className="absolute bottom-2 right-3 text-[10px] text-white/70">Foto: senat.ro</figcaption>
          </figure>
        </div>
      </header>

      {/* povestea */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: "#b07f00" }}>Povestea</p>
        <H2>Din 1994, construiește în Botoșani</H2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            { k: "1994", t: "Fondator Elsaco", d: "A înființat Elsaco în Botoșani, alături de Valeriu Iftime, Petru Parfenov și Doru Popa." },
            { k: "~180 mil. €", t: "Afacerile grupului Elsaco", d: "Cifra de afaceri a grupului în 2023 — o companie de tehnologie născută la Botoșani." },
            { k: "2024", t: "Senator de Botoșani", d: "Ales în Circumscripția nr. 7 Botoșani, din partea PNL." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border bg-white p-6" style={{ borderColor: line }}>
              <p className="text-3xl font-bold" style={{ color: BLUE }}>{x.k}</p>
              <p className="mt-2 font-semibold">{x.t}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[#5a6a82]">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#5a6a82]">
          Surse: <Src href="https://www.profit.ro/povesti-cu-profit/real-estate-constructii/exclusiv-foto-noul-senator-ovidiu-jitaru-actionar-al-fc-botosani-isi-extinde-investitiile-imobiliare-din-bucuresti-alaturi-de-grupul-the-corner-22080860">Profit.ro</Src>,{" "}
          <Src href="https://ro.wikipedia.org/wiki/Elsaco">Wikipedia — Elsaco</Src>,{" "}
          <Src href="https://www.senat.ro/FisaSenator.aspx?ParlamentarID=7193aafe-9862-45bf-b876-6f90dfa96616">senat.ro</Src>. În site, povestea o scrieți dumneavoastră.
        </p>
      </section>

      {/* senat */}
      <section id="senat" className="scroll-mt-16 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <H2>Activitatea în Senat</H2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { r: "Secretar", c: "Comisia pentru energie, infrastructură energetică și resurse minerale" },
              { r: "Membru", c: "Comisia pentru comunicații, tehnologia informației și inteligență artificială" },
              { r: "Membru", c: "Grupul parlamentar de prietenie cu Danemarca" },
            ].map((x) => (
              <li key={x.c} className="rounded-2xl border p-6" style={{ borderColor: line }}>
                <p className="text-sm font-semibold uppercase tracking-[0.15em]" style={{ color: "#b07f00" }}>{x.r}</p>
                <p className="mt-2 font-semibold leading-snug">{x.c}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl font-bold" style={{ color: BLUE }}>Inițiative legislative</h3>
          <ul className="mt-4 divide-y rounded-2xl border" style={{ borderColor: line }}>
            {INITIATIVE.map((i) => (
              <li key={i.nr} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4" style={{ borderColor: line }}>
                <a href={i.url} target="_blank" rel="noopener noreferrer" className="shrink-0 font-mono text-sm font-semibold underline-offset-2 hover:underline" style={{ color: BLUE }}>{i.nr}</a>
                <span className="flex-1">
                  <span className="font-medium">{i.titlu}</span>
                  <span className="block text-sm text-[#5a6a82]">{i.rol === "primul inițiator" ? <b style={{ color: "#b07f00" }}>Primul inițiator</b> : "Co-inițiator"} · {i.stadiu}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[#5a6a82]">Lista se actualizează automat de pe senat.ro la fiecare inițiativă nouă.</p>
        </div>
      </section>

      {/* proiecte pe hartă */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <H2>Proiecte pentru Botoșani</H2>
        <p className="mt-3 max-w-2xl text-[#5a6a82]">Fiecare proiect, pe harta județului: ce este, unde, în ce stadiu. Plus cronologia „Ce am făcut / Ce urmează”.</p>
        <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-3xl" style={{ background: "linear-gradient(160deg,#e8eef8,#d6e1f2)" }}>
          {/* contur stilizat al județului, cu puncte de exemplu */}
          <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M60 60 L140 30 L230 40 L320 25 L360 80 L340 150 L280 210 L190 225 L110 200 L55 140 Z" fill="#ffffff" stroke={BLUE} strokeWidth="2" opacity="0.9" />
            {[[120, 90], [210, 80], [290, 110], [170, 160], [250, 180]].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="11" fill={GOLD} opacity="0.35" />
                <circle cx={x} cy={y} r="5" fill={BLUE} />
              </g>
            ))}
          </svg>
          <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-medium" style={{ color: BLUE }}>Exemplu — aici apar proiectele dumneavoastră</p>
        </div>
      </section>

      {/* știri */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <H2>Știri și apariții în presă</H2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {PRESA.map((a) => (
              <li key={a.url}>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="block h-full rounded-2xl border p-5 transition hover:shadow-md" style={{ borderColor: line }}>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: "#b07f00" }}>{a.sursa} · {new Date(a.data).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}</span>
                  <span className="mt-2 block font-semibold leading-snug">{a.titlu}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-[#5a6a82]">Preluate automat din presă și de pe Facebook — titlul și linkul către articol.</p>
        </div>
      </section>

      {/* sesizări + cabinet */}
      <section id="sesizari" className="mx-auto grid max-w-6xl scroll-mt-16 gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <H2>Sesizări și audiențe</H2>
          <p className="mt-3 text-[#5a6a82]">Cetățenii trimit o problemă sau își programează audiența, iar cabinetul primește totul pe e-mail.</p>
          <div className="mt-6"><DemoForm demo={formDemo} /></div>
        </div>
        <div>
          <H2>Întreabă senatorul</H2>
          <div className="mt-6"><SenatorChat accent={BLUE} /></div>
          <p className="mt-3 text-sm text-[#5a6a82]">Asistent demonstrativ: răspunde doar din informațiile publice de pe site. Adresa și programul cabinetului se adaugă la lansare.</p>
        </div>
      </section>

      {/* ce primiți */}
      <section style={{ background: BLUE }} className="py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <H2 light>Ce primiți</H2>
          <ul className="mt-6 grid gap-3 text-[16px] md:grid-cols-2">
            {[
              "Site nou, modern și rapid, pe telefon și calculator",
              "Activitatea din Senat preluată automat de pe senat.ro",
              "Știrile de pe Facebook și aparițiile din presă, automat",
              "Proiectele pe hartă, cu „Ce am făcut / Ce urmează”",
              "Sesizări și audiențe programate online",
              "Asistent „Întreabă senatorul”, 24 din 24",
              "Îl actualizați singur, din telefon",
              "Siguranță, copii de rezervă și găzduire incluse",
            ].map((x) => (
              <li key={x} className="flex gap-3"><span style={{ color: GOLD }}>✓</span><span>{x}</span></li>
            ))}
          </ul>
          <p className="mt-8 text-white/80">
            Exemplu real, făcut de noi: <a href="https://valeriuiftime.ro" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2" style={{ color: GOLD }}>valeriuiftime.ro</a> — proiectele județului pe hartă și Atlasul economic 3D.
          </p>
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-sm text-[#5a6a82]">
        Propunere de site pentru Ovidiu Jitaru, realizată de <a href="https://imperial-media.ro" className="underline underline-offset-2">Imperial Media</a> · 0741 970 247
      </footer>
    </div>
  );
}
