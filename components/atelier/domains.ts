// Domeniile pe care „Fabrica live” știe să le construiască. Pozele sunt generate o singură dată
// (public/atelier/*.webp), deci un vizitator nu costă nimic.

export interface AtelierDomain {
  id: string;
  label: string;
  /** Cuvinte după care recunoaștem domeniul în ce scrie vizitatorul. */
  keywords: string[];
  /** Numele pus pe machetă dacă vizitatorul nu scrie unul. */
  sampleName: string;
  image: string;
  imageAlt: string;
  accent: string;
  /** Fundalul machetei: deschis sau închis, după domeniu. */
  surface: "light" | "dark";
  headline: string;
  cta: string;
  features: [string, string, string];
}

export const DOMAINS: AtelierDomain[] = [
  {
    id: "pizzerie",
    label: "Pizzerie",
    keywords: ["pizza", "pizzer", "restaurant", "trattoria", "bistro"],
    sampleName: "Forno Botoșani",
    image: "/atelier/pizzerie.webp",
    imageAlt: "Mâinile unui pizzaiolo întind aluatul lângă cuptorul cu lemne",
    accent: "#C8452C",
    surface: "light",
    headline: "Pizza la cuptor cu lemne, ca la Napoli.",
    cta: "Comandă acum",
    features: ["Meniu cu prețuri", "Comandă online", "Livrare în oraș"],
  },
  {
    id: "salon",
    label: "Salon",
    keywords: ["salon", "beauty", "machiaj", "make", "coafur", "unghii", "manichiur", "cosmetic", "frumus"],
    sampleName: "Studio Aria",
    image: "/atelier/salon.webp",
    imageAlt: "Un artist de machiaj aplică fard cu o pensulă moale",
    accent: "#B5677A",
    surface: "light",
    headline: "Te pregătim pentru ziua ta cea mai frumoasă.",
    cta: "Programează-te",
    features: ["Programare online", "Prețuri pe servicii", "Galerie înainte / după"],
  },
  {
    id: "cafenea",
    label: "Cafenea",
    keywords: ["cafe", "cafea", "coffee", "espresso", "patiser", "cofet", "ceai"],
    sampleName: "Boabe & Co",
    image: "/atelier/cafenea.webp",
    imageAlt: "Un barista toarnă latte art într-o ceașcă de ceramică",
    accent: "#8A5A3C",
    surface: "light",
    headline: "Cafea de specialitate, prăjită săptămânal.",
    cta: "Rezervă o masă",
    features: ["Meniu de sezon", "Rezervare masă", "Comandă la pachet"],
  },
  {
    id: "stomatologie",
    label: "Stomatologie",
    keywords: ["dent", "stomat", "clinic", "medic", "cabinet", "ortodont", "implant"],
    sampleName: "Clinica Zâmbet",
    image: "/atelier/stomatologie.webp",
    imageAlt: "Un cabinet stomatologic luminos, cu o plantă la fereastră",
    accent: "#2F7F86",
    surface: "light",
    headline: "Tratamente fără grabă, explicate pe înțeles.",
    cta: "Programează o consultație",
    features: ["Programare online", "Medici și specializări", "Prețuri orientative"],
  },
  {
    id: "service",
    label: "Service auto",
    keywords: ["service", "auto", "mașin", "masin", "vulcaniz", "mecanic", "itp", "garaj"],
    sampleName: "Garaj Nord",
    image: "/atelier/service.webp",
    imageAlt: "Un mecanic strânge prezoanele unei roți pe elevator",
    accent: "#D9822B",
    surface: "dark",
    headline: "Revizie, ITP și vulcanizare, cu programare.",
    cta: "Programează mașina",
    features: ["Programare pe oră", "Ofertă pe loc", "Istoricul mașinii"],
  },
  {
    id: "pensiune",
    label: "Pensiune",
    keywords: ["pensiun", "cazare", "cabana", "cabană", "hotel", "turism", "vila", "vilă", "munte"],
    sampleName: "Casa din Brazi",
    image: "/atelier/pensiune.webp",
    imageAlt: "Terasa unei pensiuni de lemn cu vedere spre Carpați la apus",
    accent: "#4E6B3A",
    surface: "dark",
    headline: "Dimineți cu ceață peste brazi. Seri la foc.",
    cta: "Verifică disponibilitatea",
    features: ["Camere și prețuri", "Rezervare directă", "Traseu pe hartă"],
  },
];

/** Recunoaște domeniul din ce a scris vizitatorul; null dacă nu se potrivește nimic. */
export function matchDomain(text: string): AtelierDomain | null {
  const t = text.toLowerCase();
  return DOMAINS.find((d) => d.keywords.some((k) => t.includes(k))) ?? null;
}

/** Numele afacerii pentru machetă: ce a scris vizitatorul, curățat, sau numele de exemplu. */
export function businessName(text: string, domain: AtelierDomain): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length < 3 || clean.toLowerCase() === domain.label.toLowerCase()) return domain.sampleName;
  return clean.length > 28 ? `${clean.slice(0, 27)}…` : clean.charAt(0).toUpperCase() + clean.slice(1);
}
