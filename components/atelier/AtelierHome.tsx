"use client";

// Pagina /atelier: mostra pentru noua primă pagină („Fabrica live”). Neindexată.

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { LiveBuild } from "./LiveBuild";
import { CrownPortal } from "./CrownPortal";
import "./atelier.css";

// Zilele de programare depind de data vizitatorului, deci formularul se randează doar în browser.
const Programare = dynamic(() => import("./Programare").then((m) => m.Programare), {
  ssr: false,
  loading: () => <div className="h-[420px] rounded-[20px] border border-[color:var(--at-line)]" />,
});

const WORK = [
  { slug: "valeriu-iftime", name: "Valeriu Iftime", what: "Site de prezentare pentru un om politic", big: true },
  { slug: "clinica-sf-gheorghe", name: "Clinica Sfântul Gheorghe", what: "Clinică cu programări online", big: true },
  { slug: "teona-ariana", name: "Teona Ariana", what: "Platformă cu panou de administrare" },
  { slug: "nexit-marketplace", name: "N-exit", what: "Marketplace" },
  { slug: "invofyx-facturare", name: "Invofyx", what: "Aplicație de facturare" },
  { slug: "sarami-media", name: "Sarami", what: "Site pentru o agenție media" },
];

export function AtelierHome() {
  return (
    <div className="at-root min-h-screen font-sans">
      <LiveBuild />

      <CrownPortal />

      <section className="mx-auto max-w-[1320px] px-5 py-28 md:px-10" aria-labelledby="at-work">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="at-work" className="font-serifd text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
            Lucrări reale.
            <br />
            <span className="text-[color:var(--at-mute)]">Nu machete.</span>
          </h2>
          <Link href="/proiecte" className="text-[15px] underline decoration-[color:var(--at-gold)] underline-offset-[6px]">
            Toate proiectele
          </Link>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {WORK.map((w) => (
            <Link
              key={w.slug}
              href="/proiecte"
              className={`at-card group block ${w.big ? "md:col-span-3" : "md:col-span-2"}`}
            >
              <div className={`at-frame relative overflow-hidden rounded-[14px] border border-[color:var(--at-line)] ${w.big ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                <Image
                  src={`/proiecte/${w.slug}/cover.jpg`}
                  alt={`Site-ul ${w.name}`}
                  fill
                  sizes={w.big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="font-serifd text-[1.5rem]">{w.name}</p>
                <p className="text-right text-[13px] text-[color:var(--at-mute)]">{w.what}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="programare" className="mx-auto max-w-[1100px] px-5 pb-32 md:px-10" aria-labelledby="at-book">
        <h2 id="at-book" className="font-serifd text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95]">
          Hai să vorbim 15 minute.
        </h2>
        <p className="mb-10 mt-5 max-w-xl text-[17px] text-[color:var(--at-mute)]">
          Alege ziua și ora. Îți spunem sincer ce ar merge pentru afacerea ta și cât ar costa.
        </p>
        <Programare />
      </section>
    </div>
  );
}
