// Landing „creare pagină Facebook / Google Business pentru firme” — Pachetul Start Online.

import type { Metadata } from "next";
import { ServiceLanding } from "@/components/ServiceLanding";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creare pagină Facebook și Google Business pentru firme — 500 lei, cu logo inclus",
  description:
    "Pagină de Facebook pentru firmă și profil Google Business create profesionist, cu logo simplu inclus: 500 lei. Separat: Facebook 350 lei, Google Business 200 lei, optimizare pagină existentă 200 lei.",
  alternates: { canonical: `${siteConfig.url}/creare-pagina-facebook-google-business` },
};

export default function FacebookGooglePage() {
  return (
    <ServiceLanding
      slug="creare-pagina-facebook-google-business"
      chip="📍 Facebook + Google Business"
      h1={<>Pagină de Facebook și <span className="text-gradient">Google Business</span> pentru firma ta</>}
      h1Plain="Creare pagină Facebook și profil Google Business pentru firme"
      intro="Imperial Media creează pentru firme pagina de Facebook și profilul Google Business, cu logo simplu inclus, la 500 lei. Ca să te găsească oamenii pe Google Maps și pe Facebook, configurăm complet profilurile: date de contact, program, servicii, fotografii și descriere scrisă ca să apari în căutări. Le poți comanda și separat: Facebook 350 lei, Google Business 200 lei, iar optimizarea unei pagini existente costă 200 lei."
      priceText="500 lei, cu logo inclus"
      bullets={[
        "Pagină de Facebook pentru firmă, completă și arătoasă",
        "Profil Google Business, ca să apari pe Google Maps și în căutările locale",
        "Logo simplu inclus în pachet",
        "Descriere, servicii, program și date de contact scrise corect",
        "Imagini de copertă și profil potrivite firmei",
        "Ideal pentru firmele care nu au încă site",
      ]}
      sections={[
        {
          title: "Ce primești",
          body: (
            <>
              <p>Pe <strong>Facebook</strong> facem pagina de firmă: nume, categorie, descriere, servicii, program, buton de contact sau WhatsApp, imagine de profil și copertă. Primești acces de administrator, iar pagina rămâne a ta.</p>
              <p>Pe <strong>Google Business</strong> facem profilul firmei: adresă sau zonă deservită, telefon, program, categorii, servicii, fotografii și descriere. Profilul trebuie verificat de Google, iar noi te ghidăm prin verificare. Astfel apari pe Google Maps când cineva caută ce faci tu în zona ta.</p>
            </>
          ),
        },
        {
          title: "Prețuri",
          body: (
            <>
              <p><strong>Pachet Start Online: 500 lei</strong> (Facebook + Google Business + logo simplu).</p>
              <p>Separat: pagină de Facebook 350 lei, profil Google Business 200 lei, optimizarea unei pagini sau a unui profil existent 200 lei.</p>
            </>
          ),
        },
        {
          title: "Și apoi?",
          body: (
            <p>Pagina de Facebook și profilul Google sunt primul pas. Când vrei mai mult, un site de prezentare pornește de la 1.500 lei, construit de la zero, fără șabloane.</p>
          ),
        },
      ]}
      faqs={[
        { q: "Cum îmi fac pagină de Facebook pentru firmă?", a: "Poți să o faci singur din contul personal de Facebook, dar ca să arate profesionist și să fie completă e nevoie de timp. Imperial Media o face pentru tine, cu logo, copertă, descriere și date de contact, la 350 lei sau 500 lei împreună cu profilul Google Business." },
        { q: "Cum apar pe Google Maps cu firma mea?", a: "Prin profilul Google Business. Îl creăm complet (adresă sau zonă, program, telefon, servicii, fotografii) și te ghidăm la verificarea cerută de Google. Costă 200 lei separat sau intră în pachetul de 500 lei." },
        { q: "Cât costă o pagină de Facebook și Google Business pentru firmă?", a: "500 lei pentru amândouă, cu logo simplu inclus. Separat: Facebook 350 lei, Google Business 200 lei, iar optimizarea unei pagini existente 200 lei." },
        { q: "Ce e mai bine întâi, site sau pagină de Facebook?", a: "Dacă bugetul e mic, începe cu Facebook și Google Business, ca să te găsească oamenii repede. Un site îți aduce încredere și clienți din căutările Google, iar Imperial Media face site-uri de prezentare de la 1.500 lei." },
        { q: "Ale cui rămân pagina și profilul?", a: "Ale tale. Primești acces de administrator la amândouă." },
      ]}
      ctaLabel="Comandă pachetul"
      ctaHref="/contact"
      secondaryLabel={`Sună: ${siteConfig.phone}`}
      secondaryHref={`tel:${siteConfig.phoneRaw}`}
      related={[
        { href: "/creare-site-prezentare", label: "Site de prezentare, de la 1.500 lei" },
        { href: "/site-start", label: "Site Start" },
        { href: "/optimizare-seo", label: "Optimizare SEO" },
        { href: "/pret-creare-site", label: "Cât costă un site" },
      ]}
    />
  );
}
