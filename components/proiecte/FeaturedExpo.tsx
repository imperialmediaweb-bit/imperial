"use client";

/**
 * „Proiecte recomandate": fiecare proiect pe tot ecranul. Pe desktop, secțiunea e fixată
 * și proiectul următor se deschide peste cel curent printr-o mască (clip-path), legată de scroll.
 * Pe mobil și cu reduced motion: listă verticală simplă, fără fixare și fără mască.
 */

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { gsap, registerGsap, useGSAP } from "../ids/lib/gsap";
import { useReducedMotion } from "../ids/hooks";
import type { ExpoProject } from "@/lib/portfolio-view";

registerGsap();

const pad = (n: number) => String(n).padStart(2, "0");

export function FeaturedExpo({ projects }: { projects: ExpoProject[] }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const pinned = !reduced;
  const total = projects.length;

  useGSAP(
    () => {
      if (!pinned) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const slides = gsap.utils.toArray<HTMLElement>(".fx-slide");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        slides.forEach((s, i) => {
          if (i === 0) return;
          const at = (i - 1) * 1.5; // 1 = masca, 0.5 = pauză cu proiectul întreg pe ecran
          tl.fromTo(s, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, at);
          tl.fromTo(s.querySelectorAll(".fx-in"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.35, ease: "power2.out" }, at + 0.35);
          tl.fromTo(s.querySelector(".fx-img"), { scale: 1.12 }, { scale: 1, duration: 1 }, at);
        });
        tl.to({}, { duration: 0.6 }); // o mică pauză pe ultimul proiect
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [pinned], revertOnUpdate: true }
  );

  return (
    <section aria-labelledby="recomandate-titlu" className="relative">
      <div className="container-app pb-10 pt-8">
        <p className="font-jmono text-[11px] uppercase tracking-[0.3em] text-white/70">Selecție</p>
        <h2 id="recomandate-titlu" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold text-white">
          Proiecte <span className="font-serifd italic text-gradient">recomandate</span>
        </h2>
      </div>

      <div ref={root} style={pinned ? { ["--fx-h" as string]: `${total * 100}vh` } : undefined} className={pinned ? "lg:h-[var(--fx-h)]" : ""}>
        <div className={pinned ? "lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden" : ""}>
          {projects.map((p, i) => (
            <article
              key={p.key}
              className={`fx-slide relative bg-[#08070b] ${pinned ? "lg:absolute lg:inset-0" : ""} ${pinned && i > 0 ? "lg:[clip-path:inset(100%_0%_0%_0%)]" : ""} border-t border-white/[0.06] lg:border-0`}
              style={{ zIndex: i + 1 }}
            >
              <div className="container-app grid h-full items-center gap-8 py-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] lg:gap-14 lg:py-0">
                {/* stânga: textul, în ordine */}
                <div className="min-w-0 max-w-xl">
                  <p className="fx-in font-jmono text-sm tracking-[0.2em] text-white/70">
                    <span className="text-white">{pad(i + 1)}</span> / {pad(total)}
                  </p>
                  <h3 className="fx-in mt-4 break-words font-display text-[clamp(1.7rem,3.2vw,2.8rem)] font-semibold leading-[1.08] text-white">
                    {p.title}
                  </h3>
                  {p.built && <p className="fx-in mt-5 text-[15.5px] leading-relaxed text-white/75">{p.built}</p>}
                  {(p.tech.length > 0 || p.categories.length > 0) && (
                    <ul className="fx-in mt-6 flex flex-wrap gap-2" aria-label={p.tech.length ? "Tehnologii" : "Ce include"}>
                      {(p.tech.length ? p.tech : p.categories).slice(0, 5).map((t) => (
                        <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-[12.5px] text-white/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="fx-in mt-8 flex flex-wrap gap-3">
                    <Link
                      href={`/proiecte/${p.slug}`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#0b0b0f] transition hover:bg-white/90"
                    >
                      Detalii proiect <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-white transition hover:border-white/50"
                      >
                        Vezi live <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">(se deschide într-o filă nouă)</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* dreapta: captura mare */}
                <div className="relative min-w-0">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0c12] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
                    <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-2.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      {p.host && <span className="ml-3 truncate font-jmono text-[11px] text-white/60">{p.host}</span>}
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.cover}
                        alt={`Pagina principală a site-ului ${p.title}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        quality={70}
                        loading="lazy"
                        className="fx-img object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
