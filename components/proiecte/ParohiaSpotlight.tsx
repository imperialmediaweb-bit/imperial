"use client";

/**
 * Proiectul vedetă: parohia. Video-ul real al site-ului, într-un laptop desenat din CSS.
 * Video-ul pornește doar când e pe ecran. La scroll, laptopul se rotește ușor
 * și apar pe rând cele 4 funcții. Reduced motion: video oprit (rămâne posterul), fără rotire.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Church, HandCoins, Newspaper, Smartphone } from "lucide-react";
import { useReducedMotion } from "../ids/hooks";
import { useMinWidth } from "./useMinWidth";

const FEATURES = [
  { icon: HandCoins, t: "Donații online de la 29 lei", d: "Cu cardul sau prin transfer, direct pe site. 29 de lei înseamnă 10 cărămizi." },
  { icon: Church, t: "Biserica se ridică la fiecare dar", d: "Desenul bisericii crește bucată cu bucată, pe măsură ce vin donațiile." },
  { icon: Smartphone, t: "Aplicație pe telefon, cu notificări", d: "Se instalează din site; credincioșii primesc vestea când apare ceva nou." },
  { icon: Newspaper, t: "Blog automat din Facebook", d: "Postările de pe pagina parohiei apar singure ca articole pe site." },
];

export function ParohiaSpotlight({ slug }: { slug: string }) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const tilt = useMinWidth(768) && !reduced; // pe mobil fără rotire
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-14, 0, 8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 2, -4]);

  // posterul se încarcă abia când secțiunea se apropie de ecran
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io: IntersectionObserver = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // pornește video-ul doar când e vizibil
  useEffect(() => {
    const v = video.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="vedeta-titlu">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,150,60,0.16),transparent_65%)]" />
      <div className="container-app grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        {/* laptopul */}
        <div style={{ perspective: "1400px" }}>
          <motion.div style={tilt ? { rotateY, rotateX } : undefined} className="mx-auto w-full max-w-[760px]">
            <div className="rounded-t-[18px] border border-white/15 bg-[#1a1a1f] p-[2.2%] shadow-[0_40px_120px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-black">
                <video
                  ref={video}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  src="/video/proiecte/parohia-sf-teodora.mp4"
                  poster={near ? "/video/proiecte/parohia-sf-teodora.jpg" : undefined}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="Video: derulare prin site-ul parohiei Sf. Cuvioasă Teodora de la Sihla"
                />
              </div>
            </div>
            {/* baza laptopului */}
            <div className="relative mx-[-4%] h-[14px] rounded-b-[14px] bg-gradient-to-b from-[#2b2b31] to-[#15151a] sm:h-[18px]">
              <div className="absolute left-1/2 top-0 h-[5px] w-[16%] -translate-x-1/2 rounded-b-md bg-[#0e0e12]" />
            </div>
          </motion.div>
        </div>

        {/* textul */}
        <div>
          <p className="font-jmono text-[11px] uppercase tracking-[0.3em] text-[#e2b866]">Proiect vedetă</p>
          <h2 id="vedeta-titlu" className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] text-white">
            Parohia Sf. Cuvioasă Teodora de la Sihla{" "}
            <span className="font-serifd italic text-gradient">își construiește biserica online.</span>
          </h2>
          <ul className="mt-8 space-y-5">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.t}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-4"
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e2b866]/40 bg-[#e2b866]/10 text-[#e2b866]">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{f.t}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-white/70">{f.d}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/proiecte/${slug}`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[#0b0b0f] transition hover:bg-white/90"
            >
              Vezi studiul de caz <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/creare-site/biserica-parohie"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 px-7 text-[15px] font-medium text-white transition hover:border-white/50"
            >
              Creare site pentru biserici
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
