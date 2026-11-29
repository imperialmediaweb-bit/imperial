// „Creare site primărie <județ>” — câte o pagină pentru fiecare județ și București.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";
import { JUDETE_PRIMARII, getJudet, seatCityPage, otherCities } from "@/lib/primarii-judete";
import { PRIMARIE_BULLETS, PRIMARIE_SECTIONS, PRIMARIE_FAQS, PRIMARIE_PRICE } from "@/lib/primarii-oferta";

export function generateStaticParams() {
  return JUDETE_PRIMARII.map((j) => ({ judet: j.slug }));
}

const where = (name: string) => (name === "București" ? "din București" : `din județul ${name}`);

export async function generateMetadata(props: { params: Promise<{ judet: string }> }): Promise<Metadata> {
  const j = getJudet((await props.params).judet);
  if (!j) return {};
  return {
    title: `Creare site primărie ${j.name} — site-uri pentru primăriile ${where(j.name)}, de la 7.000 lei`,
    description: `Site complet pentru primăriile ${where(j.name)}, de la 7.000 lei: Monitorul Oficial Local, transparență, accesibilitate, formulare online, asistent AI pentru cetățeni, importul site-ului vechi și găzduire incluse.`,
    alternates: { canonical: `${siteConfig.url}/creare-site-primarie/${j.slug}` },
  };
}

export default async function SitePrimarieJudetPage(props: { params: Promise<{ judet: string }> }) {
  const j = getJudet((await props.params).judet);
  if (!j) notFound();
  const w = where(j.name);
  const cityPage = seatCityPage(j);
  const others = otherCities(j);

  const localFaqs = [
    { q: `Cine face site-uri pentru primării ${w}?`, a: `Imperial Media face site-uri complete pentru primăriile ${w}, de la 7.000 lei. Prețul include Monitorul Oficial Local, transparență decizională, accesibilitate, formulare online, un asistent AI pentru cetățeni, importul site-ului vechi și găzduire. Lucrul se face online, iar instruirea angajaților e inclusă.` },
    { q: `Cât costă un site pentru o primărie ${w}?`, a: `Un site complet pentru o primărie ${w} pornește de la 7.000 lei, totul inclus. Prețul exact depinde de volumul de documente de mutat și de funcțiile în plus.` },
  ];

  return (
    <ServiceLanding
      slug={`creare-site-primarie/${j.slug}`}
      chip={`🏛️ Primării ${w}`}
      h1={<>Creare site primărie <span className="text-gradient">{j.name}</span></>}
      h1Plain={`Creare site pentru primăriile ${w}`}
      intro={`Imperial Media face site-uri complete pentru primăriile ${w}, de la 7.000 lei: Monitorul Oficial Local, transparență decizională, informații de interes public, accesibilitate, formulare online și un asistent AI care răspunde cetățenilor din documentele primăriei. Importăm tot de pe site-ul vechi, iar găzduirea și mentenanța sunt incluse.`}
      priceText={PRIMARIE_PRICE}
      bullets={PRIMARIE_BULLETS}
      sections={[
        {
          title: `Site-uri pentru primăriile ${w}`,
          body: (
            <>
              <p>{j.note}</p>
              <p>
                Lucrăm cu primării de comune, orașe și municipii din {j.region}
                {j.name !== "București" && <>, inclusiv din {j.seat}{others.length > 0 ? `, ${others.join(", ")}` : ""}</>}.
                Totul se face online: discuția, oferta, importul site-ului vechi și instruirea angajaților.
              </p>
              {cityPage && (
                <p>
                  Pentru firme și afaceri locale avem și pagina{" "}
                  <Link href={cityPage} className="text-brand-orange underline underline-offset-2">creare site web {j.seat}</Link>.
                </p>
              )}
            </>
          ),
        },
        ...PRIMARIE_SECTIONS,
      ]}
      faqs={[...localFaqs, ...PRIMARIE_FAQS.slice(2)]}
      ctaLabel="Cere ofertă pentru primărie"
      ctaHref="/contact"
      secondaryLabel={`Sună: ${siteConfig.phone}`}
      secondaryHref={`tel:${siteConfig.phoneRaw}`}
      related={[
        { href: "/creare-site-primarie", label: "Site-uri pentru primării din toată țara" },
        { href: "/dezvoltare-web", label: "Dezvoltare web și aplicații" },
        { href: "/optimizare-seo", label: "Optimizare SEO și vizibilitate AI" },
      ]}
    />
  );
}
