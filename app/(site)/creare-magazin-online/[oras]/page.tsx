// „Creare magazin online <oraș>” — 15 orașe mari.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";
import { getLocationBySlug } from "@/lib/locations";
import { MAGAZIN_ORASE } from "@/lib/magazin-orase";

export function generateStaticParams() {
  return MAGAZIN_ORASE.map((o) => ({ oras: o.slug }));
}

function load(slug: string) {
  const o = MAGAZIN_ORASE.find((x) => x.slug === slug);
  const loc = o ? getLocationBySlug(slug) : undefined;
  return o && loc ? { ...o, loc } : undefined;
}

export async function generateMetadata(props: { params: Promise<{ oras: string }> }): Promise<Metadata> {
  const c = load((await props.params).oras);
  if (!c) return {};
  return {
    title: `Creare magazin online ${c.loc.name} — de la 4.000 lei, fără șabloane`,
    description: `Creare magazin online pentru firme din ${c.loc.name}: de la 4.000 lei, design unic, comenzi, plată ramburs; opțional plăți cu cardul, AWB automat și facturare automată. Gata în câteva săptămâni.`,
    alternates: { canonical: `${siteConfig.url}/creare-magazin-online/${c.slug}` },
  };
}

export default async function MagazinOrasPage(props: { params: Promise<{ oras: string }> }) {
  const c = load((await props.params).oras);
  if (!c) notFound();
  const n = c.loc.name;
  const others = MAGAZIN_ORASE.filter((o) => o.slug !== c.slug);

  return (
    <ServiceLanding
      slug={`creare-magazin-online/${c.slug}`}
      chip={`🛒 Magazin online ${n}`}
      h1={<>Creare magazin online <span className="text-gradient">{n}</span></>}
      h1Plain={`Creare magazin online ${n}`}
      intro={`Imperial Media face magazine online pentru firme din ${n}, de la 4.000 lei: design unic, construit de la zero, fără șabloane, cu coș, comenzi și plată ramburs. Opțional se adaugă plăți cu cardul, AWB automat la curier, facturare automată, variante și filtre. Lucrăm online cu firme din tot județul ${c.loc.county}.`}
      priceText="de la 4.000 lei"
      bullets={[
        "Design unic, construit de la zero pentru produsele tale",
        "Coș, comenzi și plată ramburs incluse",
        "Opțional: plăți cu cardul, AWB automat, facturare automată",
        "Variante de produs și filtre, la cerere",
        "Panou simplu pentru produse, stocuri și comenzi",
        "Rapid pe telefon, optimizat pentru Google",
      ]}
      sections={[
        {
          title: `Magazin online pentru firmele din ${n}`,
          body: (
            <>
              <p>{c.note}</p>
              <p>
                Ai nevoie doar de un site de prezentare? Vezi pagina{" "}
                <Link href={`/creare-site-web/${c.slug}`} className="text-brand-orange underline underline-offset-2">creare site web {n}</Link>
                , de la 1.500 lei.
              </p>
            </>
          ),
        },
        {
          title: "Magazine online și în alte orașe",
          body: (
            <p>
              {others.map((o, i) => (
                <span key={o.slug}>
                  <Link href={`/creare-magazin-online/${o.slug}`} className="text-brand-orange underline underline-offset-2">{getLocationBySlug(o.slug)?.name}</Link>
                  {i < others.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          ),
        },
      ]}
      faqs={[
        { q: `Cine face magazine online în ${n}?`, a: `Imperial Media face magazine online pentru firme din ${n}, de la 4.000 lei, construite de la zero, fără șabloane, cu comenzi și plată ramburs incluse. Lucrul se face online, fără drumuri.` },
        { q: `Cât costă un magazin online în ${n}?`, a: "Un magazin online pornește de la 4.000 lei (Magazin Start: design unic, până la 30 de produse, coș, comenzi, plată ramburs). Plățile cu cardul, AWB-ul automat, facturarea automată și filtrele se adaugă ca opțiuni." },
        { q: "Cât durează realizarea unui magazin online?", a: "De obicei câteva săptămâni, în funcție de numărul de produse și de opțiuni. Primești un calendar clar de la început." },
        { q: "Pot adăuga singur produsele?", a: "Da. Produsele, prețurile, stocurile și comenzile se gestionează dintr-un panou simplu." },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      secondaryLabel={`Sună: ${siteConfig.phone}`}
      secondaryHref={`tel:${siteConfig.phoneRaw}`}
      related={[
        { href: "/creare-magazin-online", label: "Creare magazin online — toate detaliile" },
        { href: `/creare-site-web/${c.slug}`, label: `Creare site web ${n}` },
        { href: "/pret-creare-site", label: "Cât costă un site" },
      ]}
    />
  );
}
