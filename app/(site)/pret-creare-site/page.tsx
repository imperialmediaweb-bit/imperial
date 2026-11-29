// Landing național „preț creare site / costuri creare site / creare site ieftin”.
// Prețurile sunt cele afișate pe restul site-ului (Site Start, magazin, opționale).

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Preț creare site 2026 — cât costă un site web în România",
  description:
    "Cât costă crearea unui site în 2026: site de prezentare de la 1.500 lei, magazin online de la 3.000 lei, opționale la preț fix de la 99 lei, administrare de la 100 lei/lună. Prețuri clare, fără costuri ascunse.",
  alternates: { canonical: `${siteConfig.url}/pret-creare-site` },
};

export default function PretCreareSitePage() {
  return (
    <ServiceLanding
      slug="pret-creare-site"
      chip="💰 Prețuri"
      h1={<>Cât costă un site în 2026: <span className="text-gradient">prețuri clare</span></>}
      h1Plain="Preț creare site"
      intro="La Imperial Media, un site de prezentare costă de la 1.500 lei și e gata în aproximativ două săptămâni; un magazin online pornește de la 3.000 lei. Opționalele au preț fix, de la 99 lei, iar administrarea (găzduire, domeniu, backup, modificări mici) pornește de la 100 lei pe lună. Mai jos găsești ce intră în fiecare preț."
      priceText="de la 1.500 lei"
      bullets={[
        "Site de prezentare (Site Start): de la 1.500 lei",
        "Magazin online: de la 3.000 lei",
        "Pagină în plus: 99 lei · Blog: 199 lei · Logo: 199 lei",
        "Programări online: 399 lei · A doua limbă: 499 lei",
        "Administrare: de la 100 lei/lună",
        "Aplicații web la comandă: de la 17.500 lei",
      ]}
      sections={[
        {
          title: "Ce influențează prețul unui site",
          body: (
            <>
              <p>Prețul depinde de numărul de pagini, de funcții (programări, comenzi, plăți cu cardul, mai multe limbi) și de cine scrie textele. La noi, textele le scriem noi pe baza discuției cu tine, iar opționalele au preț fix, ca să știi de la început cât plătești.</p>
              <p>Exemplu: site de prezentare + logo + programări online = 1.500 + 199 + 399 = 2.098 lei.</p>
            </>
          ),
        },
        {
          title: "Site ieftin sau site care aduce clienți?",
          body: (
            <>
              <p>Un șablon instalat rapid poate costa mai puțin la început, dar e lent, arată ca al altora și cere actualizări permanente. Site-urile noastre sunt construite de la zero, se încarcă repede pe telefon și au SEO local din construcție. Vezi și <Link href="/creare-site-web" className="text-brand-orange underline underline-offset-2">creare site web pe orașe</Link>.</p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Cât costă un site de prezentare?", a: "De la 1.500 lei, cu opționale la preț fix de la 99 lei." },
        { q: "Cât costă un magazin online?", a: "De la 3.000 lei. Plățile cu cardul, AWB-ul automat și facturarea automată se adaugă ca opțiuni." },
        { q: "Există costuri lunare?", a: "Da, administrarea pornește de la 100 lei pe lună și include găzduirea, domeniul, backup-ul și modificări mici." },
        { q: "Pot plăti în rate?", a: "Da, site-ul se poate plăti în 2 rate." },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      related={[
        { href: "/creare-site-web", label: "Creare site web" },
        { href: "/creare-site-prezentare", label: "Site de prezentare" },
        { href: "/creare-magazin-online", label: "Magazin online" },
        { href: "/dezvoltare-web", label: "Dezvoltare web" },
      ]}
    />
  );
}
