"use client";

/**
 * „Toate proiectele": filtre pe categoriile reale, cardurile se rearanjează animat.
 * La hover (sau focus), captura lungă a site-ului derulează în jos, ca o vizită.
 * Imaginea lungă se încarcă abia la primul hover, ca pagina să rămână ușoară.
 */

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useReducedMotion } from "../ids/hooks";
import type { ExpoProject } from "@/lib/portfolio-view";

function Card({ p, reduced }: { p: ExpoProject; reduced: boolean }) {
  const [armed, setArmed] = useState(false); // imaginea lungă abia după primul hover
  return (
    <motion.li
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="list-none"
    >
      <Link
        href={`/proiecte/${p.slug}`}
        onMouseEnter={() => setArmed(true)}
        onFocus={() => setArmed(true)}
        className="expo-card group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c12] outline-none transition-colors hover:border-white/30 focus-visible:ring-2 focus-visible:ring-white"
      >
        <div className="expo-frame relative aspect-[16/11] overflow-hidden">
          <Image
            src={p.cover}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={60}
            loading="lazy"
            className={`object-cover object-top transition-opacity duration-500 ${armed && p.scroll && !reduced ? "group-hover:opacity-0" : ""}`}
          />
          {armed && p.scroll && !reduced && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.scroll}
              alt=""
              loading="lazy"
              decoding="async"
              className="expo-scroll-img absolute inset-x-0 top-0 w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          {/* titlul pe gradient închis: alb pe aproape negru, contrast peste 4.5:1 */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black from-45% via-black/90 to-transparent px-5 pb-5 pt-20">
            <h3 className="font-display text-lg font-semibold leading-snug text-white">{p.title}</h3>
            <p className="mt-1 text-[13px] text-white/80">{p.categories.slice(0, 3).join(" · ")}</p>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

export function ProjectsGallery({ projects, filters }: { projects: ExpoProject[]; filters: string[] }) {
  const [active, setActive] = useState("Toate");
  const reduced = useReducedMotion();
  const shown = useMemo(
    () => (active === "Toate" ? projects : projects.filter((p) => p.categories.includes(active))),
    [active, projects]
  );

  return (
    <section aria-labelledby="toate-titlu" className="container-app py-24 sm:py-32">
      <p className="font-jmono text-[11px] uppercase tracking-[0.3em] text-white/70">Arhivă</p>
      <h2 id="toate-titlu" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold text-white">
        Toate <span className="font-serifd italic text-gradient">proiectele</span>
      </h2>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrează după categorie">
        {["Toate", ...filters].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`min-h-[44px] rounded-full border px-4 text-sm transition ${
              active === f ? "border-white bg-white text-[#0b0b0f]" : "border-white/20 text-white/85 hover:border-white/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} proiecte afișate</p>

      <LayoutGroup>
        <motion.ul layout={!reduced} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <Card key={p.key} p={p} reduced={reduced} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </section>
  );
}
