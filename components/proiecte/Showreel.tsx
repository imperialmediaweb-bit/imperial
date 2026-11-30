"use client";

/**
 * Showreel — o „bandă video" care rulează singură: capturile reale ale
 * proiectelor defilează continuu pe două rânduri (în sensuri opuse), cu rame de
 * browser și glow în culorile brandului. Nu are nevoie de scroll (spre
 * deosebire de FeaturedShowcase) — e o prezentare cinematică a muncii livrate.
 * Pur CSS (doar transform), se oprește la hover și la prefers-reduced-motion.
 */

import Link from "next/link";
import { importedProjects } from "@/lib/projects-data";
import { sortProjectsNewestFirst } from "@/lib/project-overrides";

const GLOWS = ["#FF6B1A", "#FF2E9A", "#8B2FF7", "#B06CFF", "#FF2E9A", "#FF6B1A"];

// Proiectele cu captură reală de copertă, cele mai noi întâi.
const reel = sortProjectsNewestFirst(importedProjects)
  .filter((p) => p.wpImages?.length)
  .slice(0, 18);

const rowA = reel.filter((_, i) => i % 2 === 0);
const rowB = reel.filter((_, i) => i % 2 === 1);

function Card({ p, i }: { p: (typeof reel)[number]; i: number }) {
  const glow = GLOWS[i % GLOWS.length];
  return (
    <Link
      href={`/proiecte/${p.slug}`}
      className="group relative block w-[280px] shrink-0 sm:w-[340px]"
      aria-label={p.title}
    >
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
        style={{ background: `radial-gradient(circle, ${glow}66, transparent 70%)` }}
      />
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0c12] shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
          <span className="ml-2 truncate font-jmono text-[9.5px] text-white/45">
            {p.externalUrl ? p.externalUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "imperial-media.ro"}
          </span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/proiecte/${p.key}/cover.jpg`}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <p className="absolute inset-x-3 bottom-2.5 line-clamp-2 font-display text-[13px] font-semibold leading-snug text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
            {p.title}
          </p>
        </div>
      </div>
    </Link>
  );
}

function Row({ items, reverse, dur }: { items: typeof reel; reverse?: boolean; dur: number }) {
  // Dublăm lista ca bucla să fie fără cusătură (0 → -50%).
  const loop = [...items, ...items];
  return (
    <div className="reel-mask relative overflow-hidden">
      <div
        className="reel-track flex w-max gap-5"
        style={{ animationDuration: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {loop.map((p, i) => (
          <Card key={`${p.key}-${i}`} p={p} i={i} />
        ))}
      </div>
    </div>
  );
}

export function Showreel() {
  if (reel.length < 4) return null;
  return (
    <section className="relative overflow-hidden border-y border-white/[0.06] py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(139,47,247,0.12),transparent_70%)]" />
      <div className="container-app mb-10">
        <div className="flex items-center gap-4">
          <span className="font-jmono text-[11px] tracking-[0.2em] text-brand-magenta">02</span>
          <span className="h-px w-14 bg-gradient-to-r from-brand-orange to-brand-magenta" />
          <span className="font-jmono text-[10px] uppercase tracking-[0.3em] text-white/60">Showreel</span>
        </div>
        <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.7rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-tight">
          Munca noastră, <span className="font-serifd italic text-gradient">în mișcare.</span>
        </h2>
        <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-white/70">
          Zeci de site-uri, magazine și platforme livrate pentru clienți reali — rulează singure mai jos.
          Dă click pe oricare pentru detalii.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <Row items={rowA} dur={60} />
        <Row items={rowB} dur={75} reverse />
      </div>

      {/* marginile se estompează în fundal */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050507] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050507] to-transparent" />

      <style jsx>{`
        .reel-track {
          animation-name: reel-marquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .reel-mask:hover .reel-track {
          animation-play-state: paused;
        }
        @keyframes reel-marquee {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .reel-track {
            animation: none;
            flex-wrap: wrap;
          }
        }
      `}</style>
    </section>
  );
}
