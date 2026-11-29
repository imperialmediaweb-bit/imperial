// Landing național „dezvoltare web / aplicații web la comandă / programare”.

import type { Metadata } from "next";
import Link from "next/link";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dezvoltare web și aplicații web la comandă — firmă de programare din România",
  description:
    "Dezvoltare web la comandă: aplicații web, platforme SaaS, marketplace-uri, CRM și integrări, construite de la zero. Firmă de programare din Botoșani, lucrăm cu clienți din toată România. Estimare gratuită.",
  alternates: { canonical: `${siteConfig.url}/dezvoltare-web` },
};

export default function DezvoltareWebPage() {
  return (
    <ServiceLanding
      slug="dezvoltare-web"
      chip="💻 Dezvoltare web"
      h1={<>Dezvoltare web și <span className="text-gradient">aplicații la comandă</span></>}
      h1Plain="Dezvoltare web și aplicații web la comandă"
      intro="Imperial Media este o firmă de dezvoltare web din Botoșani care construiește de la zero aplicații web, platforme SaaS, marketplace-uri, sisteme de facturare și CRM pentru firme din toată România. Pornim de la problema ta, nu de la un șablon, și livrăm pe etape, cu o versiune funcțională pe care o poți testa devreme."
      priceText="aplicații web de la 17.500 lei"
      bullets={[
        "Aplicații web și platforme SaaS construite de la zero",
        "Marketplace-uri, CRM, facturare, rezervări, portaluri pentru clienți",
        "Integrări: plăți cu cardul, curieri, facturare, e-mail, AI",
        "Livrare pe etape, cu o primă versiune testabilă devreme",
        "Codul și datele rămân ale tale",
        "Găzduire, mentenanță și dezvoltare continuă după lansare",
      ]}
      sections={[
        {
          title: "Ce fel de aplicații construim",
          body: (
            <>
              <p>Am construit marketplace-ul <Link href="/proiecte/nexit-marketplace" className="text-brand-orange underline underline-offset-2">Nexit</Link>, aplicația de facturare <Link href="/proiecte/invofyx-facturare" className="text-brand-orange underline underline-offset-2">Invofyx</Link>, platforma de cursuri <Link href="/proiecte/coursbit-cursuri" className="text-brand-orange underline underline-offset-2">Coursbit</Link> și generatorul de fișe și teste <Link href="/proiecte/edulynk-fise-teste" className="text-brand-orange underline underline-offset-2">Edulynk</Link>. Toate sunt aplicații complete, cu conturi de utilizator, plăți și panou de administrare.</p>
              <p>Pentru firme facem și instrumente interne: programări, gestiune de comenzi, rapoarte, portaluri pentru clienți sau automatizări care elimină munca repetitivă.</p>
            </>
          ),
        },
        {
          title: "Cum lucrăm",
          body: (
            <>
              <p>1. Discuție și estimare gratuită. 2. Specificație scurtă, cu ce intră în prima versiune. 3. Dezvoltare pe etape, cu acces la versiunea de test. 4. Lansare, apoi mentenanță și funcții noi pe măsură ce afacerea crește.</p>
            </>
          ),
        },
      ]}
      faqs={[
        { q: "Cât costă o aplicație web la comandă?", a: "Aplicațiile web pornesc de la 17.500 lei. Prețul exact depinde de funcții: conturi de utilizator, plăți, integrări, panou de administrare. Primești estimarea gratuit, după o discuție scurtă." },
        { q: "Cât durează dezvoltarea unei aplicații web?", a: "O primă versiune funcțională e gata de obicei în câteva săptămâni; aplicația completă depinde de numărul de funcții. Lucrăm pe etape, ca să poți testa devreme." },
        { q: "Lucrați și cu firme din afara Botoșaniului?", a: "Da. Avem sediul în Botoșani, dar lucrăm online cu firme din toată România și din diaspora." },
        { q: "Ale cui sunt codul și datele?", a: "Ale tale. La final primești acces complet la cod și la date." },
      ]}
      ctaLabel="Cere estimare gratuită"
      ctaHref="/brief"
      related={[
        { href: "/dezvoltare-aplicatii-mobile", label: "Dezvoltare aplicații mobile" },
        { href: "/creare-extensii-browser", label: "Creare extensii browser" },
        { href: "/creare-site-web", label: "Creare site web" },
        { href: "/creare-magazin-online", label: "Creare magazin online" },
        { href: "/pret-creare-site", label: "Cât costă un site" },
      ]}
    />
  );
}
