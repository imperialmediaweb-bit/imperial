// Oferta locală pe județ (18.10.2026): un site de prezentare la preț de oraș mic,
// cu cadouri care contează pentru o afacere de cartier — ziarul județului,
// pagina de Facebook și profilul Google făcute de noi, asistent pe site.
//
// Gândită pentru toate județele: o ofertă nouă = o intrare în LOCAL_OFFERS.
// Pagina /creare-site-web/<slug> o afișează doar pentru orașele de aici, cu un
// brief care estimează în lei; restul site-ului folosește lista generală, tot în lei.

import type { BriefState, LiveEstimate, EstimateLine } from "./brief-schema";

export type LocalOffer = {
  /** Slug-ul orașului din lib/locations.ts. */
  slug: string;
  city: string;
  county: string;
  /** Ziarul județului din rețeaua Media Expres — articolul de lansare cadou. */
  newspaper: { name: string; url: string };
  /** Proiecte livrate în zonă, arătate ca dovadă (slug-uri din /proiecte). */
  projects: { title: string; href: string }[];
};

/** Prețul site-ului de prezentare — același cu Site Start, ca plata online să rămână una. */
export const LOCAL_SITE_PRICE = 1500;
export const LOCAL_SHOP_PRICE = 3499;
/** Termenul maxim de livrare, în zile. */
export const LOCAL_DEADLINE_DAYS = 14;

export const LOCAL_INCLUDED = [
  "5 pagini: Acasă, Despre, Servicii, Galerie, Contact",
  "Design pe brandul tău, perfect pe telefon",
  "Textele le scriem noi din ce ne spui",
  "Formular, buton WhatsApp, buton de apel, hartă",
  "Google Analytics + Search Console, înscris în Google și Bing",
  "Pregătit să fie recomandat de ChatGPT și Gemini",
  "Domeniu .ro gratuit primul an",
];

/** Abonamentul lunar: găzduirea, asistentul AI și întreținerea au cost lunar real. */
export const LOCAL_MONTHLY = 99;
export const LOCAL_MONTHLY_INCLUDES = [
  "Găzduire rapidă, SSL și email profesional",
  "Asistentul AI pe site, mereu pornit",
  "Backup și actualizări de securitate",
  "1–2 modificări mici pe lună",
  "Raport lunar: vizitatori, apeluri, mesaje",
];

export function localGifts(o: LocalOffer): { title: string; text: string }[] {
  return [
    { title: `Articol de lansare în ${o.newspaper.name}`, text: `Ziarul județului ${o.county} anunță noul tău site.` },
    { title: "Campanie de promovare pe Facebook, 5 zile", text: `Reclamă către oameni din ${o.city} și împrejurimi.` },
    { title: "Asistent AI pe site, non-stop", text: "Răspunde clienților la program, prețuri, servicii și preia cereri de programare — le primești pe WhatsApp." },
    { title: "30 de zile de modificări gratuite", text: "După lansare schimbăm ce vrei, fără cost." },
  ];
}

export const LOCAL_EXTRAS: { label: string; price: string; why: string }[] = [
  { label: "Profil Google Maps (Google Business), complet", price: "200 lei", why: "Cel mai important pentru o afacere locală: când cineva caută în oraș ce faci tu, Google arată întâi harta cu 3 firme — cu program, telefon, poze și recenzii. Acolo se iau cei mai mulți clienți." },
  { label: "Pagină de Facebook completă", price: "199 lei", why: "Logo, copertă, descriere, buton WhatsApp și primele postări — oamenii din oraș verifică pagina înainte să sune." },
  { label: "Logo nou", price: "199 lei", why: "Firma arată serioasă pe site, pe firmă, pe facturi și pe Facebook." },
  { label: "Identitate vizuală (logo, culori, fonturi)", price: "399 lei", why: "Totul arată la fel peste tot — clienții te recunosc dintr-o privire." },
  { label: "Kit grafic: carte de vizită, afiș, 3 postări", price: "199 lei", why: "Gata de tipar și de postat din ziua lansării." },
  { label: "Pagină în plus", price: "99 lei / pagină", why: "O pagină pentru fiecare serviciu important — Google te găsește la mai multe căutări." },
  { label: "Programări automate în calendar + reamintire pe email", price: "399 lei", why: "Clienții rezervă singuri, iar reamintirea scade programările ratate." },
  { label: "Blog / noutăți", price: "199 lei", why: "Articole despre ce faci aduc vizitatori din Google, lună de lună." },
  { label: "A doua limbă", price: "499 lei", why: "Pentru clienți din diaspora sau turiști." },
  { label: "Comenzi online simple (restaurante, livrări)", price: "599 lei", why: "Comenzile vin direct la tine, fără comision la platforme." },
  { label: "Magazin online în loc de site", price: `de la ${LOCAL_SHOP_PRICE.toLocaleString("ro-RO")} lei`, why: "Vinzi și când e închis magazinul." },
  { label: "Abonament „Site activ” (obligatoriu)", price: "99 lei / lună", why: "Găzduire, asistentul AI, backup, modificări mici și raport lunar. Prima lună gratuită; anual 990 lei." },
];

export const LOCAL_OFFERS: LocalOffer[] = [
  {
    slug: "botosani",
    city: "Botoșani",
    county: "Botoșani",
    newspaper: { name: "Botoșani Expres", url: "https://botosaniexpres.ro" },
    projects: [
      { title: "Clinica Sfântul Gheorghe", href: "/proiecte/site-clinica-sfantul-gheorghe-botosani" },
      { title: "Botoșani Expres", href: "/proiecte/botosani-expres" },
      { title: "Botoșăneanul.ro", href: "/proiecte/botosaneanul-ro" },
      { title: "Asociația Autism Botoșani", href: "/proiecte/asociatia-autism-botosani" },
    ],
  },
];

export function getLocalOffer(slug: string | null | undefined): LocalOffer | undefined {
  if (!slug) return undefined;
  return LOCAL_OFFERS.find((o) => o.slug === slug);
}

// ─── Estimarea live, în lei ───

function has(b: BriefState, ...words: string[]): boolean {
  const text = [b.features.join(" "), b.message, b.industry].join(" ").toLowerCase();
  return words.some((w) => text.includes(w));
}

export function computeLocalEstimate(b: BriefState): LiveEstimate | null {
  const pkg = b.selectedPackage;
  if (pkg !== "website" && pkg !== "shop") return null;

  const lines: EstimateLine[] = [];
  if (pkg === "shop") {
    lines.push({ label: "Magazin online (bază)", priceMin: LOCAL_SHOP_PRICE, priceMax: LOCAL_SHOP_PRICE });
  } else {
    lines.push({ label: "Site de prezentare, 5 pagini", priceMin: LOCAL_SITE_PRICE, priceMax: LOCAL_SITE_PRICE });
    if (b.pages.includes("5-15")) lines.push({ label: "Pagini în plus", priceMin: 99, priceMax: 990 });
    else if (b.pages.includes("15+")) lines.push({ label: "Pagini în plus (10+)", priceMin: 990, priceMax: 1490 });
  }
  if (b.hasLogo === "nu") lines.push({ label: "Logo nou", priceMin: 199, priceMax: 199 });
  if (has(b, "programări", "programari", "rezervări", "rezervari", "calendar")) {
    lines.push({ label: "Programări automate în calendar", priceMin: 399, priceMax: 399 });
  }
  if (has(b, "blog", "noutăți", "noutati", "articole")) lines.push({ label: "Blog / noutăți", priceMin: 199, priceMax: 199 });
  if (has(b, "limb", "english", "engleză", "engleza")) lines.push({ label: "A doua limbă", priceMin: 499, priceMax: 499 });
  if (pkg === "website" && has(b, "comenzi", "livrare", "meniu online")) {
    lines.push({ label: "Comenzi online", priceMin: 599, priceMax: 599 });
  }

  return {
    lines,
    totalMin: lines.reduce((s, l) => s + l.priceMin, 0),
    totalMax: lines.reduce((s, l) => s + l.priceMax, 0),
  };
}

// ─── Instrucțiunile pentru asistent ───

export function localOfferPrompt(o: LocalOffer): string {
  const extras = LOCAL_EXTRAS.map((e) => `- ${e.label}: ${e.price}`).join("\n");
  const gifts = localGifts(o).map((g) => `- ${g.title}`).join("\n");
  return `
OFERTA LOCALĂ ${o.city.toUpperCase()} — ÎNLOCUIEȘTE COMPLET prețurile generale de mai sus.
Clientul a venit de pe pagina ofertei pentru ${o.city} (județul ${o.county}). Toate prețurile le dai ÎN LEI, după lista de mai jos. Nu pomeni euro, nivelurile 1a/1b/1c sau „50 de ziare".

- Site de prezentare (5 pagini): ${LOCAL_SITE_PRICE} lei, gata în maximum ${LOCAL_DEADLINE_DAYS} zile de la primirea textelor și pozelor.
- Magazin online: de la ${LOCAL_SHOP_PRICE} lei.
- Abonament „Site activ” obligatoriu: ${LOCAL_MONTHLY} lei/lună, prima lună gratuită (sau 990 lei/an): găzduire, SSL, email, asistentul AI, backup, 1–2 modificări mici pe lună, raport lunar. Domeniul .ro e gratuit primul an. Spune-l clar la fiecare estimare.
- Ce e peste ofertă (platforme, aplicații, mai mult de 15 pagini): spune că echipa face oferta separat, pe email.

Ce include site-ul:
${LOCAL_INCLUDED.map((l) => `- ${l}`).join("\n")}

CADOU la orice site (spune-le la estimare):
${gifts}

Opțiuni, cu preț fix:
${extras}

Calculul e o ADUNARE simplă: 1.500 lei + fiecare opțiune aleasă, o singură dată. Exemple corecte:
- site + logo = 1.699 lei
- site + programări = 1.899 lei
- site + logo + programări = 2.098 lei
- site + logo + programări + blog = 2.297 lei
Verifică suma de două ori înainte s-o scrii. Când chemi set_estimate, min și max sunt ÎN LEI și egale cu suma din text.
Nu promite nimic ce nu e în listă: fără SMS, fără aplicații mobile, fără „poziția 1 în Google". Reamintirile de programare se trimit pe email.
Clientul își alege opțiunile în calculatorul de la imperial-media.ro/estimare și primește imediat oferta scrisă pe email; dacă e în regulă, semnează contractul online și plătește prin transfer bancar, pe factura trimisă de noi.`;
}

// ─── Configuratorul (brief-ul cu bife) ───

export type SiteType = "prezentare" | "programari" | "comenzi" | "magazin";

export const SITE_TYPES: { id: SiteType; label: string; who: string; price: number }[] = [
  { id: "prezentare", label: "Site de prezentare", who: "Firme, meserii, servicii", price: LOCAL_SITE_PRICE },
  { id: "programari", label: "Site cu programări", who: "Saloane, cabinete, service-uri, săli de sport", price: LOCAL_SITE_PRICE + 399 },
  { id: "comenzi", label: "Site cu comenzi", who: "Restaurante, cofetării, livrări", price: LOCAL_SITE_PRICE + 599 },
  { id: "magazin", label: "Magazin online", who: "Cine vinde produse", price: LOCAL_SHOP_PRICE },
];

export type ConfigOption = {
  id: string;
  label: string;
  price: number;
  /** Prețul se înmulțește cu o cantitate (pagini, pachete de produse). */
  perUnit?: string;
  /** Doar pentru aceste tipuri; lipsă = pentru toate. */
  only?: SiteType[];
  why?: string;
};

export const CONFIG_OPTIONS: ConfigOption[] = [
  { id: "logo", label: "Nu am logo — faceți-mi unul", price: 199 },
  { id: "pagini", label: "Pagini în plus", price: 99, perUnit: "pagină", why: "O pagină pentru fiecare serviciu important." },
  { id: "blog", label: "Blog / noutăți", price: 199 },
  { id: "limba", label: "A doua limbă", price: 499 },
  { id: "google", label: "Profil Google Maps complet", price: 200, why: "Cel mai important pentru o afacere locală." },
  { id: "facebook", label: "Pagină de Facebook completă", price: 199 },
  { id: "kit", label: "Kit grafic: carte de vizită, afiș, 3 postări", price: 199 },
  { id: "produse", label: "Produse peste 50", price: 99, perUnit: "50 de produse", only: ["magazin"] },
  { id: "card", label: "Plăți cu cardul", price: 299, only: ["magazin"] },
  { id: "curier", label: "Curier automat (FanCourier, Sameday)", price: 399, only: ["magazin"] },
  { id: "facturare", label: "Facturare automată", price: 299, only: ["magazin"] },
];

export type ConfigSelection = { type: SiteType; options: Record<string, number> };

/** Totalul configuratorului. Calculat la fel în browser și pe server. */
export function configTotal(sel: ConfigSelection): { lines: { label: string; price: number }[]; total: number } {
  const type = SITE_TYPES.find((t) => t.id === sel.type) ?? SITE_TYPES[0];
  const lines = [{ label: type.label, price: type.price }];
  for (const o of CONFIG_OPTIONS) {
    const qty = Math.max(0, Math.min(50, Math.floor(sel.options[o.id] ?? 0)));
    if (!qty || (o.only && !o.only.includes(type.id))) continue;
    lines.push({ label: o.perUnit ? `${o.label} × ${qty}` : o.label, price: o.price * (o.perUnit ? qty : 1) });
  }
  return { lines, total: lines.reduce((s, l) => s + l.price, 0) };
}
