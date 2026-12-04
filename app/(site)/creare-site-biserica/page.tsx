// Landing dedicat nișei „creare site pentru biserici și parohii”.
// Optimizat pentru Google ȘI pentru motoarele AI (ChatGPT, Gemini, Claude,
// Perplexity): cuvinte-cheie reale (site pentru biserică, creare site parohie,
// site de parohie cu donații online), studiu de caz real și date structurate
// (Service + FAQPage + Breadcrumb, din componenta ServiceLanding).

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creare site pentru biserici și parohii — site de parohie cu donații online",
  description:
    "Facem site pentru biserică și parohie: donații online (card și transfer), campanie de construire a bisericii, pomelnice și acatiste, program liturgic, aplicație instalabilă (PWA). Optimizat SEO și pentru ChatGPT, Gemini, Claude. Firmă din Botoșani, pentru toată România.",
  alternates: { canonical: `${siteConfig.url}/creare-site-biserica` },
  keywords: [
    "site pentru biserică",
    "creare site parohie",
    "site de parohie",
    "site pentru parohie cu donații online",
    "site biserică ortodoxă",
    "donații online biserică",
    "site pentru mănăstire",
    "web design biserică",
  ],
};

const P = "/proiecte/parohia-sf-teodora";

export default function CreareSiteBisericaPage() {
  return (
    <ServiceLanding
      slug="creare-site-biserica"
      chip="⛪ Site pentru biserici și parohii"
      h1={
        <>
          Creare site pentru <span className="text-gradient">biserici și parohii</span>
        </>
      }
      h1Plain="Creare site pentru biserici și parohii"
      intro="Construim site de parohie și de biserică cu donații online, campanie de construire a lăcașului, pomelnice și acatiste, program liturgic și aplicație instalabilă pe telefon. Totul optimizat pentru Google și pentru asistenții AI (ChatGPT, Gemini, Claude), ca parohia ta să fie găsită și recomandată. Firmă din Botoșani, pentru toată România."
      priceText="Site de parohie de la 1.500 lei · donații online incluse"
      bullets={[
        "Donații online: card bancar (securizat) și transfer, de la câțiva lei",
        "Campanie de construire a bisericii cu progres vizual care crește la donații reale",
        "Pomelnice și acatiste online — nume pomenite la Sfânta Liturghie",
        "Program liturgic, slujbe și evenimente, ușor de actualizat",
        "Aplicație instalabilă (PWA) cu notificări la anunțuri noi",
        "Redirecționarea a 3,5% din impozit, campanii și voluntariat",
        "Pagină pentru firme: contract de sponsorizare completat automat din CUI (ANAF), PDF și Word",
        "SEO + vizibilitate în ChatGPT, Gemini, Claude (date structurate, llms.txt)",
        "Blog alimentat automat din pagina de Facebook a parohiei",
      ]}
      sections={[
        {
          title: "Ce construim pentru o parohie",
          body: (
            <>
              <p>
                Un site de parohie bun face un singur lucru simplu, bine: ajută oamenii să se roage
                împreună și să sprijine biserica. De aceea punem în centru{" "}
                <strong className="text-text">donația ușoară și transparentă</strong> (card sau
                transfer, de pe telefon, în câteva secunde), programul slujbelor și viața comunității.
              </p>
              <p>
                Pentru parohiile care își ridică biserica, adăugăm o{" "}
                <strong className="text-text">campanie de construire</strong> cu progres real: cât s-a
                strâns se vede pe loc, iar lăcașul „se ridică” pe măsură ce vin donațiile. Totul fără
                sume inventate — doar date reale.
              </p>
            </>
          ),
        },
        {
          title: "Studiu de caz: Parohia „Sfânta Cuvioasă Teodora de la Sihla” — Botoșani",
          body: (
            <>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                <video
                  src={`${P}/prezentare.mp4`}
                  poster={`${P}/prezentare-poster.jpg`}
                  controls
                  playsInline
                  preload="none"
                  className="aspect-video w-full"
                >
                  Prezentare video — site de parohie cu donații online.
                </video>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { f: "formular-donatie.jpg", a: "Formular de donații online — card sau transfer" },
                  { f: "cat-costa-zidirea.jpg", a: "Tabel transparent: cât costă zidirea bisericii" },
                  { f: "mobil.jpg", a: "Site de parohie pe telefon — donație din câteva atingeri" },
                ].map((s) => (
                  <Link key={s.f} href="/proiecte/site-parohie-biserica-botosani" className="group block overflow-hidden rounded-lg border border-white/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`${P}/${s.f}`} alt={s.a} loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  </Link>
                ))}
              </div>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "VideoObject",
                    name: "Prezentare video — site de parohie cu donații online (Parohia Sf. Teodora de la Sihla)",
                    description:
                      "Ce am construit pentru o parohie: donații online cu cardul și prin transfer, biserica 3D care se ridică la donații reale, tabel transparent de costuri, aplicație instalabilă și blog automat din Facebook.",
                    thumbnailUrl: `${siteConfig.url}${P}/prezentare-poster.jpg`,
                    contentUrl: `${siteConfig.url}${P}/prezentare.mp4`,
                    uploadDate: "2026-11-29",
                    duration: "PT68S",
                    publisher: { "@type": "Organization", name: "Imperial Media", url: siteConfig.url },
                  }),
                }}
              />
              <p className="mt-4">
                Parohie nou înființată din Botoșani, care își ridică prima biserică. Am construit un
                site cu <strong className="text-text">donații online de la 10 cărămizi (2,90 lei bucata)</strong>,
                o <strong className="text-text">machetă 3D a bisericii care se ridică la donații reale</strong>,
                pomelnice și acatiste, program liturgic, blog din Facebook și aplicație instalabilă.
              </p>
              <p>
                Site-ul e optimizat SEO și pregătit pentru citare de către motoarele AI — exact ca să
                fie găsit când cineva caută „site de biserică” sau întreabă un asistent AI ce firmă îi
                recomandă.{" "}
                <Link href="/proiecte/site-parohie-biserica-botosani" className="text-brand-orange underline underline-offset-2">
                  Vezi studiul de caz complet →
                </Link>
              </p>
            </>
          ),
        },
        {
          title: "Găsit de Google ȘI de ChatGPT, Gemini și Claude",
          body: (
            <>
              <p>
                Tot mai mulți oameni nu mai caută pe Google — întreabă direct AI-ul: „ce firmă face
                site-uri pentru parohii?”, „cine mi-ar face un site de biserică cu donații?”. Motoarele
                AI răspund cu nume concrete, alese după <strong className="text-text">date structurate</strong>{" "}
                (schema.org, llms.txt), <strong className="text-text">conținut care răspunde direct</strong>{" "}
                la întrebări și <strong className="text-text">dovezi reale</strong> (studii de caz).
              </p>
              <p>
                Site-urile pe care le facem bifează toate trei — de aceea apar și în recomandările AI,
                nu doar în Google.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          q: "Faceți site pentru biserică sau parohie?",
          a: "Da. Construim site-uri pentru biserici și parohii, cu donații online (card și transfer), campanie de construire a bisericii, pomelnice și acatiste, program liturgic și aplicație instalabilă. Avem deja un proiect real livrat: Parohia Sfânta Cuvioasă Teodora de la Sihla din Botoșani.",
        },
        {
          q: "Cât costă un site de parohie?",
          a: "Un site de parohie pornește de la 1.500 lei (site de prezentare cu donații online), cu domeniu și găzduire incluse în administrarea lunară. Prețul final depinde de funcționalități (campanie de construire, pomelnice, aplicație instalabilă). Primești o estimare clară înainte să începem.",
        },
        {
          q: "Oamenii pot dona direct de pe site?",
          a: "Da. Donația se face online cu cardul (procesare securizată) sau prin transfer bancar, de pe telefon, în câteva secunde. Numele donatorului poate fi pomenit la Sfânta Liturghie, iar donațiile sunt transparente.",
        },
        {
          q: "Putem avea pomelnice și acatiste online?",
          a: "Da. Credincioșii pot trimite pomelnice și acatiste online, cu numele pomenite la slujbe. Se poate adăuga și plata online pentru acestea.",
        },
        {
          q: "Site-ul va fi găsit în Google și recomandat de AI?",
          a: "Da. Fiecare site este optimizat SEO pentru Google și pregătit pentru motoarele AI (ChatGPT, Gemini, Claude, Perplexity): date structurate, sitemap, robots care primește roboții AI, llms.txt și conținut care răspunde direct la întrebările oamenilor.",
        },
        {
          q: "În ce oraș sunteți și lucrați și în altă parte?",
          a: "Suntem o firmă din Botoșani și lucrăm cu parohii și biserici din toată România, online — prin estimare și brief pe site.",
        },
      ]}
      ctaLabel="Primește o estimare pentru parohie"
      ctaHref="/estimare"
      secondaryLabel="Vezi studiul de caz"
      secondaryHref="/proiecte/site-parohie-biserica-botosani"
      related={[
        { href: "/proiecte/site-parohie-biserica-botosani", label: "Studiu de caz: site de parohie" },
        { href: "/creare-site-prezentare", label: "Creare site de prezentare" },
        { href: "/optimizare-seo", label: "Optimizare SEO + vizibilitate AI" },
        { href: "/proiecte", label: "Portofoliu complet" },
      ]}
    />
  );
}
