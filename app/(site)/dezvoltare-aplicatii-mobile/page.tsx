// Landing național „dezvoltare aplicații mobile (Android și iPhone)”.

import type { Metadata } from "next";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dezvoltare aplicații mobile Android și iPhone — la comandă, în România",
  description:
    "Dezvoltare aplicații mobile pentru Android și iPhone: aplicații pentru clienți, rezervări, comenzi, fidelizare și instrumente interne. Firmă din Botoșani, lucrăm cu toată România. Estimare gratuită.",
  alternates: { canonical: `${siteConfig.url}/dezvoltare-aplicatii-mobile` },
};

export default function AplicatiiMobilePage() {
  return (
    <ServiceLanding
      slug="dezvoltare-aplicatii-mobile"
      chip="📱 Aplicații mobile"
      h1={<>Dezvoltare <span className="text-gradient">aplicații mobile</span> Android și iPhone</>}
      h1Plain="Dezvoltare aplicații mobile Android și iPhone"
      intro="Imperial Media dezvoltă aplicații mobile pentru Android și iPhone, la comandă: aplicații pentru clienții tăi (comenzi, rezervări, fidelizare, notificări) sau instrumente interne pentru echipă. Pentru multe firme recomandăm întâi o aplicație web care se instalează pe telefon ca o aplicație obișnuită: e mai ieftină, gata mai repede și nu depinde de aprobarea magazinelor de aplicații."
      priceText="estimare gratuită, preț fix pe etape"
      bullets={[
        "Aplicații Android și iPhone, publicate în Google Play și App Store",
        "Sau aplicație web instalabilă pe telefon, fără magazine de aplicații",
        "Comenzi, rezervări, fidelizare, notificări, plăți",
        "Panou de administrare pentru tine",
        "Integrare cu site-ul și cu sistemele pe care le folosești",
        "Mentenanță și actualizări după lansare",
      ]}
      sections={[
        {
          title: "Aplicație nativă sau aplicație web instalabilă?",
          body: (
            <>
              <p>Dacă ai nevoie de funcții speciale ale telefonului sau vrei neapărat să fii în magazinele de aplicații, facem aplicație nativă. Dacă vrei ca clienții să comande, să rezerve sau să primească notificări, o aplicație web instalabilă face același lucru, costă mai puțin și se actualizează instant pentru toți.</p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Cât costă o aplicație mobilă?", a: "Depinde de funcții și de varianta aleasă (nativă sau web instalabilă). Primești estimarea gratuit, cu preț fix pe etape." },
        { q: "Publicați aplicația în Google Play și App Store?", a: "Da, ne ocupăm de publicare. Conturile de dezvoltator sunt pe numele firmei tale." },
        { q: "Lucrați cu firme din toată țara?", a: "Da. Avem sediul în Botoșani și lucrăm online cu clienți din toată România." },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      related={[
        { href: "/dezvoltare-web", label: "Dezvoltare web" },
        { href: "/creare-extensii-browser", label: "Creare extensii browser" },
        { href: "/creare-site-web", label: "Creare site web" },
      ]}
    />
  );
}
