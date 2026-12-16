// Landing național „creare site primărie” — site-uri pentru primării și instituții publice.

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";
import { JUDETE_PRIMARII } from "@/lib/primarii-judete";
import { PRIMARIE_BULLETS, PRIMARIE_SECTIONS, PRIMARIE_FAQS, PRIMARIE_PRICE } from "@/lib/primarii-oferta";

export const metadata: Metadata = {
  title: "Creare site primărie — site-uri pentru primării și instituții publice, de la 7.000 lei",
  description:
    "Site complet pentru primării, de la 7.000 lei: Monitorul Oficial Local, transparență decizională, accesibilitate, formulare, asistent AI pentru cetățeni, importul site-ului vechi și găzduire incluse.",
  alternates: { canonical: `${siteConfig.url}/creare-site-primarie` },
};

export default function CreareSitePrimariePage() {
  return (
    <ServiceLanding
      slug="creare-site-primarie"
      chip="🏛️ Site-uri pentru primării"
      h1={<>Creare site <span className="text-gradient">pentru primării</span></>}
      h1Plain="Creare site pentru primării și instituții publice"
      intro="Imperial Media face site-uri complete pentru primării din toată România, de la 7.000 lei. Prețul include tot ce cere legea: Monitorul Oficial Local, transparență decizională, informații de interes public și accesibilitate. Pe lângă acestea, site-ul are formulare și cereri online, un asistent AI care răspunde cetățenilor din documentele primăriei, importul integral al site-ului vechi, găzduire și mentenanță. Angajații primăriei îl actualizează singuri, dintr-un panou simplu."
      priceText={PRIMARIE_PRICE}
      bullets={PRIMARIE_BULLETS}
      sections={[
        ...PRIMARIE_SECTIONS,
        {
          title: "Site-uri pentru primării, pe județe",
          body: (
            <p>
              {JUDETE_PRIMARII.map((j, i) => (
                <span key={j.slug}>
                  <Link href={`/creare-site-primarie/${j.slug}`} className="text-brand-orange underline underline-offset-2">
                    {j.name === "București" ? "București" : `județul ${j.name}`}
                  </Link>
                  {i < JUDETE_PRIMARII.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          ),
        },
      ]}
      faqs={PRIMARIE_FAQS}
      ctaLabel="Cere ofertă pentru primărie"
      ctaHref="/contact"
      secondaryLabel={`Sună: ${siteConfig.phone}`}
      secondaryHref={`tel:${siteConfig.phoneRaw}`}
      related={[
        { href: "/dezvoltare-web", label: "Dezvoltare web și aplicații" },
        { href: "/creare-site-web", label: "Creare site web" },
        { href: "/optimizare-seo", label: "Optimizare SEO și vizibilitate AI" },
        { href: "/proiecte", label: "Portofoliu" },
      ]}
    />
  );
}
