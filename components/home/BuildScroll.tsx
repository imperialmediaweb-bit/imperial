"use client";

// „Uite cum se construiește site-ul tău”: un site de salon se asamblează pas cu pas la scroll,
// de la schelet gri la site live. Efectul AssembleScroll vine din imperial-design-system.

import { AssembleScroll, type AssemblePiece, type AssembleStep } from "@/components/assemble/AssembleScroll";

const ACCENT = "#FF2E9A";

const steps: AssembleStep[] = [
  {
    id: "zero",
    label: "De la zero",
    eyebrow: "Pasul 1",
    title: "Pornim de la zero, nu de la un șablon.",
    text: "Fiecare site e scris în cod, special pentru firma ta. Nu se mai găsește la altcineva.",
  },
  {
    id: "brand",
    label: "Firma ta",
    eyebrow: "Pasul 2",
    title: "Logo-ul și culorile tale.",
    text: "Site-ul arată ca firma ta, de la primul ecran.",
  },
  {
    id: "continut",
    label: "Poze și texte",
    eyebrow: "Pasul 3",
    title: "Poze și texte care vând.",
    text: "Texte scrise pentru ce caută oamenii pe Google și în ChatGPT.",
  },
  {
    id: "clienti",
    label: "Clienți",
    eyebrow: "Pasul 4",
    title: "Clienții te sună, se programează, întreabă.",
    text: "Buton de WhatsApp, programări online și asistent AI care răspunde și noaptea.",
  },
  {
    id: "live",
    label: "Live",
    eyebrow: "Pasul 5",
    title: "Gata. Site-ul tău e live.",
    text: "Rapid pe telefon, găsit pe Google, cu găzduire inclusă la noi.",
  },
];

const gray = "rounded-[1cqw] bg-white/[0.07]";

const pieces: AssemblePiece[] = [
  // Pasul 1: scheletul gri
  { id: "sk-nav", rect: [4, 4, 92, 8], step: 0, content: <div className={`h-full ${gray}`} /> },
  { id: "sk-hero", rect: [4, 16, 92, 44], step: 0, content: <div className={`h-full ${gray}`} /> },
  { id: "sk-c1", rect: [4, 64, 29, 30], step: 0, content: <div className={`h-full ${gray}`} /> },
  { id: "sk-c2", rect: [35.5, 64, 29, 30], step: 0, content: <div className={`h-full ${gray}`} /> },
  { id: "sk-c3", rect: [67, 64, 29, 30], step: 0, content: <div className={`h-full ${gray}`} /> },

  // Pasul 2: logo + culori
  {
    id: "nav",
    rect: [4, 4, 92, 8],
    step: 1,
    z: 2,
    from: { y: -40, z: 300, rotateX: -30 },
    content: (
      <div className="flex h-full items-center justify-between rounded-[1cqw] bg-[#1a0f1c] px-[2cqw] text-[1.6cqw] text-white">
        <span className="font-semibold tracking-wide">
          <span className="text-[#FF2E9A]">●</span> Salon Bella
        </span>
        <span className="hidden gap-[2cqw] text-white/70 sm:flex">
          <span>Servicii</span>
          <span>Prețuri</span>
          <span>Contact</span>
        </span>
      </div>
    ),
  },
  {
    id: "brandbg",
    rect: [4, 16, 92, 44],
    step: 1,
    z: 2,
    from: { z: -400 },
    content: <div className="h-full rounded-[1cqw] bg-gradient-to-br from-[#3a0f2e] via-[#5b1240] to-[#FF6B1A]/60" />,
  },

  // Pasul 3: poze + texte
  {
    id: "hero",
    rect: [4, 16, 92, 44],
    step: 2,
    z: 3,
    from: { x: -30, z: 350, rotateY: 25 },
    content: (
      <div className="relative h-full overflow-hidden rounded-[1cqw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/demo/salon/1.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-transparent" />
        <div className="relative flex h-full flex-col justify-center px-[4cqw] text-white">
          <p className="text-[1.3cqw] uppercase tracking-[0.3em] text-[#FF6B1A]">Botoșani</p>
          <p className="mt-[1cqw] max-w-[60%] text-[3.6cqw] font-semibold leading-tight">Părul tău, în mâini bune.</p>
        </div>
      </div>
    ),
  },
  ...[2, 3, 4].map((n, i) => ({
    id: `card${n}`,
    rect: [4 + i * 31.5, 64, 29, 30] as [number, number, number, number],
    step: 2,
    z: 3,
    from: { y: 50, z: 250 },
    content: (
      <div className="relative h-full overflow-hidden rounded-[1cqw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/demo/salon/${n}.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-[1.2cqw] text-[1.4cqw] font-medium text-white">
          {["Tuns & coafat", "Vopsit", "Manichiură"][i]}
        </div>
      </div>
    ),
  })),

  // Pasul 4: clienți (WhatsApp, programare, asistent AI)
  {
    id: "book",
    rect: [8, 46, 22, 8],
    step: 3,
    z: 5,
    from: { x: -20, z: 500 },
    content: (
      <div className="grid h-full place-items-center rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF2E9A] text-[1.5cqw] font-semibold text-white shadow-lg">
        Programează-te
      </div>
    ),
  },
  {
    id: "ai",
    rect: [62, 20, 31, 26],
    step: 3,
    z: 6,
    from: { x: 30, z: 500, rotateY: -20 },
    content: (
      <div className="h-full rounded-[1.2cqw] border border-white/15 bg-[#0d0d12]/95 p-[1.2cqw] text-[1.25cqw] text-white shadow-2xl">
        <p className="text-[1.1cqw] uppercase tracking-widest text-[#FF2E9A]">Asistent AI</p>
        <p className="mt-[0.8cqw] ml-auto w-fit rounded-[0.8cqw] bg-white/10 px-[1cqw] py-[0.5cqw]">Aveți loc sâmbătă?</p>
        <p className="mt-[0.8cqw] w-fit rounded-[0.8cqw] bg-[#FF2E9A]/25 px-[1cqw] py-[0.5cqw]">Da, la 11:00. Vă programez?</p>
      </div>
    ),
  },
  {
    id: "wa",
    rect: [89, 82, 6.5, 10.4],
    step: 3,
    z: 6,
    from: { y: 40, z: 600 },
    content: (
      <div className="grid h-full place-items-center rounded-full bg-[#25D366] text-[2.4cqw] text-white shadow-lg" aria-hidden>
        ✆
      </div>
    ),
  },

  // Pasul 5: live
  {
    id: "live",
    rect: [70, 6, 22, 6],
    step: 4,
    z: 7,
    from: { y: -30, z: 600 },
    content: (
      <div className="flex h-full items-center justify-center gap-[0.8cqw] rounded-full bg-[#16a34a] text-[1.3cqw] font-semibold text-white shadow-lg">
        <span className="inline-block h-[0.9cqw] w-[0.9cqw] animate-pulse rounded-full bg-white" /> LIVE · salonbella.ro
      </div>
    ),
  },
  {
    id: "google",
    rect: [33, 60, 34, 14],
    step: 4,
    z: 7,
    from: { z: 700 },
    content: (
      <div className="h-full rounded-[1cqw] bg-white p-[1.2cqw] text-[1.2cqw] text-[#202124] shadow-2xl">
        <p className="text-[#1a0dab]">Salon Bella – coafor Botoșani</p>
        <p className="text-[#006621]">salonbella.ro</p>
        <p className="text-[#4d5156]">★★★★★ Programări online, deschis azi</p>
      </div>
    ),
  },
];

export function BuildScroll() {
  return (
    <div className="relative bg-[#050507] text-white">
      <AssembleScroll
        steps={steps}
        pieces={pieces}
        aspect={16 / 10}
        accent={ACCENT}
        frameBackground="#0b0a10"
        label="Cum se construiește site-ul tău"
      />
    </div>
  );
}
