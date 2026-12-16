"use client";

// Prima pagină premium (după macheta aprobată de Ionuț): coroana de sticlă, construcția
// site-ului, servicii, portofoliu pe carusel 3D, cifre, de ce noi, finalul cu arcul de lumină.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from "react";
import { packages } from "@/lib/packages";
import { FAQ } from "@/components/FAQ";
import { Estimator } from "@/components/experience/Estimator";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Gem,
  Infinity as InfinityIcon,
  Layers,
  Mail,
  Phone,
  Rocket,
  ShieldCheck,
  TrendingUp,
  User,
  Zap,
} from "lucide-react";

const ORANGE = "#FF6B1A";
const PINK = "#FF2E9A";
const VIOLET = "#8B2FF7";
const GOLD = "#E8B96A";

/* ───────────────── utilitare ───────────────── */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setR(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return r;
}


/** Scrie în --p cât a trecut elementul prin ecran (0 → 1), fără re-randări React. */
function useScrollVar(ref: RefObject<HTMLElement | null>, reduced: boolean, exit = false) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // exit: 0 cât timp secțiunea e sus, 1 când a ieșit complet din ecran
      const raw = exit ? -r.top / r.height : (innerHeight - r.top) / (innerHeight + r.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [ref, reduced, exit]);
}

/** Apare o singură dată, când intră în ecran (din stare deja vizibilă dacă JS lipsește). */
function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io: IntersectionObserver = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-[6px] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:blur-0"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const gradientBorder = (from: string, to: string): CSSProperties => ({
  background: `linear-gradient(#0b0910, #0b0910) padding-box, linear-gradient(140deg, ${from}, ${to}) border-box`,
  border: "1px solid transparent",
});

/* ───────────────── 1. Hero ───────────────── */

function Hero() {
  const reduced = useReducedMotion();
  const crown = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  useScrollVar(sec, reduced, true);
  // animația siglei pornește abia după ce s-a încărcat imaginea (cu plasă de siguranță)
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // coroana se înclină după mouse (calculator) sau după cum ții telefonul
  useEffect(() => {
    if (reduced) return;
    const el = crown.current;
    if (!el) return;
    let raf = 0;
    const set = (x: number, y: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg)`;
      });
    };
    const onMove = (e: PointerEvent) => set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
    const onTilt = (e: DeviceOrientationEvent) => set(Math.max(-1, Math.min(1, (e.gamma ?? 0) / 30)) * 0.5, Math.max(-1, Math.min(1, ((e.beta ?? 45) - 45) / 30)) * 0.5);
    addEventListener("pointermove", onMove);
    addEventListener("deviceorientation", onTilt);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("deviceorientation", onTilt);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section ref={sec} className="relative isolate overflow-hidden pb-6 pt-6 [--p:0] sm:pb-20">
      <div aria-hidden className="absolute inset-0 -z-10 animate-[drift_22s_ease-in-out_infinite_alternate] motion-reduce:animate-none">
        <Image src="/nou/valuri.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-70 mix-blend-screen" />
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#050507] to-transparent" />

      <div className="container-app flex flex-col items-center text-center">
        <div style={{ transform: "translateY(calc(var(--p) * -140px)) scale(calc(1 - var(--p) * 0.18))", opacity: "calc(1 - var(--p) * 1.3)" }}>
        <div>
        <div ref={crown} className="relative w-[min(78vw,440px)] transition-transform duration-500 ease-out will-change-transform">
          {/* sigla întreagă: apare exact când piesele s-au îmbinat, ca să nu rămână linii la tăieturi */}
          <Image
            src="/nou/sigla-3d-t.webp"
            alt="Sigla Imperial Media"
            width={1024}
            height={1024}
            priority
            sizes="(max-width: 640px) 78vw, 440px"
            className="relative h-auto w-full"
            onLoad={() => setReady(true)}
            style={reduced ? undefined : ready ? { animation: "fullIn 0.3s 1.35s ease-out both" } : { opacity: 0 }}
          />
          {!reduced && ready &&
            (
              [
                ["polygon(34% 0, 66% 0, 50% 100%)", "assembleC"],
                ["polygon(0 0, 34% 0, 50% 100%, 0 100%)", "assembleL"],
                ["polygon(66% 0, 100% 0, 100% 100%, 50% 100%)", "assembleR"],
              ] as const
            ).map(([clip, anim]) => (
              <Image
                key={anim}
                src="/nou/sigla-3d-t.webp"
                alt=""
                aria-hidden
                width={1024}
                height={1024}
                priority
                sizes="(max-width: 640px) 78vw, 440px"
                className="pointer-events-none absolute inset-0 h-auto w-full"
                style={{ clipPath: clip, animation: `${anim} 1.5s cubic-bezier(0.16,1,0.3,1) both, pieceOut 0.3s 1.35s ease-out forwards` }}
              />
            ))}
          {/* fulgerul de lumină când piesele se îmbină */}
          {ready && <span aria-hidden className="pointer-events-none absolute inset-[18%] animate-[lockFlash_1.9s_ease-out_both] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.55),rgba(255,46,154,0.25)_45%,transparent)] mix-blend-screen motion-reduce:hidden" />}
        </div>
        </div>
        </div>

        <h1 className="-mt-6 font-serifd text-[clamp(2.6rem,7.4vw,5.6rem)] leading-[0.98] tracking-[-0.01em] text-white [text-wrap:balance] sm:-mt-10">
          Tu ai ideea.
          <br />
          <span className="bg-gradient-to-r from-[#FF6B1A] via-[#FF2E9A] to-[#8B2FF7] bg-clip-text italic text-transparent">Noi o aducem la viață.</span>
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/75 sm:text-[18px]">
          Site-uri și magazine online scrise de la zero, cu AI integrat.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/brief"
            className="group inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#FF6B1A,#FF2E9A_55%,#8B2FF7)] px-7 font-semibold text-white shadow-[0_12px_40px_-8px_rgba(255,46,154,0.55)] transition hover:shadow-[0_16px_50px_-6px_rgba(255,46,154,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2E9A]"
          >
            Primește estimare gratuită <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#portofoliu"
            className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/25 px-7 font-medium text-white/90 transition hover:border-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Vezi proiectele <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 text-[13px] text-white/70 sm:flex sm:gap-10">
          {[
            [Zap, "Design unic"],
            [Layers, "Performanță maximă"],
            [Cpu, "AI integrat"],
            [ShieldCheck, "Lansare rapidă"],
          ].map(([Icon, t]) => {
            const I = Icon as typeof Zap;
            return (
              <li key={t as string} className="flex items-center gap-2">
                <I className="h-4 w-4 text-[#FF8A3D]" strokeWidth={1.6} /> {t as string}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────── 2. Cum se construiește ───────────────── */

const STEPS = [
  ["Discutăm ideea ta", "Înțelegem obiectivele și nevoile afacerii tale."],
  ["Conturăm structura", "Planificăm designul și drumul vizitatorului prin site."],
  ["Construim și integrăm", "Scriem site-ul de la zero, cu funcțiile de care ai nevoie."],
  ["Testăm și optimizăm", "Verificăm viteza, securitatea și afișarea pe telefon."],
  ["Lansăm și te susținem", "Site-ul tău merge live, iar noi rămânem alături de tine."],
];

function Process() {
  const reduced = useReducedMotion();
  const sec = useRef<HTMLElement>(null);
  useScrollVar(sec, reduced);
  return (
    <section ref={sec} className="relative py-14 [--p:0.5] sm:py-20">
      <div className="container-app grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <Reveal>
            <h2 className="font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white [text-wrap:balance]">Uite cum se construiește site-ul tău.</h2>
          </Reveal>
          <ol className="relative mt-10 space-y-6 pl-8">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-[#FF6B1A] via-[#FF2E9A] to-[#8B2FF7]" />
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}>
                <li className="relative">
                  <span aria-hidden className="absolute -left-8 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[#050507] bg-[#FF2E9A] shadow-[0_0_14px_rgba(255,46,154,0.8)]" />
                  <p className="flex items-baseline gap-3">
                    <span className="font-serifd text-2xl tabular-nums" style={{ color: [ORANGE, "#FF4D6D", PINK, "#C13CF2", VIOLET][i] }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[17px] font-semibold text-white">{t}</span>
                  </p>
                  <p className="ml-[2.6rem] mt-1 max-w-[46ch] text-[15px] leading-relaxed text-white/65">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal delay={150} className="order-first lg:order-none">
          <div className="[perspective:1400px]">
          <div style={{ transform: "rotateX(calc((0.5 - min(var(--p), 0.5)) * 50deg)) scale(calc(0.82 + min(var(--p), 0.5) * 0.36))" }} className="origin-bottom">
          <div className="relative animate-[float_9s_ease-in-out_infinite] motion-reduce:animate-none">
            <Image
              src="/nou/laptop.webp"
              alt="Un site care se construiește: meniu, poze, asistent AI și text se așază pe ecranul unui laptop"
              width={1536}
              height={1024}
              sizes="(max-width: 1024px) 92vw, 640px"
              className="h-auto w-full mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,#000_62%,transparent_88%)]"
            />
          </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────── 3. Servicii ───────────────── */

const SERVICES = [
  {
    img: "/nou/icon/laptop.webp",
    title: "Site-uri noi",
    text: "Site-uri moderne, scrise de la zero pentru firma ta.",
    points: ["Design unic, nu șablon", "Rapid pe telefon, gata pentru Google", "Găzduire inclusă în administrare"],
    price: "de la 1.500 lei",
    href: "/creare-site-web",
    c: [ORANGE, PINK],
    big: true,
  },
  {
    img: "/nou/icon/cart.webp",
    title: "Magazine online",
    text: "Magazine care vând și cresc afacerea ta.",
    points: ["Coș, comenzi, plată ramburs", "Card și AWB automat, la cerere"],
    price: "de la 4.000 lei",
    href: "/creare-magazin-online",
    c: [PINK, PINK],
    big: false,
  },
  {
    img: "/nou/icon/layers.webp",
    title: "Redesign și mutare pe platformă rapidă",
    text: "Site-ul vechi, refăcut și mutat pe tehnologia noastră.",
    points: ["Mutăm tot conținutul", "Păstrăm pozițiile din Google"],
    price: "de la 1.500 lei",
    href: "/servicii",
    c: [PINK, VIOLET],
    big: false,
  },
  {
    img: "/nou/icon/ai.webp",
    title: "AI și automatizări",
    text: "Asistent AI care răspunde clienților, programări și comenzi automate.",
    points: ["Răspunde 24/7, și noaptea", "Optimizare ca să fii recomandat de ChatGPT"],
    price: "prețul în ofertă",
    href: "/servicii",
    c: [VIOLET, VIOLET],
    big: true,
  },
] as const;

function Services() {
  return (
    <section className="py-14 sm:py-16">
      <div className="container-app">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white [text-wrap:balance]">
              Tot ce ai nevoie pentru prezența ta online.
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-white/65">De la idee și design până la lansare și promovare, ca afacerea ta să crească online.</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className={`h-full ${s.big ? "lg:col-span-2" : ""}`}>
              <Link
                href={s.href}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - r.left, y = e.clientY - r.top;
                  e.currentTarget.style.setProperty("--mx", `${x}px`);
                  e.currentTarget.style.setProperty("--my", `${y}px`);
                  if (e.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches)
                    e.currentTarget.style.transform = `perspective(1000px) rotateX(${((0.5 - y / r.height) * 7).toFixed(2)}deg) rotateY(${((x / r.width - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
                }}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
                className="group relative flex h-full overflow-hidden rounded-[26px] sm:min-h-[280px] p-px transition-transform duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2E9A]"
                style={{ background: `linear-gradient(140deg, ${s.c[0]}cc, rgba(255,255,255,0.08) 45%, ${s.c[1]}cc)` }}
              >
                <span className="relative flex w-full flex-col overflow-hidden rounded-[25px] bg-[linear-gradient(160deg,#1a1422,#0c0a11_55%,#08070c)] p-7 sm:p-8">
                  <span aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-60" style={{ background: `radial-gradient(closest-side, ${s.c[1]}55, transparent)` }} />
                  {/* luciul sticlei: o margine de lumină sus și lumina care urmărește mouse-ul */}
                  <span aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                  <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(320px circle at var(--mx) var(--my), ${s.c[0]}38, transparent 70%)` }} />

                  <span
                    aria-hidden
                    className={`pointer-events-none relative mb-3 block w-[120px] transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-4deg] group-hover:scale-[1.04] sm:absolute sm:mb-0 ${
                      s.big ? "sm:right-6 sm:top-1/2 sm:w-[min(38%,260px)] sm:-translate-y-1/2" : "sm:right-6 sm:top-6 sm:w-[34%] sm:max-w-[150px]"
                    }`}
                  >
                    <Image
                      src={s.img}
                      alt=""
                      width={640}
                      height={640}
                      sizes={s.big ? "(max-width: 1024px) 40vw, 260px" : "(max-width: 1024px) 34vw, 150px"}
                      className="h-auto w-full animate-[float_7s_ease-in-out_infinite] drop-shadow-[0_20px_40px_rgba(255,46,154,0.35)] motion-reduce:animate-none"
                      style={{ animationDelay: `${i * -1.4}s` }}
                    />
                  </span>

                  <span className={`relative flex h-full flex-col ${s.big ? "sm:max-w-[56%]" : "sm:pt-36"}`}>
                    <span className="w-fit rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12.5px] font-medium text-white/90 backdrop-blur">
                      {s.price}
                    </span>
                    <span className={`mt-2 font-semibold leading-snug text-white ${s.big ? "text-[clamp(1.4rem,2.4vw,1.9rem)]" : "text-[19px]"}`}>{s.title}</span>
                    <span className="mt-2 text-[14px] leading-relaxed text-white/65">{s.text}</span>
                    <span className="mt-4 space-y-1.5">
                      {s.points.map((pt) => (
                        <span key={pt} className="flex items-center gap-2 text-[13.5px] text-white/80">
                          <span aria-hidden className="h-1 w-1 rounded-full" style={{ background: s.c[1], boxShadow: `0 0 8px ${s.c[1]}` }} />
                          {pt}
                        </span>
                      ))}
                    </span>
                    {s.big ? (
                      <span className="mt-5 flex flex-wrap gap-2">
                        {(s.title === "Site-uri noi" ? ["Next.js", "SEO", "Google Analytics", "WhatsApp", "Email pe domeniu"] : ["ChatGPT", "Gemini", "Programări", "Comenzi", "24/7"]).map((t) => (
                          <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[12px] text-white/70">
                            {t}
                          </span>
                        ))}
                      </span>
                    ) : null}
                    <span className="mt-auto flex items-center gap-2 pt-6 text-[14px] font-medium text-white/85 transition group-hover:text-white">
                      Află mai mult <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────── 4. Portofoliu: carusel 3D ───────────────── */

const PROJECTS: { title: string; img: string; href: string; video?: string }[] = [
  { title: "Clinica Sf. Gheorghe", img: "/proiecte/clinica-sf-gheorghe/cover.jpg", href: "/proiecte/site-clinica-sfantul-gheorghe-botosani" },
  { title: "Asociația Teona Ariana", video: "/nou/video/teona.mp4", img: "/proiecte/teona-ariana/cover.jpg", href: "/proiecte/site-asociatia-teona-ariana-suceava" },
  { title: "Parohia Sf. Teodora", video: "/nou/video/parohia.mp4", img: "/proiecte/parohia-sf-teodora/cover.jpg", href: "/proiecte" },
  { title: "valeriuiftime.ro", video: "/nou/video/valeriu.mp4", img: "/proiecte/valeriu-iftime/cover.jpg", href: "/proiecte/site-prezentare-valeriuiftime-ro" },
  { title: "Botoșani Expres", img: "/proiecte/botosani-expres/cover.jpg", href: "/proiecte" },
  { title: "Nexit Marketplace", img: "/proiecte/nexit-marketplace/cover.jpg", href: "/proiecte" },
  { title: "Invofyx", img: "/proiecte/invofyx-facturare/cover.jpg", href: "/proiecte" },
  { title: "Cardova", img: "/proiecte/cardova-carti-vizita/cover.jpg", href: "/proiecte" },
];

function Portfolio() {
  const [i, setI] = useState(0);
  const n = PROJECTS.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const drag = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting));
    if (box.current) io.observe(box.current);
    const t = setInterval(() => visible && !document.hidden && setI((v) => (v + 1) % n), 3800);
    return () => { clearInterval(t); io.disconnect(); };
  }, [paused, n]);

  return (
    <section id="portofoliu" className="relative scroll-mt-28 overflow-hidden py-14 sm:py-20">
      <div className="container-app">
        <Reveal>
          <h2 className="text-center font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white">Proiecte reale. Rezultate reale.</h2>
        </Reveal>
      </div>

      <div
        ref={box}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        role="region"
        aria-roledescription="carusel"
        aria-label="Proiecte Imperial Media"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerUp={(e) => {
          if (drag.current === null) return;
          const dx = e.clientX - drag.current;
          drag.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        className="relative mx-auto mt-12 h-[clamp(230px,52vw,500px)] max-w-[1600px] touch-pan-y select-none [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] [perspective:1800px] focus-visible:outline-none"
      >
        {PROJECTS.map((p, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const a = Math.abs(off);
          const hidden = a > 1;
          return (
            <Link
              key={p.title}
              href={p.href}
              tabIndex={off === 0 ? 0 : -1}
              aria-hidden={off !== 0}
              onClick={(e) => {
                if (off !== 0) {
                  e.preventDefault();
                  go(off);
                }
              }}
              className="absolute left-1/2 top-1/2 w-[min(86vw,760px)] overflow-hidden rounded-[16px] bg-[#0d0b12] transition-[transform,opacity,filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate(-50%,-50%) translateX(${off * 72}%) translateZ(${-a * 260}px) rotateY(${off * -20}deg) scale(${a ? 0.8 : 1})`,
                opacity: hidden ? 0 : a === 0 ? 1 : 0.35,
                filter: a === 0 ? "none" : "brightness(0.5) blur(1px)",
                zIndex: 10 - a,
                pointerEvents: hidden ? "none" : "auto",
                boxShadow: a === 0 ? `0 0 0 1px ${GOLD}aa, 0 40px 100px -30px rgba(255,107,26,0.6)` : "none",
              }}
            >
              {/* bara de browser */}
              <span aria-hidden className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#17141f] px-3">
                <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
                <i className="h-2 w-2 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate text-[11px] text-white/45">{p.title}</span>
              </span>
              {p.video && off === 0 ? (
                <video
                  key={p.video}
                  src={p.video}
                  poster={p.img}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label={`Site realizat: ${p.title}`}
                  className="aspect-[16/9] h-auto w-full object-cover object-top motion-reduce:hidden"
                />
              ) : null}
              <Image
                src={p.img}
                alt={`Site realizat: ${p.title}`}
                width={1200}
                height={750}
                sizes="(max-width: 640px) 86vw, 760px"
                className={`aspect-[16/9] h-auto w-full object-cover object-top ${p.video && off === 0 ? "hidden motion-reduce:block" : ""}`}
                draggable={false}
              />
            </Link>
          );
        })}
        {/* lumina caldă de sub carusel */}
        <span aria-hidden className="pointer-events-none absolute inset-x-[8%] bottom-[-6%] h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,138,61,0.45),transparent)] blur-md" />
      </div>

      <div className="mt-10 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Proiectul anterior" className="grid h-11 w-11 place-items-center rounded-full border border-[#E8B96A]/50 text-[#E8B96A] transition hover:bg-[#E8B96A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8B96A]">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <p className="min-w-[14ch] text-center text-[15px] text-white/85" aria-live="polite">
          {PROJECTS[i]!.title}
        </p>
        <button type="button" onClick={() => go(1)} aria-label="Proiectul următor" className="grid h-11 w-11 place-items-center rounded-full border border-[#E8B96A]/50 text-[#E8B96A] transition hover:bg-[#E8B96A]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8B96A]">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-4 text-center">
        <Link href="/proiecte" className="text-[14px] text-white/70 underline decoration-white/30 underline-offset-4 transition hover:text-white">
          Toate proiectele
        </Link>
      </p>
    </section>
  );
}


/* ───────────────── Pachete: panou de sticlă cu file ───────────────── */

function Packages() {
  const list = packages.filter((p) => p.key !== "personalizat");
  const [k, setK] = useState(list[0]!.key);
  const cur = list.find((p) => p.key === k) ?? list[0]!;
  const tabs = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const panel = useRef<HTMLDivElement>(null);
  const priceNum = Number(cur.price.replace(/[^\d]/g, "")) || 0;
  const [shown, setShown] = useState(priceNum);

  // fila activă: pastila alunecă sub ea
  useEffect(() => {
    const el = tabs.current?.querySelector<HTMLButtonElement>(`[data-k="${k}"]`);
    const bar = tabs.current;
    if (!el || !bar) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
    // derulează doar bara de file (pe telefon), niciodată pagina
    bar.scrollTo({ left: el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [k]);

  // prețul crește animat la schimbarea filei
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(priceNum);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const q = Math.min(1, (t - t0) / 900);
      setShown(Math.round(priceNum * (1 - Math.pow(1 - q, 4))));
      if (q < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [priceNum]);

  const lei = (n: number) => n.toLocaleString("ro-RO");

  return (
    <section className="relative py-14 sm:py-20">
      <div className="container-app">
        <Reveal>
          <h2 className="text-center font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white">Alege pachetul potrivit.</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-relaxed text-white/65">Prețuri estimative. Prețul exact îl primești în ofertă, după ce ne spui ce vrei.</p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <div ref={tabs} role="tablist" aria-label="Pachete" className="relative flex gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1.5 [scrollbar-width:none] sm:justify-center">
            <span
              aria-hidden
              className="absolute top-1.5 h-[calc(100%-12px)] rounded-full bg-[linear-gradient(90deg,#FF6B1A,#FF2E9A_55%,#8B2FF7)] shadow-[0_8px_30px_-8px_rgba(255,46,154,0.8)] transition-[left,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ left: pill.left, width: pill.width }}
            />
            {list.map((p) => (
              <button
                key={p.key}
                data-k={p.key}
                role="tab"
                aria-selected={p.key === k}
                onClick={() => setK(p.key)}
                className={`relative z-10 min-h-[44px] shrink-0 rounded-full px-5 text-[14px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E9A] ${p.key === k ? "text-white" : "text-white/65 hover:text-white"}`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* placa: chenar de lumină care se rotește, luciu holografic, înclinare după mouse */}
        <div className="mx-auto mt-10 max-w-5xl [perspective:1600px]">
          <div
            ref={panel}
            onPointerMove={(e) => {
              const el = panel.current;
              if (!el || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              const r = el.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
              el.style.setProperty("--hx", `${(x * 100).toFixed(1)}%`);
              el.style.setProperty("--hy", `${(y * 100).toFixed(1)}%`);
              el.style.transform = `rotateX(${((0.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - 0.5) * 8).toFixed(2)}deg)`;
            }}
            onPointerLeave={() => panel.current && (panel.current.style.transform = "")}
            className="group relative rounded-[30px] p-px transition-transform duration-500 ease-out [--hx:70%] [--hy:20%]"
          >
            <span aria-hidden className="absolute inset-0 overflow-hidden rounded-[30px]">
              <span className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_9s_linear_infinite] bg-[conic-gradient(from_0deg,#FF6B1A,#FF2E9A,#8B2FF7,transparent_55%,#FF6B1A)] motion-reduce:animate-none" />
            </span>
            <div
              key={cur.key}
              role="tabpanel"
              className="relative overflow-hidden rounded-[29px] bg-[#0b0910] p-7 shadow-[0_50px_140px_-40px_rgba(139,47,247,0.6)] sm:p-12"
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(500px circle at var(--hx) var(--hy), rgba(255,46,154,0.18), rgba(139,47,247,0.08) 40%, transparent 65%)" }} />
              <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 mix-blend-color-dodge transition-opacity duration-500 group-hover:opacity-40" style={{ background: "linear-gradient(115deg, transparent 30%, rgba(255,107,26,0.35) 42%, rgba(255,46,154,0.35) 50%, rgba(139,47,247,0.35) 58%, transparent 70%)", backgroundSize: "200% 200%", backgroundPosition: "var(--hx) var(--hy)" }} />
              <Image src="/nou/sigla-3d-t.webp" alt="" width={1024} height={1024} sizes="420px" aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 w-[420px] opacity-[0.07] mix-blend-screen" />

              <div className="relative grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
                <div className="animate-[panelIn_0.7s_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none">
                  <p className="text-[15px] font-semibold text-white/85">{cur.name}</p>
                  {cur.highlight ? <p className="mt-1 text-[14px] text-[#FF8A3D]">{cur.highlight}</p> : null}
                  <p className="mt-6 font-serifd text-[clamp(3.6rem,8.5vw,6rem)] leading-none tabular-nums text-white [text-shadow:0_0_40px_rgba(255,46,154,0.35)]">
                    {priceNum ? `${lei(shown)} lei` : cur.price}
                    {cur.priceUnit ? <span className="ml-1 font-sans text-[18px] text-white/60 [text-shadow:none]">{cur.priceUnit}</span> : null}
                  </p>
                  <p className="mt-2 text-[14px] text-white/55">{cur.priceNote}</p>
                  <Link
                    href={`/brief?pachet=${cur.key}`}
                    className="group/b mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#FF6B1A,#FF2E9A_55%,#8B2FF7)] px-7 font-semibold text-white shadow-[0_12px_40px_-8px_rgba(255,46,154,0.55)] transition hover:shadow-[0_16px_50px_-6px_rgba(255,46,154,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2E9A]"
                  >
                    Primește estimare <ArrowUpRight className="h-4 w-4 transition group-hover/b:-translate-y-0.5 group-hover/b:translate-x-0.5" />
                  </Link>
                </div>
                <ul className="grid content-start gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {cur.features.map((f, j) => (
                    <li
                      key={f}
                      className="flex animate-[panelIn_0.6s_cubic-bezier(0.16,1,0.3,1)_both] gap-3 text-[15px] leading-snug text-white/80 motion-reduce:animate-none"
                      style={{ animationDelay: `${120 + j * 55}ms` }}
                    >
                      <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF2E9A] shadow-[0_0_10px_rgba(255,46,154,0.9)]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────── 5. Cifre ───────────────── */

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - k, 4))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      setV(0);
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => (io.disconnect(), cancelAnimationFrame(raf));
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  );
}

function Stats() {
  const items = [
    { n: 384, s: "+", l: "proiecte finalizate" },
    { n: 200, s: "+", l: "clienți" },
    { n: 50, s: "", l: "de ziare în rețea" },
  ];
  return (
    <section className="py-10">
      <div className="container-app grid grid-cols-3 divide-x divide-white/15 text-center">
        {items.map((it) => (
          <div key={it.l} className="px-2">
            <p className="font-serifd text-[clamp(2.4rem,6vw,4.4rem)] leading-none" style={{ color: GOLD }}>
              <Count to={it.n} suffix={it.s} />
            </p>
            <p className="mt-2 text-[13px] text-white/70 sm:text-[15px]">{it.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────── 6. De ce noi ───────────────── */

function WhyUs() {
  const items = [
    { i: Gem, t: "Design premium, 100% personalizat", d: "Un site care te diferențiază cu adevărat, scris de la zero." },
    { i: Rocket, t: "Tehnologie modernă și AI integrat", d: "Aceeași tehnologie ca marile platforme, plus automatizări care îți economisesc timp." },
    { i: TrendingUp, t: "Performanță și rezultate", d: "Viteză, securitate și site pregătit să fie găsit pe Google." },
    { i: InfinityIcon, t: "Suport pe termen lung", d: "Găzduire la noi și administrare lunară. Rămânem alături de tine după lansare." },
  ];
  return (
    <section className="py-14 sm:py-20">
      <div className="container-app grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal>
          <h2 className="font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.04] text-white [text-wrap:balance]">
            Mai mult decât un site. Un partener pentru creșterea ta.
          </h2>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((it, k) => (
            <Reveal key={it.t} delay={k * 80} className="h-full">
              <li
                className="group relative h-full overflow-hidden rounded-[22px] p-px transition duration-500 hover:-translate-y-1"
                style={{ background: `linear-gradient(140deg, ${[ORANGE, PINK, "#C13CF2", VIOLET][k]}aa, rgba(255,255,255,0.06) 50%, transparent)` }}
              >
                <div className="relative h-full rounded-[21px] bg-[linear-gradient(160deg,#1a1422,#0c0a11_60%)] p-6">
                  <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-50 transition duration-500 group-hover:opacity-90" style={{ background: `radial-gradient(closest-side, ${[ORANGE, PINK, "#C13CF2", VIOLET][k]}66, transparent)` }} />
                  <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.05]" style={{ boxShadow: `0 0 24px -4px ${[ORANGE, PINK, "#C13CF2", VIOLET][k]}99` }}>
                    <it.i className="h-5 w-5" strokeWidth={1.6} style={{ color: [ORANGE, PINK, "#C13CF2", VIOLET][k] }} />
                  </span>
                  <p className="relative mt-5 text-[16px] font-semibold leading-snug text-white">{it.t}</p>
                  <p className="relative mt-2 text-[14px] leading-relaxed text-white/65">{it.d}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────── 7. Finalul cu formular ───────────────── */

function FinalCTA() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setErr("");
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(f.get("name") ?? ""),
          email: String(f.get("email") ?? ""),
          phone: String(f.get("phone") ?? ""),
          selectedPackage: "personalizat",
          message: "Cerere din prima pagină: „Hai să-ți construim site-ul”.",
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Nu am putut trimite. Încearcă din nou.");
      setState("ok");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Nu am putut trimite. Încearcă din nou.");
      setState("error");
    }
  }

  const field = "min-h-[52px] w-full rounded-full border border-white/20 bg-black/40 pl-11 pr-4 text-[16px] text-white placeholder:text-white/50 outline-none transition focus:border-[#FF2E9A] focus:ring-2 focus:ring-[#FF2E9A]/30";

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-40 sm:pt-56">
      <Image src="/nou/arc.webp" alt="" fill sizes="100vw" className="-z-10 animate-[glow_6s_ease-in-out_infinite] object-cover object-top opacity-90 motion-reduce:animate-none" />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#050507] to-transparent" />
      <div className="container-app max-w-3xl text-center">
        <Reveal>
          <h2 className="font-serifd text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.02] text-white">Hai să-ți construim site-ul.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-[17px]">
            Spune-ne pe scurt cine ești și te sunăm cu o estimare personalizată, rapid și fără obligații.
          </p>
        </Reveal>
        {state === "ok" ? (
          <p role="status" className="mx-auto mt-10 max-w-md rounded-2xl border border-white/15 bg-black/50 px-6 py-5 text-[16px] text-white">
            Mulțumim! Am primit cererea și te contactăm în cel mai scurt timp.
          </p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
            <label className="relative">
              <span className="sr-only">Numele tău</span>
              <User aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
              <input name="name" required minLength={2} autoComplete="name" placeholder="Numele tău" className={field} />
            </label>
            <label className="relative">
              <span className="sr-only">Telefon</span>
              <Phone aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
              <input name="phone" type="tel" autoComplete="tel" placeholder="Numărul de telefon" className={field} />
            </label>
            <label className="relative">
              <span className="sr-only">Email</span>
              <Mail aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
              <input name="email" type="email" required autoComplete="email" placeholder="Emailul tău" className={field} />
            </label>
            <button
              type="submit"
              disabled={state === "sending"}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#FF6B1A,#FF2E9A_55%,#8B2FF7)] px-7 font-semibold text-white shadow-[0_12px_40px_-8px_rgba(255,46,154,0.55)] transition hover:shadow-[0_16px_50px_-6px_rgba(255,46,154,0.75)] disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF2E9A]"
            >
              {state === "sending" ? "Se trimite…" : "Trimite"} <ArrowUpRight className="h-4 w-4" />
            </button>
            {state === "error" && (
              <p role="alert" className="text-[14px] text-[#ffb4c8] sm:col-span-2">
                {err}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

export function PremiumHome() {
  return (
    <div className="overflow-x-clip bg-[#050507] text-white selection:bg-[#FF2E9A]/40 selection:text-white">
      <Hero />
      <Process />
      <Services />
      <Portfolio />
      <Stats />
      <Packages />
      <section className="py-14">
        <div className="container-app">
          <Reveal>
            <h2 className="text-center font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white">Cât ar costa site-ul tău?</h2>
          </Reveal>
          <div className="mt-10">
            <Estimator compact variant="home" />
          </div>
        </div>
      </section>
      <WhyUs />
      {/* întrebările frecvente: titlu în stilul paginii, restul din componenta existentă */}
      <div className="[&_.chip]:hidden [&_.section-title]:hidden [&_section]:bg-transparent [&_section]:!pt-0 [&_section]:!pb-14">
        <Reveal>
          <h2 className="pt-14 text-center font-serifd text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.02] text-white">Întrebări frecvente.</h2>
        </Reveal>
        <FAQ />
      </div>
      <FinalCTA />
    </div>
  );
}

