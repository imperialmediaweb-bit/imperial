// Lista demo-urilor, pentru Bogdan: o deschide pe telefon și alege domeniul clientului.

import Image from "next/image";
import Link from "next/link";
import { DEMOS } from "@/lib/demos";

export default function DemoIndex() {
  return (
    <main className="min-h-screen bg-[#0b0a10] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Imperial Media</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Exemple de site-uri, pe domenii</h1>
        <p className="mt-3 max-w-xl text-white/70">Alege domeniul firmei și arată-i clientului cum ar arăta site-ul lui.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {DEMOS.map((d) => (
            <li key={d.slug}>
              <Link href={`/demo/${d.slug}`} className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="relative aspect-[16/9]">
                  <Image src={d.hero} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span>
                    <span className="block text-lg font-semibold">{d.domain}</span>
                    <span className="text-sm text-white/60">{d.name} · exemplu</span>
                  </span>
                  <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0b0a10]">Deschide</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
