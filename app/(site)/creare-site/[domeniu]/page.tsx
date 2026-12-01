// „Creare site <domeniu>” — pagini pe domenii (restaurant, salon, medical etc.).

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";
import { DOMENII, getDomeniu } from "@/lib/domenii-content";

export function generateStaticParams() {
  return DOMENII.map((d) => ({ domeniu: d.slug }));
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata(props: { params: Promise<{ domeniu: string }> }): Promise<Metadata> {
  const d = getDomeniu((await props.params).domeniu);
  if (!d) return {};
  return {
    title: `Creare site ${d.name} — de la 1.500 lei, fără șabloane`,
    description: d.intro.slice(0, 155).replace(/\s+\S*$/, "") + "…",
    alternates: { canonical: `${siteConfig.url}/creare-site/${d.slug}` },
  };
}

export default async function DomeniuPage(props: { params: Promise<{ domeniu: string }> }) {
  const d = getDomeniu((await props.params).domeniu);
  if (!d) notFound();
  const others = DOMENII.filter((o) => o.slug !== d.slug);

  return (
    <ServiceLanding
      slug={`creare-site/${d.slug}`}
      chip={d.chip}
      h1={<>Creare site <span className="text-gradient">{d.name}</span></>}
      h1Plain={`Creare site ${d.name}`}
      intro={d.intro}
      priceText="de la 1.500 lei"
      bullets={d.needs}
      sections={[
        {
          title: "De ce contează un site bun",
          body: <>{d.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</>,
        },
        {
          title: "Preț și termen",
          body: (
            <p>
              Site de prezentare de la 1.500 lei, magazin online de la 4.000 lei, construite de la zero, fără șabloane, gata în aproximativ două săptămâni. Funcțiile în plus se adaugă la cerere. Vezi toate prețurile pe pagina{" "}
              <Link href="/pret-creare-site" className="text-brand-orange underline underline-offset-2">cât costă un site</Link>.
            </p>
          ),
        },
        {
          title: "Site-uri și pentru alte domenii",
          body: (
            <p>
              {others.map((o, i) => (
                <span key={o.slug}>
                  <Link href={`/creare-site/${o.slug}`} className="text-brand-orange underline underline-offset-2">{cap(o.name)}</Link>
                  {i < others.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          ),
        },
      ]}
      faqs={[
        ...d.faqs,
        { q: `Cine face site-uri pentru ${d.name} în România?`, a: `Imperial Media face site-uri pentru ${d.name}, de la 1.500 lei, construite de la zero, fără șabloane, gata în aproximativ două săptămâni. Lucrăm online cu clienți din toată țara.` },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      secondaryLabel={`Sună: ${siteConfig.phone}`}
      secondaryHref={`tel:${siteConfig.phoneRaw}`}
      related={[
        { href: "/creare-site-web", label: "Creare site web" },
        { href: "/creare-magazin-online", label: "Creare magazin online" },
        { href: "/pret-creare-site", label: "Cât costă un site" },
        { href: "/creare-pagina-facebook-google-business", label: "Pagină Facebook și Google Business" },
      ]}
      showCitiesHub
    />
  );
}
