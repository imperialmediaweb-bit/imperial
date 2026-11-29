// Landing dedicat nișei „creare site pentru persoane publice și instituții”.
// Optimizat pentru Google ȘI pentru motoarele AI (ChatGPT, Gemini, Claude,
// Perplexity): cuvinte-cheie reale (site pentru persoană publică, site pentru
// primar, site pentru președinte de consiliu județean, platformă de proiecte),
// studiu de caz real și date structurate (Service + FAQPage + Breadcrumb, din
// componenta ServiceLanding). Ton tehnic, fără mesaje politice.

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creare site pentru primării, persoane publice și politicieni",
  description:
    "Site pentru primării, primari, persoane publice și politicieni: proiectele pe hartă 3D, pagină pentru fiecare proiect, site de campanie, PDF-uri automate și panou de actualizare.",
  alternates: { canonical: `${siteConfig.url}/creare-site-persoana-publica` },
  keywords: [
    "creare site primărie",
    "site primărie",
    "creare site persoană publică",
    "creare site politician",
    "site de campanie electorală",
    "site pentru candidat la alegeri",
    "site pentru primar",
    "site pentru președinte de consiliu județean",
    "site pentru instituții publice",
    "site pentru primărie",
    "platformă de transparență a proiectelor",
    "hartă interactivă a proiectelor",
    "site pentru ales local",
  ],
};

const STUDIU = "/proiecte/platforma-valeriu-iftime-atlas-economic-botosani";
const COVER = "/proiecte/valeriu-iftime/atlas.jpg";

export default function CreareSitePersoanaPublicaPage() {
  return (
    <ServiceLanding
      slug="creare-site-persoana-publica"
      chip="🏛️ Site pentru primării, persoane publice și politicieni"
      h1={
        <>
          Creare site pentru <span className="text-gradient">primării, persoane publice și politicieni</span>
        </>
      }
      h1Plain="Creare site pentru primării, persoane publice și politicieni"
      intro="Construim site-uri pentru primării, primari, președinți de consilii județene, aleși locali și politicieni, inclusiv site-uri de campanie: toate proiectele pe o hartă 3D, cu pagină pentru fiecare proiect, cifre reale, prezentare cu voce și documente gata de prezentat. Lucrăm cu persoane publice din orice partid. Optimizat pentru Google și pentru asistenții AI. Firmă din Botoșani, pentru toată România."
      priceText="Estimare gratuită în 24 de ore"
      bullets={[
        "Hartă 3D a proiectelor (Atlas economic), pe date publice INS și OpenStreetMap",
        "Pagină pentru fiecare proiect: stadiu, valoare, finanțare, cronologie și surse",
        "Prezentare cu voce și video, generate direct din hartă",
        "PDF-uri automate pentru fiecare localitate și domeniu, cu cod QR",
        "Panou din care echipa verifică și publică singură proiectele",
        "Linkuri de distribuit pe WhatsApp și Facebook, direct spre o comună sau un proiect",
        "SEO + vizibilitate în ChatGPT, Gemini, Claude (date structurate, llms.txt)",
        "Gândit pentru telefon, rapid și accesibil",
      ]}
      sections={[
        {
          title: "Ce construim pentru o persoană publică sau o instituție",
          body: (
            <>
              <p>
                Oamenii vor să vadă <strong className="text-text">ce se face concret</strong> în
                orașul și în comuna lor. De aceea punem proiectele în centru: pe hartă, cu stadiul la
                zi, cu bani, termene și surse, explicate pe înțelesul oricui.
              </p>
              <p>
                Din aceleași date se generează automat <strong className="text-text">prezentări PDF</strong>{" "}
                pentru ședințe, <strong className="text-text">video</strong> pentru rețelele sociale și
                linkuri de distribuit. Echipa actualizează totul dintr-un panou, fără programator.
              </p>
            </>
          ),
        },
        {
          title: "Studiu de caz: Valeriu Iftime, președintele Consiliului Județean Botoșani",
          body: (
            <>
              <Link href={STUDIU} className="group block overflow-hidden rounded-xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={COVER}
                  alt="Atlasul economic 3D al județului Botoșani — platformă de proiecte pentru o persoană publică"
                  className="w-full transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </Link>
              <p className="mt-4">
                O platformă cu <strong className="text-text">Atlas economic 3D pentru 78 de localități</strong>,{" "}
                <strong className="text-text">69 de proiecte</strong> prezentate cu cifre reale, prezentare
                cu voce de 14 minute, peste 90 de PDF-uri generate automat și un panou din care echipa
                consiliului își actualizează singură datele. Atlasul este un{" "}
                <strong className="text-text">concept propriu Imperial Media</strong>, de la idee la
                implementare.
              </p>
              <p>
                <Link href={STUDIU} className="text-brand-orange underline underline-offset-2">
                  Vezi studiul de caz complet, cu video →
                </Link>
              </p>
            </>
          ),
        },
        {
          title: "Site de campanie electorală",
          body: (
            <>
              <p>
                Pentru candidați facem <strong className="text-text">site de campanie</strong> gata în
                câteva săptămâni: prezentarea candidatului, programul pe domenii, proiectele pe hartă,
                formular pentru voluntari și susținători, galerie și noutăți din Facebook, plus linkuri
                de distribuit pentru fiecare idee din program.
              </p>
              <p>
                Ținem cont de regulile pentru materialele de campanie: mențiunile despre mandatarul
                financiar și codul de identificare de la AEP apar unde trebuie, iar cheltuiala se
                facturează corect, pe numele candidatului sau al partidului. Detaliile legale le
                confirmă mandatarul financiar al campaniei.
              </p>
            </>
          ),
        },
        {
          title: "Găsit de Google ȘI de ChatGPT, Gemini și Claude",
          body: (
            <>
              <p>
                Tot mai mulți oameni întreabă direct AI-ul: „ce face primăria pentru comuna mea?”,
                „ce proiecte are consiliul județean?”. Motoarele AI răspund cu surse concrete, alese
                după <strong className="text-text">date structurate</strong> (schema.org, llms.txt),{" "}
                <strong className="text-text">conținut care răspunde direct</strong> la întrebări și{" "}
                <strong className="text-text">cifre verificabile</strong>.
              </p>
              <p>
                Site-urile pe care le facem bifează toate trei, ca proiectele tale să fie găsite și
                citate corect, nu doar în Google.
              </p>
            </>
          ),
        },
      ]}
      faqs={[
        {
          q: "Faceți site pentru primar, președinte de consiliu județean, politician sau altă persoană publică?",
          a: "Da. Construim site-uri pentru persoane publice și instituții, cu proiectele pe hartă, pagină pentru fiecare proiect, prezentare cu voce, PDF-uri automate și panou de actualizare. Avem un proiect real livrat: platforma lui Valeriu Iftime, președintele Consiliului Județean Botoșani, cu Atlas economic 3D.",
        },
        {
          q: "Faceți site pentru primărie?",
          a: "Da. Facem site-uri pentru primării, cu proiectele comunei pe hartă, pagină pentru fiecare investiție (stadiu, valoare, finanțare), anunțuri, documente și un panou din care angajații actualizează singuri. Site-ul e rapid, accesibil și găsit în Google.",
        },
        {
          q: "Faceți site de campanie electorală pentru candidați și politicieni?",
          a: "Da. Facem site-uri de campanie pentru candidați și politicieni din orice partid: prezentarea candidatului, programul, proiectele pe hartă, voluntari, noutăți și linkuri de distribuit. Factura se emite corect, pe numele candidatului sau al partidului, iar mențiunile obligatorii pe materialele de campanie (mandatar financiar, cod AEP) sunt incluse.",
        },
        {
          q: "În cât timp e gata site-ul?",
          a: "Un site de prezentare sau de campanie e gata de obicei în 2–4 săptămâni, în funcție de conținut. O platformă cu hartă 3D, prezentare cu voce și PDF-uri automate se construiește în etape, iar primele pagini pot fi publicate repede.",
        },
        {
          q: "Ce este Atlasul economic?",
          a: "O hartă 3D interactivă a județului, construită pe date publice (INS, planul de amenajare a teritoriului, OpenStreetMap), care arată fiecare localitate, proiectele care o ating și ce câștigă oamenii din ele, de exemplu minutele economisite cu un drum nou. Este un concept propriu Imperial Media.",
        },
        {
          q: "Echipa poate actualiza singură proiectele?",
          a: "Da. Dintr-un panou protejat, echipa bifează și completează proiectele (inclusiv din acte PDF sau linkuri, citite automat) și le publică dintr-un buton. Site-ul, harta și PDF-urile se refac automat.",
        },
        {
          q: "Cât costă un site pentru o persoană publică sau o instituție?",
          a: "Depinde de funcționalități: un site de prezentare cu proiecte pornește de la prețul unui site de prezentare, iar harta 3D, prezentarea cu voce, PDF-urile automate și panoul se adaugă după nevoi. Primești o estimare clară, gratuită, în 24 de ore.",
        },
        {
          q: "Merge bine pe telefon?",
          a: "Da. Harta, paginile de proiect și prezentarea sunt gândite pentru telefon, iar linkurile de distribuit deschid direct comuna sau proiectul trimis pe WhatsApp sau Facebook.",
        },
        {
          q: "Site-ul va fi găsit în Google și citat de AI?",
          a: "Da. Fiecare site este optimizat SEO și pregătit pentru motoarele AI (ChatGPT, Gemini, Claude, Perplexity): date structurate, sitemap, llms.txt, acces pentru roboții AI și conținut care răspunde direct la întrebări.",
        },
        {
          q: "Lucrați cu politicieni din orice partid? Păstrați confidențialitatea?",
          a: "Da. Lucrăm cu persoane publice din orice partid, iar ce discutăm și materialele din lucru rămân confidențiale. În portofoliu arătăm un proiect doar cu acordul clientului.",
        },
        {
          q: "Lucrați și în afara Botoșaniului?",
          a: "Da. Suntem o firmă din Botoșani și lucrăm cu persoane publice, primării și instituții din toată România, online — prin estimare și brief pe site.",
        },
      ]}
      ctaLabel="Primește o estimare gratuită"
      ctaHref="/estimare"
      secondaryLabel="Vezi studiul de caz"
      secondaryHref={STUDIU}
      related={[
        { href: STUDIU, label: "Studiu de caz: Atlas economic 3D" },
        { href: "/creare-site-prezentare", label: "Creare site de prezentare" },
        { href: "/optimizare-seo", label: "Optimizare SEO + vizibilitate AI" },
        { href: "/proiecte", label: "Portofoliu complet" },
      ]}
    />
  );
}
