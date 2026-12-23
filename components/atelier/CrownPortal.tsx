"use client";

// Zborul prin coroană: la scroll, decupajul în formă de coroană crește până acoperă ecranul și
// vizitatorul „intră” în atelier. Progresul e scris direct în stiluri (fără re-randări).

import { useEffect, useRef } from "react";
import Image from "next/image";

// Coroana din 3 lame, în viewBox 0 0 120 90; centrul lamei din mijloc e la (60, 45).
const BLADES = [
  "M60 4 L76 45 L60 86 L44 45 Z",
  "M41 54 L9 24 L20 67 L54 85 Z",
  "M79 54 L111 24 L100 67 L66 85 Z",
];

export function CrownPortal() {
  const wrap = useRef<HTMLDivElement>(null);
  const hole = useRef<SVGGElement>(null);
  const outline = useRef<SVGGElement>(null);
  const before = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = reduced ? 1 : Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      // Crește încet la început, apoi „zboară” prin lama din mijloc.
      const s = 1 + Math.pow(p, 2.6) * 60;
      const t = `translate(60 45) scale(${s}) translate(-60 -45)`;
      hole.current?.setAttribute("transform", t);
      outline.current?.setAttribute("transform", t);
      if (outline.current) outline.current.style.opacity = String(Math.max(0, 1 - p * 2.2));
      if (before.current) before.current.style.opacity = String(Math.max(0, 1 - p * 3.5));
      if (after.current) {
        const a = Math.min(1, Math.max(0, (p - 0.72) / 0.2));
        after.current.style.opacity = String(a);
        after.current.style.transform = `translateY(${(1 - a) * 24}px)`;
      }
      if (photo.current) photo.current.style.transform = `scale(${1.25 - p * 0.25})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={wrap} aria-label="Intră în atelier" className="relative h-[320svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={photo} className="absolute inset-0 will-change-transform">
          <Image src="/atelier/atelier.webp" alt="Biroul unui designer noaptea, cu schițe ale coroanei și un site în lucru pe monitor" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--at-bg)] via-[color:var(--at-bg)]/40 to-transparent" />
        </div>

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <defs>
            <mask id="at-crown-mask">
              <rect x="-2000" y="-2000" width="4120" height="4090" fill="white" />
              <g ref={hole} transform="translate(60 45) scale(1) translate(-60 -45)">
                {BLADES.map((d) => (
                  <path key={d} d={d} transform="translate(60 45) scale(0.42) translate(-60 -45)" fill="black" />
                ))}
              </g>
            </mask>
            <linearGradient id="at-crown-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--at-crown-1)" />
              <stop offset="0.35" stopColor="var(--at-crown-2)" />
              <stop offset="0.7" stopColor="var(--at-crown-3)" />
              <stop offset="1" stopColor="var(--at-crown-4)" />
            </linearGradient>
          </defs>
          <rect x="-2000" y="-2000" width="4120" height="4090" fill="var(--at-bg)" mask="url(#at-crown-mask)" />
          <g ref={outline} transform="translate(60 45) scale(1) translate(-60 -45)">
            {BLADES.map((d) => (
              <path
                key={d}
                d={d}
                transform="translate(60 45) scale(0.42) translate(-60 -45)"
                fill="none"
                stroke="url(#at-crown-grad)"
                strokeWidth="0.9"
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            ))}
          </g>
        </svg>

        <div ref={before} className="pointer-events-none absolute inset-x-0 bottom-[12vh] text-center">
          <p className="text-[14px] text-[color:var(--at-mute)]">Derulează</p>
          <p className="mt-2 font-serifd text-[clamp(2rem,4.5vw,3.6rem)]">Intră în atelier.</p>
        </div>

        <div ref={after} className="pointer-events-none absolute inset-x-0 bottom-[14vh] mx-auto max-w-3xl px-6 text-center opacity-0">
          <p className="font-serifd text-[clamp(2.2rem,5vw,4.4rem)] leading-[1]">
            Aici se fac site-urile pe care oamenii <span className="italic text-[color:var(--at-gold)]">nu le uită.</span>
          </p>
          <p className="mt-5 text-[17px] text-[color:var(--at-mute)]">Scrise de la zero, în Botoșani, pentru afaceri din toată România.</p>
        </div>
      </div>
    </section>
  );
}
