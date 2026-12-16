// Propunere de site pentru senatorul Ovidiu Jitaru — după macheta aprobată de Ionuț.
// Neindexată (layout-ul /demo). DOAR fapte publice verificate (senat.ro, presă); ce nu
// avem (citat, proiecte, galerie) e marcat clar ca loc pentru conținutul lui.

import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight, Briefcase, Building2, ChevronRight, Cpu, FileText, GraduationCap, HeartPulse,
  Landmark, Leaf, MapPin, MessageCircle, Route, Send, Shield, TrendingUp, Users, Zap,
} from "lucide-react";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { SenatorChat } from "@/components/demo/SenatorChat";
import { INITIATIVE, PRESA } from "@/lib/propunere-jitaru";

export const metadata: Metadata = { title: "Ovidiu Jitaru — propunere de site · Imperial Media" };

const NAVY = "#0a2350";
const NAVY2 = "#0f3270";
const GOLD = "#f2b705";
const GOLD_D = "#b98a00";
const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" };

const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em]" style={{ color: light ? GOLD : GOLD_D }}>
    <span className="h-[2px] w-8" style={{ background: GOLD }} />
    {children}
  </p>
);

const Btn = ({ href, children, kind = "gold" }: { href: string; children: React.ReactNode; kind?: "gold" | "outline" | "outlineDark" }) => (
  <a
    href={href}
    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 text-[15px] font-semibold transition hover:brightness-105"
    style={
      kind === "gold"
        ? { background: `linear-gradient(180deg, #ffd24a, ${GOLD})`, color: NAVY, boxShadow: "0 8px 24px rgba(242,183,5,0.25)" }
        : kind === "outline"
          ? { border: "1.5px solid rgba(255,255,255,0.6)", color: "#fff" }
          : { border: `1.5px solid ${GOLD}`, color: NAVY, background: "#fff" }
    }
  >
    {children}
  </a>
);

const stadiuColor = (s: string) =>
  s.includes("lucru") ? { bg: "#e6eefc", fg: "#1d4ed8" } : s.includes("neconstitu") ? { bg: "#fdecec", fg: "#b42318" } : { bg: "#e7f6ec", fg: "#137a3a" };

const fmt = (d: string) => new Date(d).toLocaleDateString("ro-RO", { day: "numeric", month: "short", year: "numeric" });

export default function PropunereJitaru() {
  return (
    <div style={{ background: "#f5f7fb", color: "#0f1f3a" }}>
      <DemoBanner forName="Ovidiu Jitaru" subtle />

      {/* ───────── HERO ───────── */}
      <section className="relative overflow-hidden text-white" style={{ background: `radial-gradient(120% 90% at 75% 10%, ${NAVY2} 0%, ${NAVY} 55%, #071a3d 100%)` }}>
        {/* arcuri aurii, ca în machetă */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-100 700 C 300 520, 700 820, 1540 560" stroke={GOLD} strokeOpacity="0.55" strokeWidth="2" fill="none" />
          <path d="M-100 740 C 380 600, 760 860, 1540 620" stroke={GOLD} strokeOpacity="0.25" strokeWidth="1.5" fill="none" />
        </svg>

        {/* meniu */}
        <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border" style={{ borderColor: GOLD, color: GOLD }}><Shield className="h-5 w-5" aria-hidden="true" /></span>
            <span>
              <span className="block text-lg font-semibold leading-none" style={serif}>Ovidiu Jitaru</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">Senator de Botoșani</span>
            </span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-white/85 lg:flex">
            {[["Despre", "#despre"], ["Activitate în Senat", "#senat"], ["Proiecte", "#proiecte"], ["Presă", "#presa"], ["Contact", "#contact"]].map(([l, h]) => (
              <li key={h}><a href={h} className="hover:text-white">{l}</a></li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 text-sm font-semibold" style={{ background: GOLD, color: NAVY }}>
            <Send className="h-4 w-4" aria-hidden="true" /> Scrieți-mi
          </a>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-6 px-4 pt-6 sm:px-6 md:grid-cols-[1fr_1fr]">
          <div className="pb-32 md:pb-40">
            <Eyebrow light>Senator de Botoșani</Eyebrow>
            <h1 className="mt-5 text-[clamp(3rem,9vw,5.6rem)] font-semibold leading-[0.95]" style={serif}>Ovidiu<br />Jitaru</h1>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/85">Antreprenor. Senator. Proiecte și susținere pentru Botoșani.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Btn href="#senat"><Landmark className="h-4 w-4" aria-hidden="true" /> Activitatea în Senat <ArrowRight className="h-4 w-4" aria-hidden="true" /></Btn>
              <Btn href="#intreaba" kind="outline"><MessageCircle className="h-4 w-4" aria-hidden="true" /> Întreabă senatorul</Btn>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-md self-end">
            <div className="absolute -inset-8 rounded-full" style={{ background: `radial-gradient(circle, rgba(242,183,5,0.28), transparent 65%)` }} aria-hidden="true" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[2.5rem] border-x border-t" style={{ borderColor: "rgba(242,183,5,0.45)" }}>
              <Image src="/demo/propuneri/jitaru.jpg" alt="Ovidiu Jitaru, fotografie oficială" fill priority sizes="(max-width: 768px) 90vw, 440px" className="object-cover object-top" />
            </div>
            <figcaption className="absolute bottom-2 right-3 text-[10px] text-[#5a6a82]">Foto: senat.ro</figcaption>
          </figure>
        </div>
      </section>

      {/* ───────── CIFRE ───────── */}
      <div className="relative z-20 mx-auto -mt-20 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#e6ebf3] shadow-[0_20px_60px_rgba(10,35,80,0.18)] md:grid-cols-4">
          {[
            { i: Briefcase, k: "1994", t: "Fondator Elsaco" },
            { i: Landmark, k: "2024", t: "Senator de Botoșani" },
            { i: FileText, k: String(INITIATIVE.length), t: "inițiative legislative" },
            { i: Users, k: "30+", t: "ani de antreprenoriat" },
          ].map((s) => (
            <div key={s.t} className="flex items-center gap-3 bg-white p-5">
              <s.i className="h-8 w-8 shrink-0" style={{ color: GOLD_D }} aria-hidden="true" />
              <span>
                <span className="block text-2xl font-bold" style={{ color: NAVY }}>{s.k}</span>
                <span className="text-[13px] text-[#5a6a82]">{s.t}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ───────── DESPRE ───────── */}
      <section id="despre" className="mx-auto grid max-w-6xl scroll-mt-6 gap-10 px-4 py-20 sm:px-6 md:grid-cols-[0.9fr_1.2fr_0.8fr] md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg md:aspect-[3/4]">
          <Image src="/demo/propuneri/jitaru.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover object-[center_20%]" />
        </div>
        <div>
          <Eyebrow>Despre</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={{ ...serif, color: NAVY }}>De la antreprenoriat la Senatul României</h2>
          <p className="mt-5 leading-relaxed text-[#3d4d66]">
            În 1994 a fondat Elsaco la Botoșani, alături de Valeriu Iftime, Petru Parfenov și Doru Popa — un grup de tehnologie care a ajuns la afaceri de circa 180 de milioane de euro în 2023. Din decembrie 2024 este senator PNL de Botoșani.
          </p>
          <p className="mt-3 text-xs text-[#5a6a82]">Surse: Profit.ro, Wikipedia (Elsaco), senat.ro. În site, povestea o scrieți dumneavoastră.</p>
          <div className="mt-6"><Btn href="#senat" kind="outlineDark">Activitatea în Senat <ArrowRight className="h-4 w-4" aria-hidden="true" /></Btn></div>
        </div>
        <ul className="space-y-4 md:border-l md:pl-6" style={{ borderColor: "#e6ebf3" }}>
          {[
            { i: Briefcase, t: "Antreprenor, din 1994" },
            { i: MapPin, t: "Senator ales în Botoșani" },
            { i: Zap, t: "Secretar, Comisia pentru energie" },
            { i: Cpu, t: "Membru, Comisia pentru digitalizare și AI" },
          ].map((x) => (
            <li key={x.t} className="flex items-center gap-3 border-b pb-4 text-[15px] font-medium last:border-0" style={{ borderColor: "#e6ebf3", color: NAVY }}>
              <x.i className="h-5 w-5 shrink-0" style={{ color: GOLD_D }} aria-hidden="true" /> {x.t}
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── SENAT ───────── */}
      <section id="senat" className="scroll-mt-6 py-20 text-white" style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)` }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow light>Activitatea în Senat</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={serif}>Inițiative legislative</h2>
            <p className="mt-4 max-w-sm leading-relaxed text-white/80">Energie, gaze, securitate cibernetică, fondul funciar, familie. Lista se actualizează automat de pe senat.ro.</p>
            <div className="mt-6"><Btn href="https://www.senat.ro/FisaSenator.aspx?ParlamentarID=7193aafe-9862-45bf-b876-6f90dfa96616">Fișa de pe senat.ro <ArrowRight className="h-4 w-4" aria-hidden="true" /></Btn></div>
          </div>
          <ul className="divide-y rounded-2xl bg-white text-[#0f1f3a] shadow-2xl" style={{ borderColor: "#eef1f6" }}>
            {INITIATIVE.map((i) => {
              const c = stadiuColor(i.stadiu);
              return (
                <li key={i.nr}>
                  <a href={i.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 transition hover:bg-[#f7f9fc]">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0" style={{ color: GOLD_D }} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium leading-snug">{i.titlu}</span>
                      <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono text-[#5a6a82]">{i.nr}</span>
                        {i.rol === "primul inițiator" && <span className="rounded-full px-2 py-0.5 font-semibold" style={{ background: "#fff4cc", color: GOLD_D }}>Primul inițiator</span>}
                        <span className="rounded-full px-2 py-0.5 font-medium" style={{ background: c.bg, color: c.fg }}>{i.stadiu}</span>
                      </span>
                    </span>
                    <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-[#9aa7ba]" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────── PROIECTE ───────── */}
      <section id="proiecte" className="mx-auto grid max-w-6xl scroll-mt-6 items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.2fr_0.8fr]">
        <div>
          <Eyebrow>Dezvoltare locală</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={{ ...serif, color: NAVY }}>Proiecte pentru Botoșani</h2>
          <p className="mt-4 leading-relaxed text-[#3d4d66]">Fiecare proiect pe harta județului, cu stadiul lui și „Ce am făcut / Ce urmează”.</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: GOLD_D }}>Exemplu — aici apar proiectele dumneavoastră</p>
        </div>
        <div className="relative aspect-[5/4]">
          <svg viewBox="0 0 400 320" className="h-full w-full drop-shadow-[0_20px_30px_rgba(10,35,80,0.25)]" aria-label="Harta stilizată a județului Botoșani, cu proiecte de exemplu">
            <defs>
              <linearGradient id="jud" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6b3a" /><stop offset="1" stopColor="#1d4a2a" /></linearGradient>
            </defs>
            <path d="M70 70 L150 35 L230 50 L330 30 L375 95 L350 175 L290 250 L200 285 L120 255 L60 180 Z" fill="url(#jud)" stroke={GOLD} strokeWidth="4" strokeLinejoin="round" />
            <text x="205" y="165" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" letterSpacing="2">BOTOȘANI</text>
            {[[135, 100], [235, 85], [300, 130], [170, 205], [260, 215]].map(([x, y], i) => (
              <g key={i}>
                <path d={`M${x} ${y} c-9 -14 -14 -20 -14 -27 a14 14 0 0 1 28 0 c0 7 -5 13 -14 27 z`} fill={GOLD} stroke="#fff" strokeWidth="2" />
                <circle cx={x} cy={y - 27} r="4.5" fill={NAVY} />
              </g>
            ))}
          </svg>
        </div>
        <ul className="space-y-2.5">
          {[
            { i: Route, t: "Infrastructură" },
            { i: HeartPulse, t: "Sănătate" },
            { i: GraduationCap, t: "Educație" },
            { i: TrendingUp, t: "Dezvoltare economică" },
            { i: Leaf, t: "Mediu și energie" },
          ].map((c) => (
            <li key={c.t} className="flex min-h-[48px] items-center gap-3 rounded-xl px-4 text-[15px] font-medium text-white shadow" style={{ background: NAVY }}>
              <c.i className="h-5 w-5" style={{ color: GOLD }} aria-hidden="true" /> <span className="flex-1">{c.t}</span> <ChevronRight className="h-4 w-4 text-white/60" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── PRESĂ ───────── */}
      <section id="presa" className="scroll-mt-6 py-20 text-white" style={{ background: `linear-gradient(180deg, ${NAVY} 0%, #071a3d 100%)` }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Eyebrow light>Apariții în presă</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={serif}>Declarații, analize<br className="hidden sm:block" /> și poziții publice</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PRESA.map((a) => (
              <li key={a.url}>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-xl bg-white p-5 text-[#0f1f3a] transition hover:-translate-y-0.5 hover:shadow-xl">
                  <span className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold" style={{ color: "#b42318" }}>{a.sursa}</span>
                    <span className="text-[#5a6a82]">{fmt(a.data)}</span>
                  </span>
                  <span className="mt-3 text-[15px] font-semibold leading-snug">{a.titlu}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/60">Preluate automat din presă și de pe Facebook: titlu și link către articol.</p>
        </div>
      </section>

      {/* ───────── MESAJ + ASISTENT ───────── */}
      <section id="intreaba" className="scroll-mt-6 relative overflow-hidden py-20" style={{ background: "linear-gradient(135deg, #10305f 0%, #2a3f5f 50%, #8a5a1c 100%)" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1fr]">
          <div className="text-white">
            <p className="text-6xl leading-none" style={{ ...serif, color: GOLD }}>“</p>
            <p className="mt-2 text-2xl italic leading-snug text-white/95" style={serif}>Antreprenor. Senator. Proiecte și susținere pentru Botoșani.</p>
            <p className="mt-4 text-sm text-white/60">Motto-ul de pe pagina de Facebook. Aici apare mesajul dumneavoastră către botoșăneni.</p>
          </div>
          <SenatorChat accent={NAVY} />
        </div>
      </section>

      {/* ───────── GALERIE ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-[clamp(1.6rem,3.5vw,2.2rem)] font-semibold" style={{ ...serif, color: NAVY }}>Botoșani — un viitor mai bun</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex aspect-[4/3] items-center justify-center rounded-xl text-center text-sm text-white/80" style={{ background: `linear-gradient(135deg, ${NAVY}, ${i % 2 ? "#2f6b3a" : NAVY2})` }}>
              Fotografii de la<br />întâlniri și vizite
            </div>
          ))}
          <div className="col-span-2 flex aspect-[8/3] items-center justify-center rounded-xl text-center font-semibold md:col-span-1 md:aspect-[4/3]" style={{ background: NAVY, color: GOLD }}>
            Galeria foto →
          </div>
        </div>
        <p className="mt-3 text-sm text-[#5a6a82]">Preluate automat din postările de pe Facebook.</p>
      </section>

      {/* ───────── CE PUTEM FACE ───────── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Eyebrow>Propunerea Imperial Media</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={{ ...serif, color: NAVY }}>Un site care se ține singur la zi</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { i: Landmark, t: "Activitatea din Senat, automat", d: "Inițiativele, luările de cuvânt și voturile apar singure de pe senat.ro." },
              { i: FileText, t: "Presă și Facebook, automat", d: "Fiecare articol și fiecare postare apar pe site, fără muncă în plus." },
              { i: MessageCircle, t: "„Întreabă senatorul”", d: "Asistent AI care răspunde cetățenilor 24 din 24, din informațiile de pe site." },
              { i: MapPin, t: "Harta proiectelor", d: "Ce s-a făcut și ce urmează, pe harta județului." },
              { i: Building2, t: "Sesizări și audiențe", d: "Cetățenii trimit probleme și programează audiențe; cabinetul primește tot." },
              { i: TrendingUp, t: "Raport lunar automat", d: "„Ce am făcut luna asta”, generat singur, cu PDF de descărcat." },
            ].map((x) => (
              <li key={x.t} className="rounded-2xl border p-6" style={{ borderColor: "#e6ebf3" }}>
                <x.i className="h-7 w-7" style={{ color: GOLD_D }} aria-hidden="true" />
                <p className="mt-3 font-semibold" style={{ color: NAVY }}>{x.t}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#5a6a82]">{x.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[#3d4d66]">Exemplu real, făcut de noi: <a href="https://valeriuiftime.ro" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2" style={{ color: NAVY }}>valeriuiftime.ro</a>.</p>
        </div>
      </section>

      {/* ───────── CONTACT ───────── */}
      <section id="contact" className="scroll-mt-6 py-20 text-white" style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #071a3d 100%)` }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <Eyebrow light>Contact</Eyebrow>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-tight" style={serif}>Să construim împreună pentru Botoșani</h2>
            <p className="mt-4 max-w-md text-white/80">Aveți o propunere, o întrebare sau o problemă? Scrieți aici, iar mesajul ajunge la cabinetul parlamentar.</p>
          </div>
          <form className="space-y-3" action="#contact">
            {["Nume și prenume", "Adresă de e-mail"].map((p) => (
              <input key={p} placeholder={p} className="block min-h-[50px] w-full rounded-lg border border-white/20 bg-white/[0.07] px-4 text-[16px] text-white placeholder:text-white/50" />
            ))}
            <textarea placeholder="Mesajul dumneavoastră" rows={4} className="block w-full rounded-lg border border-white/20 bg-white/[0.07] px-4 py-3 text-[16px] text-white placeholder:text-white/50" />
            <button type="button" className="inline-flex min-h-[50px] items-center gap-2 rounded-lg px-6 font-semibold" style={{ background: GOLD, color: NAVY }}>
              Trimite mesajul <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-xs text-white/50">Exemplu: din această propunere nu se trimite nimic.</p>
          </form>
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-sm text-[#5a6a82]">
        Propunere de site pentru Ovidiu Jitaru, realizată de <a href="https://imperial-media.ro" className="underline underline-offset-2">Imperial Media</a> · 0741 970 247
      </footer>
    </div>
  );
}
