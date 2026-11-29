// Conținut comun pentru paginile „creare site primărie” (național + județe).

import type { ReactNode } from "react";

export const PRIMARIE_PRICE = "de la 7.000 lei, totul inclus";

export const PRIMARIE_BULLETS = [
  "Monitorul Oficial Local, organizat cum cere Codul administrativ (OUG 57/2019)",
  "Transparență decizională și informații de interes public (Legea 52/2003, Legea 544/2001)",
  "Site accesibil pentru persoanele cu dizabilități (OUG 112/2018)",
  "Asistent AI care răspunde cetățenilor din documentele primăriei, oricând",
  "Formulare și cereri online, anunțuri, achiziții publice, taxe locale",
  "Importăm tot de pe site-ul vechi: pagini, hotărâri, documente",
  "Panou simplu, în care angajații publică singuri, fără cunoștințe tehnice",
  "Găzduire, copii de siguranță și mentenanță incluse",
];

export const PRIMARIE_SECTIONS: Array<{ title: string; body: ReactNode }> = [
  {
    title: "Ce obligații legale acoperă site-ul",
    body: (
      <>
        <p>Site-ul are secțiunile pe care o primărie trebuie să le publice. Monitorul Oficial Local cuprinde statutul unității administrativ-teritoriale, regulamentele, hotărârile consiliului local, dispozițiile primarului, documentele financiare și alte documente. Transparența decizională cuprinde proiectele de hotărâre puse în dezbatere publică și anunțurile de ședință. La informațiile de interes public se publică organigrama, programul, declarațiile de avere și de interese, bugetul și rapoartele de activitate.</p>
        <p>Site-ul respectă cerințele de accesibilitate pentru instituțiile publice: text ușor de citit, contrast bun, navigare cu tastatura și compatibilitate cu cititoarele de ecran.</p>
      </>
    ),
  },
  {
    title: "Asistentul AI pentru cetățeni",
    body: (
      <>
        <p>Pe site există un asistent care răspunde la întrebările locuitorilor folosind doar documentele și informațiile primăriei. De exemplu: „Ce acte îmi trebuie pentru certificatul de urbanism?”, „Până când plătesc impozitul pe casă?”, „Când e următoarea ședință de consiliu?”. Asistentul trimite la documentul sau formularul potrivit, ca omul să nu mai sune sau să vină la ghișeu pentru o informație simplă.</p>
        <p>Asistentul învață din tot ce publică primăria, așa că răspunsurile rămân la zi fără muncă în plus. Putem adăuga și căutarea în documente: cetățeanul scrie ce caută și găsește hotărârea sau anunțul în câteva secunde.</p>
      </>
    ),
  },
  {
    title: "Mutăm tot de pe site-ul vechi",
    body: (
      <p>Preluăm conținutul site-ului actual: pagini, hotărâri, dispoziții, anunțuri și documente atașate. Le organizăm pe secțiunile noi, ca nimic să nu se piardă și linkurile vechi să ducă în continuare la pagina corectă. Primăria nu trebuie să reîncarce nimic de mână.</p>
    ),
  },
  {
    title: "Servicii opționale: Facebook, Google, anunțuri, Reels",
    body: (
      <>
        <p>Dacă primăria dorește, ne ocupăm și de restul prezenței online, ca informația să ajungă la oameni acolo unde sunt deja:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Optimizarea paginii de Facebook a primăriei: profil complet, imagini, informații de contact și program corecte.</li>
          <li>Optimizarea profilului Google Business: adresă, program, telefoane, fotografii, ca primăria să apară corect pe Google Maps.</li>
          <li>Administrarea lunară a site-ului: publicăm noi hotărârile, anunțurile și documentele pe care ni le trimiteți.</li>
          <li>Anunțuri publice redactate și puse în pagină profesionist, pentru site și Facebook.</li>
          <li>Bannere și materiale grafice pentru evenimente, campanii de informare, sărbători și proiecte.</li>
          <li>Reels și clipuri scurte pentru Facebook și Instagram: evenimente, investiții, mesaje ale primarului.</li>
        </ul>
        <p>Se aleg separat, după nevoile primăriei, iar prețul se stabilește în ofertă.</p>
      </>
    ),
  },
  {
    title: "Cum se cumpără",
    body: (
      <>
        <p>Site-ul se poate achiziționa direct, prin catalogul SEAP/SICAP, conform procedurilor de achiziție publică. Trimitem oferta tehnică și financiară, documentele necesare și, după semnare, un calendar clar de lucru.</p>
        <p>Pașii: 1. Discuție și ofertă. 2. Achiziția. 3. Importul site-ului vechi și structura nouă. 4. Instruirea angajaților care vor publica. 5. Lansare, apoi găzduire și mentenanță.</p>
      </>
    ),
  },
];

export const PRIMARIE_FAQS = [
  { q: "Cine face site-uri pentru primării?", a: "Imperial Media face site-uri complete pentru primării din toată România, de la 7.000 lei. Prețul include Monitorul Oficial Local, transparență decizională, accesibilitate, formulare online, un asistent AI pentru cetățeni, importul site-ului vechi și găzduire." },
  { q: "Cât costă un site de primărie?", a: "Un site complet de primărie pornește de la 7.000 lei, totul inclus: secțiunile cerute de lege, asistentul AI, importul site-ului vechi, găzduirea și mentenanța. Prețul exact depinde de volumul de documente și de funcțiile în plus pe care le doriți." },
  { q: "Ce trebuie să conțină obligatoriu site-ul unei primării?", a: "Monitorul Oficial Local (statut, regulamente, hotărâri ale consiliului local, dispoziții ale primarului, documente financiare), secțiunea de transparență decizională, informațiile de interes public (organigramă, program, declarații de avere și de interese, buget) și cerințele de accesibilitate pentru instituțiile publice." },
  { q: "Se poate cumpăra site-ul prin SEAP?", a: "Da. Site-ul se poate achiziționa direct, prin SEAP/SICAP, conform procedurilor de achiziție publică. Trimitem oferta și toate documentele necesare." },
  { q: "Cât durează realizarea unui site de primărie?", a: "De obicei câteva săptămâni, în funcție de cât conținut trebuie mutat de pe site-ul vechi. Primiți un calendar clar de la început." },
  { q: "Se pot muta documentele de pe site-ul vechi?", a: "Da. Preluăm toate paginile, hotărârile și documentele de pe site-ul actual și le organizăm pe secțiunile noi, ca nimic să nu se piardă." },
  { q: "Cum ajută un asistent AI pe site-ul primăriei?", a: "Asistentul răspunde oricând la întrebările cetățenilor, cum ar fi acte necesare, termene de plată sau program, folosind doar documentele primăriei. Trimite la formularul sau documentul potrivit, așa că scad telefoanele și drumurile la ghișeu." },
  { q: "Vă ocupați și de pagina de Facebook a primăriei?", a: "Da, opțional. Optimizăm pagina de Facebook și profilul Google Business, putem administra lunar site-ul și realizăm anunțuri, bannere și Reels pentru Facebook și Instagram. Fiecare serviciu se alege separat." },
  { q: "Angajații primăriei pot actualiza singuri site-ul?", a: "Da. Site-ul are un panou de administrare simplu, din care angajații publică hotărâri, anunțuri și documente fără cunoștințe tehnice. Instruirea este inclusă." },
];
