import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/lib/site";

/**
 * Studiu de caz video pe pagina de portofoliu: site-ul de parohie, cu videoul
 * de prezentare și ce am implementat. Server component; videoul nu se descarcă
 * până la play (preload="none"). Include VideoObject pentru Google și AI.
 */
const P = "/proiecte/parohia-sf-teodora";
const POINTS = [
  "Donații online: card (Stripe) + transfer, de la 29 lei",
  "Biserica 3D care se ridică la donații reale",
  "Aplicație instalabilă (PWA) cu notificări",
  "Panou de administrare + blog automat din Facebook",
];

export function FeaturedVideoCase() {
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Studiu de caz video — site de parohie cu donații online",
    description:
      "Prezentarea site-ului realizat de Imperial Media pentru Parohia Sf. Cuv. Teodora de la Sihla din Botoșani: donații online, biserica 3D, aplicație instalabilă, panou de administrare.",
    thumbnailUrl: `${siteConfig.url}${P}/prezentare-poster.jpg`,
    contentUrl: `${siteConfig.url}${P}/prezentare.mp4`,
    uploadDate: "2026-11-29",
    duration: "PT70S",
    publisher: { "@type": "Organization", name: "Imperial Media", url: siteConfig.url },
  }).replace(/<\/script/gi, "<\\/script");

  return (
    <section className="container-app py-16 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,46,154,0.22),transparent_65%)]" />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_40px_100px_-30px_rgba(139,47,247,0.5)]">
            <video
              src={`${P}/prezentare.mp4`}
              poster={`${P}/prezentare-poster.jpg`}
              controls
              playsInline
              preload="none"
              className="aspect-video w-full"
            >
              Prezentare video — site de parohie.
            </video>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-jmono text-[11px] tracking-[0.2em] text-brand-magenta">
              <Play className="h-3 w-3" fill="currentColor" /> STUDIU DE CAZ VIDEO
            </span>
          </div>
          <h2 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-tight">
            Site pentru parohie, <span className="font-serifd italic text-gradient">cu donații online</span>
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">
            Parohia Sf. Cuv. Teodora de la Sihla din Botoșani își ridică prima biserică. I-am construit un
            site care strânge donații, arată progresul real al zidirii și ține comunitatea aproape.
          </p>
          <ul className="mt-5 space-y-2">
            {POINTS.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[14px] text-white/80">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/proiecte/site-parohie-biserica-botosani"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-magenta px-5 py-2.5 text-[13.5px] font-semibold text-white"
            >
              Vezi studiul de caz <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/creare-site-biserica"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-[13.5px] font-semibold text-white/85 hover:bg-white/5"
            >
              Creare site pentru biserici
            </Link>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
    </section>
  );
}
