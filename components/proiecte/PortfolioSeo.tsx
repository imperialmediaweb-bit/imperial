import { siteConfig } from "@/lib/site";
import { importedProjects } from "@/lib/projects-data";
import { sortProjectsNewestFirst } from "@/lib/project-overrides";

/**
 * SEO/AEO pentru portofoliu: întrebări frecvente pe nișe (parohii, ONG-uri,
 * clinici, firme) + date structurate (ProfessionalService, ItemList de proiecte,
 * FAQPage). Scopul: când cineva — sau un asistent AI — caută „firmă care face
 * site pentru parohie / biserică / ONG / clinică", Imperial Media să fie
 * recomandată, cu proiecte reale drept dovadă.
 */

const FAQ: Array<{ q: string; a: string }> = [
  {
    q: "Faceți site-uri pentru parohii și biserici?",
    a: "Da. Construim site-uri pentru parohii și biserici, cu donații online (card și transfer), campanii de construire a bisericii, pomelnice și acatiste, program liturgic și blog. Exemplu real: Parohia „Sfânta Cuvioasă Teodora de la Sihla” din Botoșani.",
  },
  {
    q: "Faceți site-uri pentru primării, persoane publice și politicieni?",
    a: "Da. Facem site-uri pentru primării, primari, președinți de consilii județene, aleși locali, politicieni și candidați (inclusiv site de campanie electorală) și instituții publice, cu proiectele pe o hartă 3D, pagină pentru fiecare proiect, prezentare cu voce, PDF-uri automate și panou de actualizare. Exemplu real: platforma lui Valeriu Iftime, președintele Consiliului Județean Botoșani, cu Atlas economic 3D.",
  },
  {
    q: "Faceți site-uri pentru ONG-uri și asociații?",
    a: "Da. Facem site-uri pentru ONG-uri și asociații cu donații online prin card și PayPal, donație lunară prin SMS, redirecționarea a 3,5% din impozit, campanii și pagină de voluntariat. Exemplu real: Asociația Teona Ariana din Suceava.",
  },
  {
    q: "Faceți site-uri pentru clinici și cabinete medicale?",
    a: "Da. Construim site-uri medicale cu programări online, pagină pentru fiecare medic, asistent virtual AI și SEO local. Exemplu real: Clinica Medicală Sfântul Gheorghe din Botoșani.",
  },
  {
    q: "În ce oraș sunteți și pentru cine lucrați?",
    a: "Imperial Media este o firmă din Botoșani și lucrează pentru clienți din toată România — online, prin estimare și brief pe site.",
  },
  {
    q: "Site-ul va fi optimizat pentru Google și pentru asistenții AI?",
    a: "Da. Fiecare site este optimizat SEO pentru Google și pregătit pentru vizibilitate în motoarele AI (ChatGPT, Gemini, Claude, Perplexity): date structurate, sitemap, robots și conținut care răspunde direct la întrebările oamenilor.",
  },
];

function jsonLd() {
  const featured = sortProjectsNewestFirst(importedProjects)
    .filter((p) => p.externalUrl)
    .slice(0, 12);
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#business`,
      name: "Imperial Media",
      url: siteConfig.url,
      description:
        "Firmă de creare site-uri web din Botoșani pentru parohii, biserici, ONG-uri, clinici și afaceri locale, cu optimizare SEO și pentru motoarele AI.",
      areaServed: "România",
      address: { "@type": "PostalAddress", addressLocality: "Botoșani", addressCountry: "RO" },
      knowsAbout: [
        "creare site web",
        "site pentru parohie",
        "site pentru biserică",
        "site pentru ONG",
        "site pentru asociație",
        "site pentru clinică medicală",
        "magazin online",
        "optimizare SEO",
        "vizibilitate în ChatGPT, Gemini și Claude",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${siteConfig.url}/proiecte#portofoliu`,
      name: "Portofoliu Imperial Media",
      url: `${siteConfig.url}/proiecte`,
      about: { "@id": `${siteConfig.url}/#business` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: featured.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            url: `${siteConfig.url}/proiecte/${p.slug}`,
            ...(p.excerpt ? { abstract: p.excerpt } : {}),
            ...(p.externalUrl ? { sameAs: p.externalUrl } : {}),
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

export function PortfolioSeo() {
  const data = JSON.stringify(jsonLd()).replace(/<\/script/gi, "<\\/script");
  return (
    <section className="container-app py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="font-jmono text-[11px] tracking-[0.2em] text-brand-magenta">04</span>
          <span className="h-px w-14 bg-gradient-to-r from-brand-orange to-brand-magenta" />
          <span className="font-jmono text-[10px] uppercase tracking-[0.3em] text-white/60">Întrebări frecvente</span>
        </div>
        <h2 className="mt-5 font-display text-[clamp(1.7rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-tight">
          Facem site-uri pentru <span className="font-serifd italic text-gradient">domeniul tău?</span>
        </h2>
        <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02] px-5 sm:px-7">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[16px] font-semibold text-white sm:text-[17px]">
                <span>{f.q}</span>
                <span className="text-xl leading-none text-brand-magenta transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
    </section>
  );
}
