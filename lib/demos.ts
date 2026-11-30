// Demo-uri generale (/demo/<domeniu>): firme INVENTATE, ca Bogdan să arate pe teren
// cum ar arăta site-ul unei afaceri din domeniul respectiv. Prețurile sunt de exemplu.
// Nicio recenzie sau cifră inventată: locul lor e marcat ca atare.

export type DemoTheme = {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string; // textul de pe butonul în culoarea accent
  dark: boolean;
  serif: boolean; // titluri cu font serif
};

export type DemoItem = { name: string; desc?: string; price: string };

export type Demo = {
  slug: string;
  domain: string; // „Restaurant”
  name: string; // numele inventat
  tagline: string;
  intro: string;
  theme: DemoTheme;
  hero: string;
  logo?: string; // doar la demo-urile personalizate
  listFromPhotos?: boolean; // serviciile au fost citite de pe afișele firmei
  gallery: string[];
  highlights: { title: string; text: string }[];
  listTitle: string; // „Meniu”, „Servicii și prețuri”
  list: { group: string; items: DemoItem[] }[];
  team?: { role: string; text: string }[];
  form: {
    kind: "rezervare" | "programare" | "oferta";
    title: string;
    cta: string;
    options: string[]; // ce alege clientul la pasul 1
    askDate: boolean;
    extraLabel?: string; // câmp text la ultimul pas (ex. „Descrie lucrarea”)
  };
  hours: string[];
  areas?: string[]; // zone deservite (construcții)
};

const img = (d: string, n: number) => `/demo/${d}/${n}.jpg`;

export const DEMOS: Demo[] = [
  {
    slug: "restaurant",
    domain: "Restaurant",
    name: "Bistro Central",
    tagline: "Bucătărie de casă, gătită în fiecare zi",
    intro: "Prânzul zilei, pizza din cuptor și preparate la grătar, în centrul orașului. Rezervi masa în 30 de secunde, direct de pe telefon.",
    theme: { bg: "#17120e", surface: "#221a14", text: "#f6efe6", muted: "#c9b8a4", accent: "#d9a45b", accentText: "#1a120a", dark: true, serif: true },
    hero: img("restaurant", 1),
    gallery: [img("restaurant", 2), img("restaurant", 3), img("restaurant", 4), img("restaurant", 5)],
    highlights: [
      { title: "Meniul zilei", text: "Supă, fel principal și desert, schimbat zilnic și afișat aici." },
      { title: "Rezervare online", text: "Clientul alege ziua, ora și câte persoane vin; tu primești cererea pe telefon." },
      { title: "Livrare și la pachet", text: "Comenzi direct de pe site, fără comisionul platformelor." },
    ],
    listTitle: "Meniu",
    list: [
      { group: "Pizza", items: [
        { name: "Pizza Casei", desc: "sos de roșii, mozzarella, șuncă, ciuperci", price: "38 lei" },
        { name: "Pizza Quattro Formaggi", desc: "patru brânzeturi, busuioc", price: "42 lei" },
      ] },
      { group: "Feluri principale", items: [
        { name: "Ceafă de porc la grătar", desc: "cu cartofi țărănești și salată", price: "45 lei" },
        { name: "Piept de pui cu legume", desc: "la tigaie, cu sos de smântână", price: "39 lei" },
      ] },
      { group: "Desert", items: [
        { name: "Papanași cu smântână și dulceață", price: "24 lei" },
        { name: "Clătite cu ciocolată", price: "19 lei" },
      ] },
    ],
    form: { kind: "rezervare", title: "Rezervă o masă", cta: "Trimite rezervarea", options: ["2 persoane", "4 persoane", "6 persoane", "Grup mare / eveniment"], askDate: true },
    hours: ["Luni – Vineri: 10:00 – 22:00", "Sâmbătă – Duminică: 12:00 – 23:00"],
  },
  {
    slug: "salon",
    domain: "Salon",
    name: "Studio Aura",
    tagline: "Coafură, culoare și îngrijire, fără grabă",
    intro: "Programează-te online la stilistul preferat, vezi prețurile înainte și primești reamintire cu o zi înainte.",
    theme: { bg: "#fbf6f3", surface: "#ffffff", text: "#2b1d22", muted: "#7a6168", accent: "#b0577a", accentText: "#ffffff", dark: false, serif: true },
    hero: img("salon", 1),
    gallery: [img("salon", 2), img("salon", 3), img("salon", 4)],
    highlights: [
      { title: "Programare online", text: "Clientul alege serviciul, ziua și ora libere, 24 din 24." },
      { title: "Prețuri la vedere", text: "Fără surprize: fiecare serviciu cu prețul și durata lui." },
      { title: "Reamintire automată", text: "Mai puține programări ratate, mai puține telefoane." },
    ],
    listTitle: "Servicii și prețuri",
    list: [
      { group: "Coafură", items: [
        { name: "Tuns + coafat", desc: "45 min", price: "80 lei" },
        { name: "Vopsit rădăcină", desc: "90 min", price: "150 lei" },
        { name: "Balayage", desc: "3 ore", price: "350 lei" },
      ] },
      { group: "Frizerie", items: [
        { name: "Tuns bărbați", desc: "30 min", price: "50 lei" },
        { name: "Tuns + aranjat barba", desc: "45 min", price: "70 lei" },
      ] },
      { group: "Unghii", items: [
        { name: "Manichiură semipermanentă", desc: "60 min", price: "90 lei" },
      ] },
    ],
    team: [
      { role: "Stilist senior", text: "Tunsori, culoare, balayage." },
      { role: "Frizer", text: "Tunsori bărbați și barbă." },
      { role: "Nail artist", text: "Manichiură și pedichiură." },
    ],
    form: { kind: "programare", title: "Programează-te", cta: "Confirmă programarea", options: ["Tuns + coafat", "Vopsit", "Balayage", "Tuns bărbați", "Manichiură"], askDate: true },
    hours: ["Luni – Vineri: 09:00 – 20:00", "Sâmbătă: 09:00 – 16:00", "Duminică: închis"],
  },
  {
    slug: "service-auto",
    domain: "Service auto",
    name: "AutoPro Service",
    tagline: "Mecanică, diagnoză și ITP, cu programare",
    intro: "Spune-ne ce are mașina și alege ora. Primești devizul înainte de reparație, fără surprize la plată.",
    theme: { bg: "#0f1115", surface: "#171a21", text: "#f2f4f7", muted: "#a3acb9", accent: "#f5b301", accentText: "#14110a", dark: true, serif: false },
    hero: img("service-auto", 3),
    gallery: [img("service-auto", 1), img("service-auto", 2), img("service-auto", 4)],
    highlights: [
      { title: "Programare la service sau ITP", text: "Clientul alege serviciul și ora; tu știi dinainte ce mașină vine." },
      { title: "Buton de sunat", text: "Un singur gest de pe telefon când mașina a rămas pe drum." },
      { title: "Deviz înainte", text: "Prețurile orientative la vedere aduc clienți care au încredere." },
    ],
    listTitle: "Servicii",
    list: [
      { group: "Întreținere", items: [
        { name: "Schimb ulei și filtre", desc: "manopera", price: "de la 120 lei" },
        { name: "Diagnoză computerizată", price: "100 lei" },
        { name: "Inspecție tehnică (ITP)", desc: "autoturism", price: "de la 150 lei" },
      ] },
      { group: "Reparații", items: [
        { name: "Plăcuțe și discuri de frână", desc: "manopera, pe punte", price: "de la 180 lei" },
        { name: "Distribuție", desc: "manopera", price: "pe deviz" },
        { name: "Climatizare: încărcare freon", price: "de la 150 lei" },
      ] },
    ],
    form: { kind: "programare", title: "Programează mașina", cta: "Trimite programarea", options: ["Revizie / schimb ulei", "Diagnoză", "ITP", "Frâne", "Altă problemă"], askDate: true, extraLabel: "Marca, modelul și ce problemă are mașina" },
    hours: ["Luni – Vineri: 08:00 – 18:00", "Sâmbătă: 08:00 – 13:00"],
  },
  {
    slug: "stomatologie",
    domain: "Cabinet stomatologic",
    name: "Dent Clinic",
    tagline: "Zâmbete sănătoase, fără grijă",
    intro: "Consultații, tratamente și implanturi, cu programare online și tarife afișate clar.",
    theme: { bg: "#f5f9fb", surface: "#ffffff", text: "#12303d", muted: "#5b7380", accent: "#1f8fb3", accentText: "#ffffff", dark: false, serif: false },
    hero: img("stomatologie", 1),
    gallery: [img("stomatologie", 4), img("stomatologie", 3), img("stomatologie", 2)],
    highlights: [
      { title: "Programare online", text: "Pacientul alege tratamentul și ora; tu primești cererea imediat." },
      { title: "Tarife la vedere", text: "Pacienții vin informați și mai liniștiți." },
      { title: "Medicii prezentați", text: "Încrederea începe de pe site, înainte de prima vizită." },
    ],
    listTitle: "Tratamente și tarife",
    list: [
      { group: "Consultații", items: [
        { name: "Consultație + plan de tratament", price: "100 lei" },
        { name: "Igienizare profesională", price: "250 lei" },
      ] },
      { group: "Tratamente", items: [
        { name: "Obturație (plombă) estetică", price: "de la 250 lei" },
        { name: "Tratament de canal", price: "de la 400 lei" },
        { name: "Implant dentar", price: "pe plan de tratament" },
      ] },
    ],
    team: [
      { role: "Medic stomatolog", text: "Tratamente și estetică dentară." },
      { role: "Medic specialist implantologie", text: "Implanturi și chirurgie." },
      { role: "Asistentă", text: "Programări și îngrijirea pacienților." },
    ],
    form: { kind: "programare", title: "Programează o consultație", cta: "Trimite programarea", options: ["Consultație", "Igienizare", "Durere / urgență", "Implant", "Altceva"], askDate: true },
    hours: ["Luni – Vineri: 09:00 – 19:00", "Sâmbătă: 09:00 – 13:00"],
  },
  {
    slug: "constructii",
    domain: "Construcții",
    name: "Casa Solidă Construct",
    tagline: "Case, renovări și amenajări, la cheie",
    intro: "De la fundație la finisaje. Trimite-ne câteva detalii și poze, iar noi revenim cu o ofertă în 48 de ore.",
    theme: { bg: "#f4f2ee", surface: "#ffffff", text: "#1f1b16", muted: "#6b6358", accent: "#e0661b", accentText: "#ffffff", dark: false, serif: false },
    hero: img("constructii", 4),
    gallery: [img("constructii", 5), img("constructii", 2), img("constructii", 3), img("constructii", 1)],
    highlights: [
      { title: "Lucrări realizate", text: "Galeria cu lucrări vinde mai bine decât orice promisiune." },
      { title: "Cerere de ofertă cu poze", text: "Clientul descrie lucrarea și atașează poze; tu primești totul pe e-mail." },
      { title: "Zone deservite", text: "Apari în căutările din fiecare localitate în care lucrezi." },
    ],
    listTitle: "Ce construim",
    list: [
      { group: "Servicii", items: [
        { name: "Case la roșu și la cheie", price: "pe ofertă" },
        { name: "Renovări apartamente și case", price: "pe ofertă" },
        { name: "Amenajări interioare și finisaje", price: "pe ofertă" },
        { name: "Acoperișuri și izolații", price: "pe ofertă" },
      ] },
    ],
    form: { kind: "oferta", title: "Cere o ofertă", cta: "Trimite cererea", options: ["Casă nouă", "Renovare", "Amenajare interioară", "Acoperiș / izolație"], askDate: false, extraLabel: "Descrie lucrarea (suprafață, localitate, termen)" },
    hours: ["Luni – Vineri: 08:00 – 17:00", "Sâmbătă: 08:00 – 12:00"],
    areas: ["Botoșani", "Dorohoi", "Flămânzi", "Săveni", "Darabani", "și localitățile din jur"],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
