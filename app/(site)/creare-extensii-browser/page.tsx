// Landing național „creare extensii Chrome / browser la comandă”.

import type { Metadata } from "next";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creare extensii Chrome și browser la comandă — dezvoltare extensii",
  description:
    "Dezvoltăm extensii Chrome, Edge și Firefox la comandă: automatizări, extragere de date, integrare cu aplicațiile firmei, unelte cu AI. Publicare în Chrome Web Store. Estimare gratuită.",
  alternates: { canonical: `${siteConfig.url}/creare-extensii-browser` },
};

export default function ExtensiiPage() {
  return (
    <ServiceLanding
      slug="creare-extensii-browser"
      chip="🧩 Extensii browser"
      h1={<>Creare <span className="text-gradient">extensii Chrome</span> și browser la comandă</>}
      h1Plain="Creare extensii Chrome și browser la comandă"
      intro="Imperial Media dezvoltă extensii la comandă pentru Chrome, Edge și Firefox: unelte care automatizează munca repetitivă din browser, extrag date din pagini, se leagă de aplicațiile firmei sau adaugă funcții cu AI. Ne ocupăm și de publicarea în Chrome Web Store."
      priceText="estimare gratuită, preț fix"
      bullets={[
        "Extensii pentru Chrome, Edge și Firefox",
        "Automatizări, completare formulare, extragere de date",
        "Integrare cu CRM-ul, facturarea sau aplicațiile firmei",
        "Funcții cu AI direct în browser",
        "Publicare în Chrome Web Store",
        "Actualizări când se schimbă paginile sau browserul",
      ]}
      sections={[
        {
          title: "Când merită o extensie",
          body: (
            <>
              <p>Când echipa ta repetă aceiași pași în browser zi de zi (copiază date dintr-un site în altul, completează formulare, verifică prețuri), o extensie poate face asta automat. E mai ieftină decât o aplicație întreagă și se instalează în câteva secunde.</p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Cât costă o extensie Chrome la comandă?", a: "Depinde de ce trebuie să facă extensia. Primești estimarea gratuit, cu preț fix." },
        { q: "Publicați extensia în Chrome Web Store?", a: "Da. O putem publica public sau doar pentru echipa ta." },
        { q: "Funcționează și în Edge sau Firefox?", a: "Da, construim extensiile astfel încât să meargă și în Edge și Firefox." },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      related={[
        { href: "/dezvoltare-web", label: "Dezvoltare web" },
        { href: "/dezvoltare-aplicatii-mobile", label: "Aplicații mobile" },
      ]}
    />
  );
}
