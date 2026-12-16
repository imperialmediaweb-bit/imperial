"use client";

/**
 * Hero-ul „expoziției": un perete din capturi reale care curge în 3 rânduri, în sensuri opuse.
 * La scroll, peretele se înclină ușor în 3D și se strânge spre secțiunea următoare.
 * Mobil: fără 3D, marquee mai lent. Reduced motion: totul static.
 */

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "../ids/hooks";
import { useMinWidth } from "./useMinWidth";

type Tile = { key: string; cover: string; title: string };

function Row({ tiles, dir, eager }: { tiles: Tile[]; dir: 1 | -1; eager: boolean }) {
  // de două ori aceeași listă, ca bucla să fie continuă
  const loop = [...tiles, ...tiles];
  return (
    <div className="expo-row flex w-max gap-4 sm:gap-6" data-dir={dir === 1 ? "left" : "right"}>
      {loop.map((t, i) => (
        <div
          key={`${t.key}-${i}`}
          className="relative aspect-[16/10] w-[40vw] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#0d0c12] sm:w-[34vw] lg:w-[24vw]"
          aria-hidden={i >= tiles.length}
        >
          <Image
            src={t.cover}
            alt={i < tiles.length ? `Captură din proiectul ${t.title}` : ""}
            fill
            sizes="(max-width: 640px) 40vw, (max-width: 1024px) 34vw, 24vw"
            quality={55}
            loading={eager && i < 4 ? "eager" : "lazy"}
            fetchPriority="low"
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

export function ExpoHero({
  rows,
  stats,
}: {
  rows: [Tile[], Tile[], Tile[]];
  stats: { proiecte: number; live: number; categorii: number };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const tilt = useMinWidth(768) && !reduced; // pe mobil fără 3D
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={ref}
      className={`expo-hero relative flex min-h-[100svh] items-center justify-center overflow-hidden ${reduced ? "expo-static" : ""}`}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        className="absolute inset-0 flex flex-col justify-center gap-4 sm:gap-6"
        style={tilt ? { rotateX, scale, opacity, y, transformOrigin: "50% 100%" } : undefined}
        aria-hidden="true"
      >
        <Row tiles={rows[0]} dir={1} eager />
        <Row tiles={rows[1]} dir={-1} eager={false} />
        <Row tiles={rows[2]} dir={1} eager={false} />
      </motion.div>

      {/* voal închis peste perete, ca titlul să se citească */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,7,0.82)_0%,rgba(5,5,7,0.7)_45%,rgba(5,5,7,0.92)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050507] to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <p className="font-jmono text-[11px] uppercase tracking-[0.32em] text-white/70">Portofoliu Imperial Media</p>
        <h1 className="mt-6 font-display text-[clamp(2.4rem,7vw,5.6rem)] font-semibold leading-[1.02] tracking-tight text-white">
          Proiecte livrate pentru{" "}
          <span className="font-serifd italic text-gradient">clienți reali</span>
        </h1>
        <dl className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
          {[
            { n: stats.proiecte, l: "proiecte în portofoliu" },
            { n: stats.live, l: "site-uri live" },
            { n: stats.categorii, l: "domenii de lucru" },
          ].map((s) => (
            <div key={s.l}>
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-display text-3xl font-bold text-white sm:text-4xl">{s.n}</dd>
              <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/70">{s.l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
