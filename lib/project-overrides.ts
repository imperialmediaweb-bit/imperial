// Descrieri custom case-study per proiect. User-ul a dat info specifice
// pentru unele; altele primesc descrieri generate dinamic din categorii.

export type ProjectOverride = {
  tagline?: string; // Subtitle scurt punchy sub titlu
  challenge?: string; // Ce provocare am avut
  solution?: string; // Ce am livrat concret
  highlights?: string[]; // Badge-uri / features cheie ("Sistem rezervări", "Plăți online")
  results?: Array<{ label: string; value: string }>; // Stats rezultate
  // Meta proiect — info scurte pt. bara sub hero
  client?: string; // Nume client / industrie
  industry?: string; // Industria (ex: Medical, Non-profit, eCommerce)
  year?: string; // Anul livrării
  duration?: string; // Durata proiectului (ex: "6 săptămâni")
  teamSize?: string; // Mărimea echipei (ex: "4 specialiști")
  // Obiective — ce își dorea clientul la început
  objectives?: string[];
  // Proces — etapele prin care am trecut
  process?: Array<{ title: string; description: string; duration?: string }>;
  // FAQ specific proiectului
  faq?: Array<{ question: string; answer: string }>;
  // Metrici de performanță (Lighthouse, LCP, etc.)
  metrics?: Array<{ label: string; value: string; hint?: string }>;
  // Livrabile concrete (nr. pagini, template-uri email, posts social etc.)
  deliverables?: Array<{ label: string; count: string }>;
  // Tehnologii folosite
  technologies?: string[];
  // Testimonial client
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
  };
  // Servicii livrate (pt. bara de meta)
  services?: string[];
  // Ce am învățat din proiect: sfaturi pentru clienții din aceeași nișă
  recommendations?: Array<{ title: string; text: string }>;
  // De ce noi: argumente scurte + chemare la acțiune spre pagina nișei
  whyUs?: { points: string[]; ctaLabel: string; ctaHref: string; secondaryLabel?: string; secondaryHref?: string };
  // Video de prezentare a proiectului (mp4 din /public) + poster + durată ISO 8601
  video?: string;
  videoPoster?: string;
  videoDuration?: string; // ex: "PT37S"
  // Galerie cu explicații, pe grupe (înlocuiește galeria simplă din wpImages)
  gallery?: Array<{ group: string; src: string; title: string; caption: string }>;
};

export const projectOverrides: Record<string, ProjectOverride> = {
  "site-hotel-the-nest-botosani": {
    tagline:
      "Identitate vizuală și site făcute de la zero de Imperial Media, fără șabloane, pentru un boutique hotel din Botoșani: povestea casei pe capitole, pagină pentru fiecare cameră și rezervare directă, fără comision.",
    highlights: ["Făcut de la zero, fără șabloane", "Identitate vizuală proprie", "Rezervare directă cu calendar", "7 pagini de cameră", "Română și engleză", "Hartă cu locuri din oraș", "Recenzii Google"],
    client: "The Nest · Boutique Hotel",
    industry: "Turism / Hotel",
    year: "2026",
    services: ["Identitate vizuală", "Design și dezvoltare de la zero", "Rezervări online", "Site bilingv RO/EN", "SEO local"],
    technologies: ["Next.js"],
    gallery: [
      { group: "Identitate vizuală", src: "/proiecte/the-nest/brand-identitate.webp", title: "Planșa de identitate", caption: "Logo-ul în variantele de bază, pe verde și pe ivoriu, paleta de culori, motivul de tapet și tonul mesajelor." },
      { group: "Identitate vizuală", src: "/proiecte/the-nest/brand-logo-full.jpg", title: "Logo-ul", caption: "Emblema din fire împletite, ca un cuib, deasupra numelui The Nest și a mențiunii Boutique Hotel." },
      { group: "Identitate vizuală", src: "/proiecte/the-nest/brand-tapet.jpg", title: "Motivul de tapet", caption: "Emblema repetată, folosită ca fundal pe site și pe materialele tipărite." },
      { group: "Aplicații de brand", src: "/proiecte/the-nest/brand-papetarie.webp", title: "Papetărie și textile", caption: "Foaie cu antet, plic cu sigiliu, cărți de vizită, suport pentru cardul de cameră, prosop și halat brodate." },
      { group: "Aplicații de brand", src: "/proiecte/the-nest/brand-camere.webp", title: "În camere", caption: "Halat, produse de baie, plăcuța camerei, semnul „Do not disturb” și cardul de acces, în aceleași culori." },
      { group: "Aplicații de brand", src: "/proiecte/the-nest/brand-firma-cafea.webp", title: "Firmă, recepție și ambalaje", caption: "Firma luminoasă de la intrare, plăcuța de la recepție, cana, paharul de cafea și punga cu logo." },
      { group: "Aplicații de brand", src: "/proiecte/the-nest/brand-fatada.webp", title: "Intrarea și detaliile", caption: "Logo-ul pe fațadă, pe cardul de cameră, brodat pe prosop și pe cărțile de vizită." },
      { group: "Coperte Facebook", src: "/proiecte/the-nest/fb-coperta-brodata.webp", title: "Coperta cu logo brodat", caption: "„Un cuib de tihnă, departe de casă.” Logo-ul cusut pe catifea verde, lângă o cameră a hotelului." },
      { group: "Coperte Facebook", src: "/proiecte/the-nest/fb-coperta-aurie.webp", title: "Coperta aurie", caption: "Aceeași compoziție, cu logo-ul în auriu, pentru variantele de sezon." },
      { group: "Coperte Facebook", src: "/proiecte/the-nest/fb-coperta-cuib.webp", title: "Coperta cu mesajul casei", caption: "Mesajul hotelului în centru, între două camere, cu firele aurii din identitate." },
      { group: "Site-ul", src: "/proiecte/the-nest/cover.jpg", title: "Prima pagină", caption: "Logo-ul se coase pe ecran, pe fundal cu motiv tradițional." },
      { group: "Site-ul", src: "/proiecte/the-nest/camere.jpg", title: "Camerele", caption: "Fiecare cameră, altă poveste, cu pagina ei." },
      { group: "Site-ul", src: "/proiecte/the-nest/rezervare.jpg", title: "Rezervare directă", caption: "Calendar, număr de persoane și camera dorită; cererea ajunge direct la hotel." },
      { group: "Site-ul", src: "/proiecte/the-nest/harta.jpg", title: "Botoșani prin ochii gazdelor", caption: "Adresa, hartă și locurile recomandate din oraș." },
    ],
    faq: [
      {
        question: "Faceți site-uri pentru hoteluri și pensiuni?",
        answer: "Da. The Nest are câte o pagină pentru fiecare cameră, galerie, hartă cu locurile din oraș și cerere de rezervare directă, ca oaspeții să poată rezerva fără platforme cu comision.",
      },
      {
        question: "Cum rezervă oaspeții pe site?",
        answer: "Aleg datele în calendar, numărul de persoane și camera dorită, apoi trimit cererea. Hotelul revine cu disponibilitatea.",
      },
    ],
  },
  "site-asociatia-teona-ariana-suceava": {
    tagline:
      "Creare site ONG de la zero pentru Asociația Teona Ariana Suceava: donații online cu cardul, PayPal și transfer, donație lunară, redirecționarea a 3,5% și sponsorizări pentru firme, plus un panou de administrare cu CRM pentru firme, e-mail integrat, rapoarte și editor de conținut.",
    challenge:
      "Asociația sprijină copii cu dizabilități din Suceava (Tabăra RESPIRO, Casa Teona) și avea un site WordPress cu temă și Elementor: donațiile treceau printr-un modul separat, fiecare cifră sau text schimbat cerea un mesaj către dezvoltator, iar relația cu firmele sponsoare se ținea în e-mailuri și tabele. Era nevoie de un site care să strângă bani mai ușor, pe telefon, și de un loc în care echipa să lucreze singură: donatori, firme, contracte, formulare, conținut.",
    solution:
      "Am scris site-ul de la zero, pe Next.js și TypeScript, și am mutat tot conținutul vechi: 35 de pagini, 31 de proiecte și 389 de fișiere media, cu redirecționări de pe adresele vechi. Partea publică are donații online (card prin Stripe, PayPal, transfer bancar anunțat de donator, donație lunară cu oprire din contul donatorului), SMS, redirecționarea a 3,5% (Formularul 230 online sau pe hârtie) și o pagină pentru firme cu calculator de sponsorizare care completează datele firmei din CUI, direct de la ANAF, și generează contractul pe loc, cu număr din registru, iar fișa firmei apare singură în CRM. În spate am construit un panou de administrare complet: tablou de bord cu „de făcut acum”, donații și donatori cu canalul din care a venit fiecare (Facebook, Google, e-mail, QR), CRM pentru firme pe coloane, e-mailuri trimise firmelor din panou cu deschideri, clicuri și răspunsurile lor primite tot acolo, registru de contracte, rapoarte PDF, conturi cu roluri, editor pentru blog, campanii și tabere, cifrele și textele site-ului editabile, sponsori, documente, coduri QR, listă de presă, radar de finanțări și aplicație instalabilă pe telefon.",
    highlights: [
      "Site scris de la zero, fără temă WordPress",
      "Donații: card (Stripe), PayPal, transfer bancar",
      "Donație lunară, oprită de donator din contul lui",
      "Redirecționare 3,5% — Formularul 230",
      "CUI scris → firma găsită singură la ANAF",
      "Calculator de sponsorizare din bilanțul firmei",
      "Contract generat pe loc, numerotat automat în registru",
      "Fișa firmei creată singură în CRM din contract",
      "Formularele de pe site intră singure în panou",
      "CRM pentru firme, pe coloane",
      "E-mail integrat: trimis, deschis, răspuns — în panou",
      "Canalul fiecărei donații (Facebook, Google, QR, e-mail)",
      "Panou cu roluri și conturi separate",
      "Editor pentru blog, campanii și tabere",
      "Aplicație instalabilă (PWA) pentru panou",
    ],
    results: [
      { label: "Pagini publice", value: "33" },
      { label: "Pagini în panoul de administrare", value: "38" },
      { label: "Fișiere media migrate", value: "389" },
      { label: "Accesibilitate și SEO (Lighthouse)", value: "100" },
    ],
    client: "Asociația Teona Ariana Suceava",
    industry: "Non-profit / ONG",
    year: "2026",
    duration: undefined,
    teamSize: undefined,
    objectives: [
      "Donație simplă de pe telefon, cu toate căile de plată la vedere",
      "Firmele să afle singure cât pot sponsoriza și să primească contractul pe loc",
      "Echipa asociației să schimbe singură cifrele, textele, pozele și sponsorii",
      "Toată relația cu firmele (e-mailuri, răspunsuri, contracte) într-un singur loc",
      "Să se vadă de unde vin donatorii, ca banii de reclame să fie judecați corect",
      "Site găsit în Google și citat corect de ChatGPT, Gemini și Claude",
    ],
    process: [
      { title: "Inventar și migrare", description: "Am exportat site-ul WordPress, am curățat datele personale și am mutat paginile, proiectele și pozele într-o structură nouă." },
      { title: "Site public", description: "Design nou, gândit întâi pentru telefon, după caietul de sarcini al asociației: donații, 3,5%, firme, voluntariat, proiecte." },
      { title: "Plăți și firme", description: "Stripe, PayPal, transfer bancar, calculatorul cu ANAF și contractul generat automat." },
      { title: "Panou de administrare", description: "CRM, e-mail integrat, donatori, rapoarte, editor de conținut, conturi cu roluri — construite pe cererile echipei." },
      { title: "Probe și lansare", description: "Scenarii automate de verificare pentru plăți, formulare și panou, apoi lansare pe domeniul asociației." },
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    services: ["Creare site web de la zero", "Donații online", "Panou de administrare și CRM", "Integrare e-mail", "SEO și optimizare pentru AI", "Migrare din WordPress"],
    deliverables: [
      { label: "Pagini publice", count: "33" },
      { label: "Pagini în panou", count: "38" },
      { label: "Proiecte migrate", count: "31" },
      { label: "Fișiere media migrate", count: "389" },
    ],
    metrics: [
      { label: "Accesibilitate (Lighthouse)", value: "100", hint: "Audit pe zece pagini" },
      { label: "SEO (Lighthouse)", value: "100", hint: "Audit pe zece pagini" },
    ],
    testimonial: undefined,
    video: "/proiecte/teona-ariana/prezentare.mp4",
    videoPoster: "/proiecte/teona-ariana/prezentare-poster.jpg",
    videoDuration: "PT1M56S",
    gallery: [
      { group: "Site public", src: "/proiecte/teona-ariana/acasa.jpg", title: "Prima pagină", caption: "Misiunea asociației, cifrele editabile din panou și butonul de donație mereu la vedere." },
      { group: "Site public", src: "/proiecte/teona-ariana/acasa-sustine.jpg", title: "Toate felurile de a ajuta", caption: "Card, SMS, 3,5%, campanie de ziua ta, voluntariat și sponsorizare, într-o singură secțiune." },
      { group: "Site public", src: "/proiecte/teona-ariana/doneaza.jpg", title: "Donații online", caption: "Card prin Stripe, PayPal în euro sau transfer bancar; o dată sau lunar." },
      { group: "Site public", src: "/proiecte/teona-ariana/redirectionare.jpg", title: "Redirecționează 3,5%", caption: "Formularul 230 completat online sau descărcat pentru hârtie, cu pașii explicați." },
      { group: "Site public", src: "/proiecte/teona-ariana/proiecte.jpg", title: "Proiecte și tabere", caption: "Fiecare tabără cu pagina și galeria ei; pozele urcate din panou apar singure." },
      { group: "Site public", src: "/proiecte/teona-ariana/casa-teona.jpg", title: "Casa Teona", caption: "Pagina centrului de zi, cu text editabil de asociație din panou." },
      { group: "Site public", src: "/proiecte/teona-ariana/voluntar.jpg", title: "Devino voluntar", caption: "Formular care intră direct în baza de voluntari din panou." },
      { group: "Site public", src: "/proiecte/teona-ariana/mobil.jpg", title: "Pe telefon", caption: "Prima pagină, meniul și pagina de donații pe mobil." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/calculator.jpg", title: "1. Scrii CUI-ul, firma se găsește singură", caption: "Din CUI, site-ul cere datele publice de la ANAF: denumirea, sediul, cifra de afaceri și impozitul din ultimul bilanț. Calculatorul arată pe loc cât poate sponsoriza firma: cea mai mică sumă dintre 20% din impozitul pe profit și 0,75% din cifra de afaceri. (Exemplu cu o firmă de probă.)" },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/contract-form.jpg", title: "2. Formularul de contract, deja completat", caption: "Denumirea, sediul și numărul de la registrul comerțului vin singure de la ANAF; firma mai scrie doar cine semnează, e-mailul și suma. CUI-ul e verificat cu cifra de control înainte de orice cerere." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/contract-pdf.jpg", title: "3. Contractul iese pe loc, cu număr din registru", caption: "Word sau PDF, cu diacritice, cu clauzele asociației și cu numărul dat automat (1/2026, 2/2026…) și data de azi. A doua descărcare pentru aceeași firmă și aceeași sumă păstrează același număr." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/contract-dupa.jpg", title: "4. Pașii următori, scriși pentru firmă", caption: "După descărcare, firma vede ce are de făcut: semnează și trimite contractul înapoi pe e-mail, cu adresa și subiectul deja completate." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/admin-firma-contract.jpg", title: "5. Fișa firmei apare singură în CRM", caption: "În același moment, în panou se creează fișa firmei, cu persoana de contact, suma, canalul din care a venit (Google, Facebook, direct) și stadiul „Contract trimis”." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/admin-contracte.jpg", title: "6. Registrul de contracte se ține singur", caption: "Numerotare pe an, fără dubluri, totalul anului, „semnate, bani neintrați” și lista firmelor care au sponsorizat anul trecut și anul acesta încă nu." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/r35-anunt.jpg", title: "7. Redirecționarea 3,5%", caption: "Omul completează Formularul 230 online sau pe hârtie și anunță pe site că l-a completat. Site-ul nu cere și nu ține CNP-uri; omul primește pe e-mail ce mai are de făcut până pe 25 mai." },
      { group: "Ce se face singur", src: "/proiecte/teona-ariana/admin-formulare.jpg", title: "8. Formularele 230 în panou", caption: "Fiecare anunț intră în panou, cu buton de WhatsApp și e-mail, cu stadiu și cu eticheta „2 ani” pentru cei care au bifat distribuirea pe doi ani." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-bord.jpg", title: "Tablou de bord", caption: "„De făcut acum”: cereri noi, firme care au răspuns, transferuri de confirmat; apoi banii lunii și cât vine lunar." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-donatii.jpg", title: "Donații", caption: "Fiecare donație cu metoda de plată și canalul din care a venit omul: Facebook, Google, e-mail, cod QR sau direct." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-donatori.jpg", title: "Donatori", caption: "Istoricul fiecărui donator, segmente („s-au oprit”, „donatori mari”) și export pentru Excel." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-firme.jpg", title: "CRM pentru firme", caption: "Firmele se mută singure între coloane — de contactat, așteaptă răspuns, au răspuns, contract semnat — după ultimul e-mail." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-firma-mesaje.jpg", title: "E-mail integrat cu firmele", caption: "Discuția cu o firmă: ce s-a trimis, dacă l-a deschis, ce a răspuns și atașamentele, direct în panou." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-email-nou.jpg", title: "E-mail nou către firme", caption: "Același mesaj către mai multe firme, fiecare cu e-mailul ei, cu atașamente și campanii de pe site." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-cereri.jpg", title: "Cereri", caption: "Mesajele din formulare (contact, voluntariat, sponsorizare, 3,5%) într-o singură listă, cu filtru de spam." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-editor.jpg", title: "Editor de conținut", caption: "Blog, campanii și tabere scrise ca într-un document: formatare, linkuri, poze, video YouTube și Facebook." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-cifre.jpg", title: "Cifrele site-ului", caption: "Asociația schimbă singură cifrele; se actualizează pe toate paginile deodată." },
      { group: "Panou de administrare", src: "/proiecte/teona-ariana/admin-qr.jpg", title: "Coduri QR pentru afișe", caption: "Coduri etichetate pe locuri, ca în panou să se vadă care afiș a adus donatori." },
    ],
    faq: [
      { question: "Ce se întâmplă automat când o firmă vrea să sponsorizeze?", answer: "Firma scrie CUI-ul, iar site-ul îi aduce de la ANAF denumirea, sediul și cifrele din ultimul bilanț și calculează cât poate sponsoriza. Contractul se completează singur, primește un număr din registru și data de azi și se descarcă în Word sau PDF. În același timp, în panou apare fișa firmei, cu suma, persoana de contact și canalul din care a venit." },
      { question: "Cum funcționează redirecționarea 3,5% pe site?", answer: "Omul completează Formularul 230 online sau pe hârtie și anunță pe site că l-a completat. Anunțul intră în panou, cu buton de WhatsApp, iar omul primește pe e-mail pașii rămași. Site-ul nu cere și nu păstrează CNP-uri." },
      { question: "Cât costă crearea unui site pentru un ONG?", answer: "Depinde de ce trebuie să facă site-ul: un site de prezentare costă mai puțin decât unul cu donații online, CRM și panou de administrare ca acesta. Îți facem o ofertă după o discuție despre ce are nevoie asociația ta." },
      { question: "Poate un site de ONG să primească donații online cu cardul?", answer: "Da. Site-ul Asociației Teona Ariana primește donații cu cardul prin Stripe, prin PayPal și prin transfer bancar, o dată sau lunar; donatorul își poate opri singur donația lunară din contul lui." },
      { question: "Ce face panoul de administrare?", answer: "Echipa asociației vede donațiile și donatorii, ține relația cu firmele într-un CRM, trimite și primește e-mailuri cu firmele din panou, generează contracte de sponsorizare, scrie articole și campanii și schimbă singură cifrele, textele și sponsorii de pe site." },
      { question: "Cum ajută site-ul firmele care vor să sponsorizeze?", answer: "Firma scrie CUI-ul, iar datele ei vin automat de la ANAF; calculatorul arată cât poate direcționa din impozitul pe profit, iar contractul de sponsorizare se generează pe loc, în Word sau PDF." },
      { question: "Site-ul a fost făcut pe WordPress?", answer: "Nu. Vechiul site era pe WordPress; cel nou a fost scris de la zero pe Next.js, iar conținutul vechi a fost migrat cu redirecționări de pe adresele vechi." },
      { question: "Poate asociația să modifice singură site-ul?", answer: "Da: cifrele, textele paginilor principale, articolele, campaniile, taberele cu pozele lor, echipa, aparițiile în presă, sponsorii și documentele de descărcat se schimbă din panou, fără dezvoltator." },
    ],
  },
  "site-parohie-biserica-botosani": {
    tagline:
      "Site de parohie cu donații online, biserica 3D după schița părintelui care se ridică la donații reale, contracte de sponsorizare pentru firme completate automat de la ANAF și aplicație pe telefon.",
    challenge:
      "O parohie nou înființată trebuia să strângă fonduri pentru prima biserică, de la oameni care donează mai ales de pe telefon.",
    solution:
      "Am construit un site unde donezi în câteva secunde (card sau transfer) și scrii prenumele pentru pomenire, vezi biserica 3D crescând la donații reale, iar firmele devin ctitori din impozitul pe profit cu un contract completat automat de la ANAF — plus panou de administrare pentru părinte.",
    highlights: [
      "Donații online: card + transfer",
      "De la 10 cărămizi (2,90 lei)",
      "Biserica 3D după schița părintelui",
      "Costuri transparente",
      "Pomenire vii și adormiți la donație",
      "Acatist și pomelnic gata de printat",
      "Contract de sponsorizare din CUI (ANAF)",
      "Contract în PDF și Word, cu chenar tradițional",
      "Facebook → site → notificări automat",
      "Aplicație PWA + notificări",
      "Panou de administrare",
      "SEO + vizibilitate în AI",
    ],
    objectives: [
      "Donație ușoară, direct de pe telefon",
      "Fonduri pentru prima biserică",
      "Progres real, vizibil pentru toți",
      "Găsit în Google și recomandat de AI",
    ],
    process: [],
    metrics: [],
    deliverables: [
      { label: "Metode de donație", count: "2" },
      { label: "Machetă 3D", count: "1" },
      { label: "Aplicație PWA", count: "Da" },
      { label: "Panou admin", count: "Da" },
      { label: "Contract firme PDF + Word", count: "Automat" },
    ],
    video: "/proiecte/parohia-sf-teodora/prezentare.mp4",
    videoPoster: "/proiecte/parohia-sf-teodora/prezentare-poster.jpg",
    videoDuration: "PT68S",
    client: "Parohia Sf. Cuv. Teodora de la Sihla",
    industry: "Biserică / Parohie",
    year: "2026",
    services: ["Dezvoltare web", "Donații online", "Machetă 3D", "Contracte automate (ANAF)", "Aplicație PWA", "Panou admin", "SEO & AI"],
    technologies: ["Next.js", "React", "TypeScript", "Stripe", "Three.js", "PostgreSQL", "PWA"],
    faq: [
      {
        question: "Faceți site-uri pentru parohii și biserici?",
        answer: "Da. Acesta e un site de parohie cu donații online, campanie de construire, pomelnice, program liturgic și aplicație instalabilă.",
      },
      {
        question: "Pot firmele să sponsorizeze din impozitul pe profit?",
        answer: "Da. Pe pagina pentru firme, firma scrie CUI-ul, datele vin automat de la ANAF, pune suma și descarcă contractul de sponsorizare completat (PDF sau Word). Îl semnează și îl trimite înapoi online; părintele vede totul în panoul de administrare.",
      },
      {
        question: "Cum donează oamenii?",
        answer: "Online cu cardul (Stripe) sau prin transfer, de la 10 cărămizi (29 lei). Numele e pomenit la Sfânta Liturghie.",
      },
    ],
  },
  "site-prezentare-valeriuiftime-ro": {
    tagline:
      "Site de prezentare făcut de Imperial Media: proiectele pe pagini și pe hartă, Atlas economic 3D, prezentare cu voce și PDF-uri automate.",
    challenge:
      "Consiliul Județean Botoșani are zeci de proiecte în lucru, de la drumuri rapide spre A7 și cale ferată până la apă, energie, parcuri industriale și un spital nou. Președintele avea nevoie ca toate să fie înțelese ușor de cetățeni, presă și investitori, cu cifre reale și surse, mereu la zi, și ca echipa consiliului să le poată verifica și completa singură, fără programator.",
    solution:
      "Am propus și am construit o platformă completă pe Next.js. Piesa centrală, Atlasul economic 3D, e un concept propriu Imperial Media, de la idee la implementare: o hartă 3D proprie, construită pe date publice. Harta arată fiecare localitate și ce câștigă din proiecte, are o prezentare cu voce care zboară singură de la un proiect la altul și generează automat PDF-uri în stilul unei prezentări pentru fiecare localitate și domeniu. Un panou de verificare îi lasă pe oamenii consiliului să bifeze, să completeze din acte și să publice proiectele dintr-un buton.",
    highlights: [
      "Atlasul: concept și implementare Imperial Media",
      "Atlas economic 3D",
      "Securitate avansată: zone interne cu cheie, protecție la atacuri",
      "SEO complet + vizibilitate în ChatGPT, Gemini, Claude",
      "78 de localități, date INS și PATJ",
      "Prezentare cu voce, sincronizată cu harta",
      "PDF-uri generate automat, cu cod QR",
      "Simulare: minute câștigate cu fiecare drum",
      "Linkuri de distribuit pe WhatsApp",
      "Panou de verificare pentru echipa CJ",
      "Video și reel-uri generate din Atlas",
    ],
    results: [
      { label: "Localități pe hartă", value: "78" },
      { label: "Proiecte prezentate", value: "69" },
      { label: "Domenii strategice", value: "12" },
      { label: "PDF-uri generate automat", value: "90+" },
    ],
    client: "CJ Botoșani · Valeriu Iftime",
    industry: "Administrație",
    year: "2026",
    // Fără „durată” și „echipă” generice: se ascund (șablonul le-ar pune din oficiu).
    duration: "",
    teamSize: "",
    services: [
      "Dezvoltare web",
      "Hărți 3D",
      "Securitate avansată",
      "Design UI/UX",
      "Prezentări PDF automate",
      "Video și voce",
      "Panou de administrare",
      "SEO",
    ],
    recommendations: [
      {
        title: "Arată proiectele pe hartă, nu în liste",
        text: "Oamenii caută întâi comuna lor. O hartă pe care își găsesc localitatea și văd ce se face acolo spune mai mult decât zece pagini de text.",
      },
      {
        title: "Cifre reale, cu sursă",
        text: "Fiecare sumă, termen sau stadiu are în spate un act sau o sursă publică. Încrederea se câștigă cu date verificabile, iar ce e estimare trebuie marcat clar.",
      },
      {
        title: "Materiale gata de ședință",
        text: "Din aceleași date ies automat PDF-uri pentru fiecare localitate și domeniu și un film al prezentării. La o întâlnire cu primarii nu mai pregătește nimeni slide-uri de mână.",
      },
      {
        title: "Echipa să actualizeze singură",
        text: "Un site de proiecte îmbătrânește repede dacă depinde de programator. Un panou simplu, din care oamenii instituției bifează și publică, ține totul la zi.",
      },
      {
        title: "Gândit pentru WhatsApp și telefon",
        text: "Cele mai multe vizite vin de pe telefon, din linkuri trimise mai departe. Fiecare comună și fiecare proiect trebuie să aibă linkul lui, care se deschide direct acolo.",
      },
    ],
    whyUs: {
      points: [
        "Am construit de la idee la implementare un Atlas economic 3D pentru un județ întreg",
        "Știm să transformăm date publice (INS, PATJ) în hărți și cifre ușor de înțeles",
        "Lucrăm cu persoane publice și instituții din orice partid, discret și cu factură",
        "Site-urile noastre sunt găsite în Google și citate de ChatGPT, Gemini și Claude",
      ],
      ctaLabel: "Vreau o platformă ca asta",
      ctaHref: "/creare-site-persoana-publica",
      secondaryLabel: "Primește o estimare gratuită",
      secondaryHref: "/estimare",
    },
    objectives: [
      "Toate proiectele consiliului într-un singur loc, explicate simplu",
      "Fiecare cetățean să vadă ce se face în comuna lui",
      "Cifre reale, cu surse, din date publice",
      "Materiale gata de prezentat la ședințe: PDF-uri și video",
      "Echipa consiliului să actualizeze singură datele, fără programator",
      "Proiectele ușor de distribuit pe rețelele sociale",
    ],
    process: [
      {
        title: "Date și surse",
        description:
          "Am adunat datele publice ale celor 78 de localități: recensămintele INS, Planul de amenajare a teritoriului județean, rețeaua de drumuri și luminile de noapte. Pe ele am calculat timpii de drum reali și indicatorii fiecărei localități.",
      },
      {
        title: "Site-ul și proiectele",
        description:
          "Fiecare proiect are pagina lui, cu stadiu, valoare, finanțare, cronologie și surse, plus o hartă a investițiilor și filtre pe domenii, stadii și localități.",
      },
      {
        title: "Atlasul economic 3D",
        description:
          "Ideea Atlasului ne aparține: am propus-o și am dus-o până la capăt. Harta 3D arată județul în relief, cu indicatori, traseele noilor drumuri, ale căii ferate și ale conductelor. La deschidere e curată, iar proiectele apar pe măsură ce omul apasă pe ele.",
      },
      {
        title: "Prezentarea cu voce",
        description:
          "Narațiunea în română e sincronizată cu harta: camera zboară de la un proiect la altul, iar cifrele apar exact când sunt rostite. Din ea se generează automat filmul și reel-urile.",
      },
      {
        title: "PDF-uri și distribuire",
        description:
          "Din aceleași date se generează prezentări PDF pentru fiecare localitate, fiecare domeniu și tot planul, cu cod QR spre site, plus linkuri care deschid Atlasul direct pe o comună sau pe un proiect.",
      },
      {
        title: "Securitate și SEO",
        description:
          "Zonele interne sunt protejate cu cheie, cu politici stricte de securitate în browser și limitarea încercărilor greșite. Site-ul e rapid și are date structurate pentru Google și pentru motoarele AI, ca proiectele să fie găsite și citate corect.",
      },
      {
        title: "Panoul consiliului",
        description:
          "Oamenii consiliului bifează proiectele, le completează din acte (citite automat din PDF sau link) și le publică dintr-un buton. Fiecare modificare ajunge pe site, în Atlas și în PDF-uri.",
      },
    ],
    metrics: [
      { label: "Localități", value: "78", hint: "fiecare cu fișa ei, pe hartă și în PDF" },
      { label: "Proiecte", value: "69", hint: "cu valoare totală de peste 3 miliarde de lei" },
      { label: "Prezentare cu voce", value: "14 min", hint: "plus varianta scurtă, de 3 minute" },
      { label: "Domenii strategice", value: "12", hint: "fiecare cu prezentarea lui în PDF" },
    ],
    deliverables: [
      { label: "Fișe PDF de localitate", count: "78" },
      { label: "Prezentări PDF pe domenii", count: "12" },
      { label: "Pagini de proiect", count: "69" },
      { label: "Film și reel-uri", count: "3" },
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    faq: [
      {
        question: "Faceți site pentru primării, persoane publice sau politicieni?",
        answer:
          "Da. Facem site-uri pentru primării, primari, președinți de consilii județene, aleși locali, politicieni (inclusiv site de campanie) și instituții publice, cu proiectele pe hartă, pagină pentru fiecare proiect, PDF-uri automate și panou de actualizare. Detalii pe pagina imperial-media.ro/creare-site-persoana-publica.",
      },
      {
        question: "Cât de sigur e site-ul?",
        answer:
          "Foarte sigur. Zonele interne (panoul echipei, variantele cu date interne) se deschid numai cu cheie, cu politici stricte de securitate și protecție la încercări repetate. Partea publică nu expune nimic din ce e intern.",
      },
      {
        question: "De unde vin datele din Atlas?",
        answer:
          "Din surse publice: recensămintele INS, Planul de amenajare a teritoriului județean Botoșani și alte surse publice. Proiectele vin de pe site, verificate de echipa consiliului. Ce e estimare are semnul MODEL.",
      },
      {
        question: "Cum se actualizează site-ul?",
        answer:
          "Echipa consiliului lucrează într-un panou protejat: bifează proiectele, le completează din acte și le publică dintr-un buton. Site-ul, Atlasul și PDF-urile se refac automat din aceleași date.",
      },
      {
        question: "Merge pe telefon?",
        answer:
          "Da. Harta 3D, prezentarea cu voce și paginile de proiect sunt gândite și pentru telefon, iar linkurile de distribuit deschid Atlasul direct pe comuna sau pe proiectul trimis.",
      },
      {
        question: "Se pot genera materiale pentru ședințe?",
        answer:
          "Da. Fiecare localitate și fiecare domeniu are o prezentare PDF gata de tipărit, cu cod QR spre site, iar prezentarea cu voce există și ca film MP4, pentru întâlniri fără internet.",
      },
    ],
  },
  "site-clinica-sfantul-gheorghe-botosani": {
    tagline:
      "Site complet pentru un spital privat nou din Botoșani: programări online, pagină pentru fiecare medic, asistent virtual AI și panou de administrare.",
    challenge:
      "Clinica Medicală Sfântul Gheorghe s-a deschis pe 1 octombrie 2026, fără istoric online. Pacienții ei sunt mai ales vârstnici și familiile lor, care caută îngrijire paliativă sau internare pentru un om drag, de multe ori de pe telefon și sub presiune. Site-ul trebuia să inspire încredere din prima secundă și să aibă puțin text. Trebuia să ducă rapid la un telefon sau la o programare și să apară în Google pentru căutările din Botoșani, Suceava și Iași.",
    solution:
      "Am construit de la zero un site de 36 de pagini pe Next.js, cu fotografii reale din clinică, slider și iconițe animate în culorile brandului. Fiecare serviciu are pagina lui, iar fiecare dintre cei 18 medici are o pagină cu biografie documentată și buton de programare. Programarea online trimite cererea instant pe email și în panou, iar recepția sună pacientul pentru confirmare. Există și varianta pe WhatsApp. Un asistent virtual AI răspunde la orice întrebare despre clinică și poate prelua cereri de programare din conversație. Din panoul de administrare, echipa gestionează singură programările, mesajele, chestionarele, medicii, specialitățile și telefoanele.",
    highlights: [
      "36 de pagini, design propriu",
      "18 pagini de medic cu biografie",
      "Programări online + WhatsApp",
      "Asistent virtual AI 24/7",
      "Panou de administrare complet",
      "SEO local Botoșani, Suceava, Iași",
      "Iconițe animate în culorile brandului",
      "Gândit pentru telefon și vârstnici",
    ],
    results: [
      { label: "Pagini", value: "36" },
      { label: "Pagini de medic", value: "18" },
      { label: "Specialități", value: "16" },
      { label: "Asistent virtual", value: "24/7" },
    ],
    client: "Clinica Sf. Gheorghe",
    industry: "Medical",
    year: "2026",
    services: [
      "Dezvoltare web",
      "Design UI/UX",
      "Programări online",
      "Chatbot AI",
      "Panou de administrare",
      "SEO local",
    ],
    objectives: [
      "Un site care inspiră încredere pentru o clinică abia deschisă",
      "Programări simple, pe care recepția le confirmă la telefon",
      "Prezentarea fiecărui medic și a fiecărui serviciu pe pagina lui",
      "Răspunsuri rapide pentru pacienți, oricând, fără să aștepte la telefon",
      "Administrarea medicilor, specialităților și telefoanelor fără programator",
      "Vizibilitate în Google pentru Botoșani și județele vecine",
    ],
    process: [
      {
        title: "Identitate și conținut",
        description:
          "Am pornit de la logo, culorile clădirii și fotografiile reale din clinică. Am cercetat fiecare medic și am scris texte scurte, calde și ușor de citit.",
      },
      {
        title: "Design și animații",
        description:
          "Prima pagină are slider, cifre animate, iconițe animate recolorate în culorile brandului și o hartă cu pin pulsant. Fiecare serviciu are o pagină cu ritmul ei.",
      },
      {
        title: "Medici și programări",
        description:
          "Lista de medici are filtru pe specialități, iar fiecare medic are o pagină proprie. Formularul de programare trimite cererea pe email și în panou, cu opțiunea de WhatsApp.",
      },
      {
        title: "Asistent virtual",
        description:
          "Chatbotul AI știe serviciile, medicii, telefoanele și actele pentru internare. Datele îi vin automat din panou și poate înregistra o cerere de programare din conversație.",
      },
      {
        title: "Panoul de administrare",
        description:
          "Panoul are secțiuni pentru programări cu status, mesaje, chestionare de satisfacție, medici cu poze, specialități și setări. E construit ca să fie folosit de recepție, fără cunoștințe tehnice.",
      },
      {
        title: "SEO local și testare",
        description:
          "Am folosit cuvinte cheie din căutările reale și date structurate pentru spital, medici și servicii. Fiecare pagină a fost verificată automat pe desktop și pe telefon.",
      },
    ],
    metrics: [
      { label: "Pagini indexabile", value: "36", hint: "fiecare cu titlu, descriere și date structurate proprii" },
      { label: "Pagini de medic", value: "18", hint: "cu biografie, specialitate și programare directă" },
      { label: "Secțiuni în panou", value: "6", hint: "programări, mesaje, chestionare, medici, specialități, setări" },
      { label: "Iconițe animate", value: "15", hint: "recolorate în culorile clinicii" },
    ],
    deliverables: [
      { label: "Pagini", count: "36" },
      { label: "Pagini de servicii", count: "6" },
      { label: "Pagini de medic", count: "18" },
      { label: "Formulare (programare, contact, chestionar)", count: "3" },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Bază de date proprie",
      "Asistent virtual AI",
      "CDN global de imagini",
      "Email tranzacțional",
      "Animații vectoriale",
      "Date structurate Schema.org",
      "Infrastructură cloud",
    ],
    faq: [
      {
        question: "Cum funcționează programarea online?",
        answer:
          "Pacientul alege specialitatea, medicul și ziua dorită și își lasă numărul de telefon. Cererea ajunge instant pe email și în panoul de administrare, iar recepția sună pentru confirmarea orei. Cine preferă poate trimite cererea și pe WhatsApp.",
      },
      {
        question: "Ce știe asistentul virtual?",
        answer:
          "Știe tot ce este pe site: serviciile, medicii și specialitățile lor, telefoanele, adresa, actele necesare la internare și întrebările frecvente. Datele vin automat din panou, deci un medic nou adăugat apare imediat și în răspunsuri. Poate prelua și o cerere de programare direct din conversație.",
      },
      {
        question: "Clinica își poate administra singură site-ul?",
        answer:
          "Da. Din panou, echipa vede și gestionează programările, mesajele și chestionarele. Tot de acolo adaugă sau modifică medici, cu poze și biografii, specialități, numere de telefon, WhatsApp și anunțul afișat pe site.",
      },
      {
        question: "Cum apare clinica în Google?",
        answer:
          "Fiecare pagină are titlu și descriere scrise pe căutările reale din zonă, ca „spital privat Botoșani”, „îngrijiri paliative Botoșani” sau „medic neurolog Botoșani”. Site-ul are date structurate pentru spital, medici, servicii și întrebări frecvente, plus sitemap dinamic. Sunt acoperite și căutările din Suceava și Iași.",
      },
    ],
  },
  "sarami-media-editare-video": {
    tagline:
      "Migrare de pe WordPress pe Next.js, cu panou de administrare propriu și sistem de brief-uri — fără nicio pierdere de SEO.",
    challenge:
      "Sarami Media avea un site WordPress lent, greu de administrat și imposibil de extins fără programator. Cele 124 de articole erau bine poziționate în Google, deci migrarea nu avea voie să strice nimic. În plus, cererile de la clienți se pierdeau printre emailuri, iar agenția nu avea un loc unic unde să vadă brief-urile și să trimită ofertele.",
    solution:
      "Am reconstruit site-ul de la zero pe Next.js și am mutat toate articolele cu imagini cu tot, punând redirect 301 pe fiecare URL vechi. Am livrat un panou de administrare propriu, din care agenția își publică singură articolele, portofoliul video și testimonialele. Peste el am construit un flux complet de vânzare: brief-uri pe site → notificare pe email și în panou → ofertă trimisă într-un click, pe email sau pe WhatsApp. În panou a intrat și cutia poștală a agenției, iar pentru reclamele Facebook am făcut o pagină de campanie separată, cu măsurarea conversiilor conformă GDPR.",
    highlights: [
      "Migrare WordPress → Next.js",
      "124 articole cu redirect 301",
      "Panou de administrare propriu",
      "Brief-uri + ofertare din panou",
      "Cutie poștală integrată în panou",
      "Portofoliu video, YouTube & TikTok",
      "SEO clasic + optimizare pentru AI",
      "Landing page campanii Facebook",
    ],
    results: [
      { label: "Articole migrate", value: "124" },
      { label: "Pierdere SEO", value: "0%" },
      { label: "Administrare fără cod", value: "100%" },
      { label: "Răspuns la brief", value: "sub 24h" },
    ],
    client: "Sarami Media",
    industry: "Producție de conținut (video & copywriting)",
    year: "2026",
    duration: "În dezvoltare continuă",
    services: [
      "Dezvoltare web",
      "Migrare WordPress",
      "SEO tehnic",
      "Panou de administrare",
      "Integrare email & WhatsApp",
      "Campanii Facebook Ads",
    ],
    objectives: [
      "Mutarea site-ului de pe WordPress fără pierderea pozițiilor în Google",
      "Independență totală a clientului: să își administreze singur conținutul",
      "Un singur loc unde ajung cererile clienților și de unde pleacă ofertele",
      "Prezentarea portofoliului video direct pe site, nu doar prin linkuri",
      "O pagină de campanie care transformă traficul plătit în cereri de ofertă",
    ],
    process: [
      {
        title: "Audit și plan de migrare",
        description:
          "Am inventariat cele 124 de articole, imaginile și URL-urile indexate, apoi am construit harta de redirecturi 301 înainte să scriem prima linie de cod.",
      },
      {
        title: "Site nou pe Next.js",
        description:
          "Design propriu pe culorile brandului, pagini de serviciu pentru editare video și redactare, portofoliu, blog și paginile legale — toate rapide și optimizate pentru mobil.",
      },
      {
        title: "Migrarea conținutului",
        description:
          "Import automat al articolelor din WordPress, mutarea imaginilor pe un CDN rapid și curățarea codului rămas de la plugin-uri, cu verificarea fiecărui redirect.",
      },
      {
        title: "Panoul de administrare",
        description:
          "Editor vizual pentru articole, administrare portofoliu și testimoniale, setări de site — construit ca să fie folosit de un om fără cunoștințe tehnice.",
      },
      {
        title: "Fluxul de brief-uri și oferte",
        description:
          "Formulare de brief, notificări pe email cu design de brand, confirmare automată către client și ofertare din panou pe email sau WhatsApp.",
      },
      {
        title: "Campanii și măsurare",
        description:
          "Landing page dedicat reclamelor plătite, cu măsurarea conversiilor pornită după consimțământ, ca bugetul să fie optimizat pe cereri reale.",
      },
    ],
    metrics: [
      { label: "Greutate pagină", value: "180 KB", hint: "HTML + CSS + JS comprimat — de ~15× mai ușoară decât media web" },
      { label: "Răspuns server", value: "0,87 s", hint: "măsurat live pe pagina de campanie" },
      { label: "Timp până la primul byte", value: "sub 150 ms", hint: "infrastructură cloud modernă, cu cache global în față" },
      { label: "Redirecturi 301", value: "124", hint: "câte un URL vechi păstrat pentru fiecare articol migrat" },
    ],
    deliverables: [
      { label: "Pagini și secțiuni", count: "15+" },
      { label: "Articole migrate", count: "124" },
      { label: "Formulare de brief", count: "4" },
      { label: "Secțiuni în panoul de admin", count: "7" },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "CDN global de imagini și video",
      "Email tranzacțional",
      "Panou de administrare propriu",
      "Date structurate Schema.org",
      "Măsurarea conversiilor",
      "Infrastructură cloud",
    ],
    faq: [
      {
        question: "S-au pierdut pozițiile în Google după mutarea de pe WordPress?",
        answer:
          "Nu. Fiecare dintre cele 124 de articole a primit redirect 301 de pe adresa veche pe cea nouă, iar imaginile au fost mutate pe un CDN rapid. Google a urmat redirecturile și a păstrat autoritatea câștigată.",
      },
      {
        question: "Clientul poate publica singur, fără programator?",
        answer:
          "Da — tot conținutul se administrează din panoul propriu: articole cu editor vizual și poze, portofoliu video, testimoniale, date de contact și promoții. Modificările apar instant pe site.",
      },
      {
        question: "Cum ajung cererile clienților la agenție?",
        answer:
          "Fiecare brief completat pe site ajunge simultan pe email și în panoul de administrare, iar clientul primește automat o confirmare. Oferta pleacă apoi dintr-un singur click, pe email sau pe WhatsApp — cum a cerut clientul în formular.",
      },
      {
        question: "Ce înseamnă optimizare pentru motoarele AI?",
        answer:
          "Pe lângă SEO-ul clasic pentru Google, site-ul are date structurate și un fișier llms.txt, iar crawlerele ChatGPT, Perplexity și Claude au acces — astfel încât serviciile agenției să poată fi recomandate și în răspunsurile asistenților AI.",
      },
    ],
  },
  "asociatia-b-right-media": {
    tagline:
      "Site nou pentru un ONG din Botoșani: mutat de pe un WordPress atacat pe un site HTML rapid, cu panou de administrare propriu și editare direct pe pagină, fără să se piardă nimic din conținut.",
    challenge:
      "Site-ul asociației era pe WordPress, cu temă și Elementor, și fusese atacat și spart. Trebuia un site sigur, care să nu mai depindă de pluginuri, dar care să păstreze anii de articole, proiecte și fotografii și adresele deja găsite în Google.",
    solution:
      "Am făcut un site nou, cu design de la zero, ale cărui pagini sunt generate gata făcute și servite direct, plus un panou de administrare scris de noi, pe hostingul existent al asociației. Am mutat tot conținutul, am pus redirecționări de pe adresele vechi și am păstrat WordPress-ul vechi pe server.",
    highlights: [
      "Site HTML rapid, fără pluginuri",
      "Panou de administrare propriu (/admin)",
      "Editare direct pe pagină",
      "44 de articole și proiecte mutate",
      "Redirecționări de pe adresele vechi",
      "Poze WebP în mai multe mărimi, automat",
      "Antete de securitate (HSTS, CSP)",
      "Blocare după încercări greșite de logare",
      "Copie de siguranță zilnică a datelor",
      "Date structurate pentru Google",
      "Fișier llms.txt pentru asistenții AI",
      "Design în culorile siglei, cu poze reale",
    ],
    objectives: [
      "Un site care să nu mai poată fi spart prin pluginuri",
      "Tot conținutul vechi păstrat",
      "Conținut schimbat ușor, fără cunoștințe tehnice",
      "Site rapid pe telefon",
    ],
    results: [
      { label: "Prima pagină pe telefon", value: "6,2 → 1,4 MB" },
      { label: "Articole și proiecte mutate", value: "44" },
      { label: "Pluginuri WordPress", value: "0" },
    ],
    process: [],
    metrics: [],
    deliverables: [
      { label: "Site nou", count: "1" },
      { label: "Panou de administrare", count: "Da" },
      { label: "Editare pe pagină", count: "Da" },
      { label: "Articole mutate", count: "44" },
    ],
    client: "Asociația B-Right Media",
    duration: undefined,
    teamSize: undefined,
    industry: "ONG / Non-profit",
    year: "2026",
    services: ["Dezvoltare web", "Migrare de pe WordPress", "Panou de administrare", "Securitate", "SEO & AI"],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "SQLite", "WebP", "Schema.org"],
    gallery: [
      { group: "Site-ul", src: "/proiecte/asociatia-b-right-media/home.jpg", title: "Prima pagină", caption: "Slider cu fotografii reale din proiectele asociației și scurtături spre ce urmează." },
      { group: "Site-ul", src: "/proiecte/asociatia-b-right-media/despre.jpg", title: "Despre noi", caption: "Pagina asociației, cu galeria care se mișcă și echipa." },
      { group: "Site-ul", src: "/proiecte/asociatia-b-right-media/evenimente.jpg", title: "Evenimente", caption: "Evenimentele asociației, adăugate din panou." },
      { group: "Site-ul", src: "/proiecte/asociatia-b-right-media/articol.jpg", title: "Articol", caption: "Fiecare articol și proiect mutat de pe site-ul vechi, cu poze și distribuire." },
      { group: "Site-ul", src: "/proiecte/asociatia-b-right-media/blog.jpg", title: "Blog", caption: "Toate articolele, cu filtre pe categorii." },
      { group: "Panoul", src: "/proiecte/asociatia-b-right-media/admin-bord.jpg", title: "Panoul de administrare", caption: "Pagina de start a panoului, cu ultimele schimbări." },
      { group: "Panoul", src: "/proiecte/asociatia-b-right-media/admin-articole.jpg", title: "Articole și proiecte", caption: "Lista articolelor, cu căutare și adăugare rapidă." },
      { group: "Panoul", src: "/proiecte/asociatia-b-right-media/admin-prima.jpg", title: "Prima pagină", caption: "Fiecare secțiune a primei pagini se schimbă din panou." },
      { group: "Panoul", src: "/proiecte/asociatia-b-right-media/editare-pe-pagina.jpg", title: "Editare direct pe pagină", caption: "Cât ești logat, dai click pe un text sau pe o poză de pe site și o schimbi pe loc." },
    ],
    faq: [
      {
        question: "Puteți muta un site de ONG de pe WordPress fără să pierd conținutul?",
        answer: "Da. La B-Right Media am mutat 44 de articole și proiecte, evenimentele și paginile, cu redirecționări de pe adresele vechi, ca linkurile din Google să meargă mai departe.",
      },
      {
        question: "De ce e mai sigur decât WordPress?",
        answer: "Paginile vizitatorilor sunt generate gata făcute și servite direct, fără pluginuri sau teme care să poată fi atacate. Panoul are parole criptate, blocare după încercări greșite și copie de siguranță zilnică.",
      },
      {
        question: "Pot schimba singur textele și pozele?",
        answer: "Da, din panoul de administrare sau direct pe pagină: cât ești logat, apare butonul „Editează pagina”, dai click pe text sau pe poză, schimbi și salvezi.",
      },
    ],
  },
  "creare-website-asociatia-h-a-p-py": {
    tagline:
      "Platformă pentru rezervări evenimente la o asociație care schimbă vieți.",
    challenge:
      "Asociația H.A.P.PY avea nevoie de un site modern care să permită rezervarea automată de locuri la evenimente și workshopuri, fără ca echipa să răspundă manual la fiecare cerere.",
    solution:
      "Am construit o platformă completă cu sistem de rezervare online integrat, calendar dinamic de evenimente, formulare de înscriere custom, panou de administrare pentru echipa asociației și design emoțional care reflectă misiunea lor.",
    highlights: [
      "Sistem rezervări online",
      "Calendar evenimente dinamic",
      "Admin panel custom",
      "Formulare înscriere",
      "Mobile-first design",
    ],
    results: [
      { label: "Rezervări", value: "100%" },
      { label: "Automatizare", value: "24/7" },
      { label: "Satisfacție", value: "5/5" },
    ],
    client: "Asociația H.A.P.PY",
    industry: "Non-profit",
    duration: "6 săptămâni",
    teamSize: "4 specialiști",
    objectives: [
      "Automatizarea completă a procesului de rezervări evenimente",
      "Eliminarea răspunsurilor manuale pe email/telefon",
      "Vizibilitate crescută pentru workshopuri și programe",
      "Un admin panel pe care echipa să-l folosească fără training tehnic",
    ],
    process: [
      {
        title: "Discovery & research",
        description:
          "Interviuri cu echipa asociației, analiza competitorilor non-profit și definirea userflow-ului pentru rezervări.",
        duration: "Săptămâna 1",
      },
      {
        title: "UX & design emoțional",
        description:
          "Wireframing, design system cu paletă caldă și prototipuri interactive validate cu echipa H.A.P.PY.",
        duration: "Săptămânile 2-3",
      },
      {
        title: "Dezvoltare & integrări",
        description:
          "Implementare WordPress custom, sistem rezervări proprietar, email notifications, integrare calendar dinamic.",
        duration: "Săptămânile 3-5",
      },
      {
        title: "Testare & lansare",
        description:
          "QA pe mobile/desktop, training pentru administratori și go-live cu suport dedicat prima lună.",
        duration: "Săptămâna 6",
      },
    ],
    technologies: ["WordPress", "PHP", "Tailwind", "Custom booking", "Google Calendar API"],
    testimonial: {
      quote:
        "Echipa Imperial Media a înțeles imediat ce ne doream. Sistemul de rezervări ne-a salvat zeci de ore pe săptămână.",
      author: "Echipa H.A.P.PY",
      role: "Asociația H.A.P.PY",
    },
    services: ["Web development", "UI/UX design", "Branding", "Mentenanță"],
  },
  "dream-cleaning": {
    tagline:
      "Site de curățenie și DDD care captează lead-uri non-stop în zona locală.",
    challenge:
      "Firmă de curățenie cu zero prezență online. Clienții o găseau doar din gură în gură, iar ofertele se pierdeau pe telefon.",
    solution:
      "10+ pagini de prezentare, logo custom, optimizare SEO locală pentru termeni de căutare relevanți, campanii PPC targetate, formular de ofertă automatizat.",
    highlights: [
      "SEO local",
      "Campanii PPC",
      "Logo design",
      "Social Media",
      "Mentenanță inclusă",
    ],
    results: [
      { label: "Trafic", value: "+250%" },
      { label: "Lead-uri", value: "+180%" },
      { label: "Conversii", value: "+140%" },
    ],
    client: "Dream Cleaning",
    industry: "Servicii curățenie & DDD",
    duration: "5 săptămâni",
    teamSize: "3 specialiști",
    objectives: [
      "Prezență online profesionistă de la zero",
      "Captare lead-uri 24/7 prin formular de ofertă",
      "Top 3 Google pentru termeni locali de curățenie",
      "Identitate vizuală coerentă cu brand-ul firmei",
    ],
    process: [
      {
        title: "Brand discovery",
        description:
          "Workshop cu fondatorii, audit competiție locală și definirea tonului de comunicare.",
      },
      {
        title: "Branding & logo",
        description:
          "Moodboard, logo în 3 variante, ghid de stil și paletă cromatică aplicată pe toate asset-urile.",
      },
      {
        title: "Dezvoltare website",
        description:
          "10+ pagini custom cu design personalizat, formular ofertă inteligent, optimizare Core Web Vitals.",
      },
      {
        title: "SEO & PPC",
        description:
          "Keyword research local, on-page SEO complet, lansare campanii Google Ads cu tracking conversii.",
      },
    ],
    technologies: ["WordPress", "Elementor Pro", "Google Ads", "Search Console", "Meta Ads"],
    testimonial: {
      quote:
        "Au reușit să transforme o afacere necunoscută online într-un brand pe care clienții îl caută pe nume. Merită fiecare leu.",
      author: "Dream Cleaning",
      role: "Echipa Dream Cleaning",
    },
    services: ["Web development", "Branding", "SEO", "Google Ads", "Mentenanță"],
  },
  "ionut-bogdan-carausu": {
    tagline:
      "Site personal pentru un poet și militant civic — identitate premium.",
    challenge:
      "Personalitate publică fără un hub central unde să-și adune poeziile, proiectele și evenimentele pe care le organizează.",
    solution:
      "Website de tip brand personal cu secțiuni dedicate pentru activități, portofoliu, blog și contact direct. Design emoțional, foto editorial.",
    highlights: [
      "Brand personal",
      "Foto editorial",
      "Blog integrat",
      "SEO nume",
      "Social linked",
    ],
  },
  "botosaneanul-ro": {
    tagline:
      "Platformă de știri cu audiență masivă, optimizată pentru viteză și AdSense.",
    challenge:
      "Publicație online care avea nevoie de un redesign complet pentru a crește engagement-ul și veniturile din advertising.",
    solution:
      "Arhitectură modernă cu încărcare <1s, layout editorial premium, integrare Google News, zone de ads optimizate, panou de redactori simplu.",
    highlights: [
      "Viteză <1s",
      "Google News",
      "AdSense optim",
      "Editor UI",
      "Categorii dinamice",
    ],
  },
  "clinica-sfantul-nicolae": {
    tagline:
      "Site pentru clinică medicală — încredere + programări online rapide.",
    challenge:
      "Clinică cu mai multe specializări care avea nevoie de un site curat, profesional și un sistem simplu pentru pacienți să-și ia programare fără telefon.",
    solution:
      "Design clean medical, pagini dedicate fiecărei specializări, formular programări cu notificare automată către echipă, secțiune doctori, recenzii pacienți.",
    highlights: [
      "Programări online",
      "Pagini specializări",
      "Echipă doctori",
      "Recenzii pacienți",
      "Design medical",
    ],
  },
  "trafyt-ro": {
    tagline:
      "Soluție analytics pentru monitorizare trafic și statistici în timp real.",
    challenge:
      "Produs SaaS care avea nevoie de un landing care să explice clar beneficiile și să converteze vizitatori în trial-uri plătite.",
    solution:
      "Landing high-conversion cu features showcase, pricing tables, formular sign-up optimizat, demo video, testimoniale.",
    highlights: [
      "SaaS landing",
      "Pricing tables",
      "Sign-up optim",
      "Demo video",
      "A/B ready",
    ],
  },
  "asociatia-autism-botosani": {
    tagline:
      "Platformă pentru o asociație care luptă pentru copiii cu autism.",
    challenge:
      "Asociație care avea nevoie urgent de o platformă de donații online + vizibilitate pentru evenimentele de strângere de fonduri.",
    solution:
      "Site emoțional cu buton prominent de donație, platformă pentru evenimente, secțiune pentru părinți, contact direct.",
    highlights: [
      "Platformă donații",
      "Evenimente online",
      "Zonă părinți",
      "Știri",
      "Social strong",
    ],
  },
  "dream-movers-botosani": {
    tagline:
      "Firmă de mutări cu rezervare online și calculator de cost.",
    challenge:
      "Firmă de mutări care pierdea clienți din cauza lipsei unei modalități simple de a cere ofertă online.",
    solution:
      "Formular inteligent de estimare cost, calendar rezervări, flotă afișată vizual, testimoniale clienți, optimizare mobile pentru cererile rapide.",
    highlights: [
      "Estimare cost",
      "Rezervări online",
      "Flotă vizuală",
      "Mobile-first",
      "SEO local",
    ],
  },
  "gospodarasul-ro": {
    tagline: "Magazin online cu 500+ produse agro-food și livrare rapidă.",
    challenge:
      "Tranziție de la vânzare offline la eCommerce complet — catalog mare, inventar variabil, livrare diversă.",
    solution:
      "Magazin online cu panou admin pentru inventar, multiple metode de plată, integrare curier, zone de livrare, cupoane promoționale.",
    highlights: [
      "500+ produse",
      "Plăți online",
      "Integrare curier",
      "Cupoane promo",
      "Admin inventar",
    ],
  },
  "fundraising-academy": {
    tagline:
      "Platformă educațională pentru traineri în fundraising — cursuri și webinarii.",
    challenge:
      "Academie care voia să livreze cursuri online și să gestioneze comunitatea de cursanți într-un singur loc.",
    solution:
      "Platformă LMS customizată, cont utilizator, plăți cursuri, webinarii live, certificate automate la finalizare, forum discuții.",
    highlights: [
      "LMS custom",
      "Plăți cursuri",
      "Webinarii live",
      "Certificate",
      "Forum discuții",
    ],
  },
  "transport-marfa-mutari-botosani": {
    tagline:
      "Platformă pentru transport marfă și mutări — focus pe conversii telefonice.",
    challenge:
      "Firmă care avea nevoie să captureze cereri de ofertă cât mai rapid prin telefon sau formular.",
    solution:
      "Landing optimizat cu buton apel permanent vizibil, formular ofertă instant, galeria flotei, zonă clienți recurenți.",
    highlights: ["CTA telefon", "Ofertă instant", "Galerie flotă", "SEO local"],
  },
  "group-extra-site-de-prezentare": {
    tagline:
      "Site corporate pentru firmă de instalații — prezentare premium servicii.",
    challenge:
      "Firmă cu portofoliu divers care avea nevoie de un hub clar pentru toate serviciile oferite.",
    solution:
      "Site corporate multi-serviciu, pagini dedicate per specializare, portofoliu cu studii de caz, formular contact per serviciu.",
    highlights: [
      "Multi-serviciu",
      "Studii de caz",
      "Contact smart",
      "Corporate feel",
    ],
  },
  "cununa-film": {
    tagline:
      "Site pentru o echipă de videografie nunți — portofoliu cinematic.",
    challenge:
      "Cineaști care aveau nevoie de un portofoliu care să transmită emoție și să convertească browse-uitori în rezervări.",
    solution:
      "Hero cinematic cu autoplay video, portofoliu interactiv cu preview, formular rezervare cu calendar, pachete servicii.",
    highlights: [
      "Autoplay video",
      "Portofoliu interactiv",
      "Rezervări calendar",
      "Pachete vizuale",
    ],
  },
};

// Helper: case study pentru proiecte fără override explicit
export function getDefaultCaseStudy(
  title: string,
  categories: string[]
): ProjectOverride {
  const hasEcommerce = categories.some((c) =>
    /magazin|ecom|shop/i.test(c)
  );
  const hasMarketing = categories.some((c) =>
    /marketing|pr|promovare/i.test(c)
  );
  const hasMaintenance = categories.some((c) =>
    /mentenanț|admin/i.test(c)
  );
  const hasBranding = categories.some((c) => /brand/i.test(c));

  // Industrie inferată din categorii / titlu
  const industry = /asocia[țt]ia|fundraising/i.test(title)
    ? "Non-profit"
    : hasEcommerce
      ? "eCommerce"
      : /clinic|medical|doctor/i.test(title)
        ? "Medical"
        : /expres|news|ziar|botosanean/i.test(title)
          ? "Media & Publicații"
          : "Business local";

  const services: string[] = ["Web development"];
  if (hasBranding) services.push("Branding");
  if (hasMarketing) services.push("SEO", "PR & Marketing");
  if (hasEcommerce) services.push("eCommerce setup");
  if (hasMaintenance) services.push("Mentenanță");

  return {
    tagline: hasEcommerce
      ? `Magazin online complet livrat pentru ${title}.`
      : `Prezență digitală premium livrată pentru ${title}.`,
    challenge: `${title} avea nevoie de o prezență online care să reflecte profesionalismul afacerii și să atragă clienți noi.`,
    solution: `Am livrat un site modern, optimizat pentru toate dispozitivele, cu design personalizat și toate funcționalitățile necesare.${hasMarketing ? " Am adăugat și o strategie de promovare pentru vizibilitate crescută." : ""}${hasMaintenance ? " Oferim mentenanță continuă pentru funcționare impecabilă." : ""}`,
    highlights: categories.slice(0, 5),
    industry,
    duration: hasEcommerce ? "8 săptămâni" : "4 săptămâni",
    teamSize: "3 specialiști",
    objectives: [
      "Prezență online profesionistă, diferențiată de competiție",
      "Experiență de utilizare rapidă și clară pe mobile & desktop",
      hasMarketing
        ? "Vizibilitate crescută în motoarele de căutare locale"
        : "Comunicare clară a valorii business-ului",
      hasEcommerce
        ? "Flux de comandă simplu, cu mai multe metode de plată"
        : "Formular de contact optimizat pentru conversii",
    ],
    process: [
      {
        title: "Discovery & research",
        description:
          "Am analizat business-ul, competiția și publicul țintă pentru a defini strategia de comunicare.",
        duration: "Săptămâna 1",
      },
      {
        title: "Design & prototip",
        description:
          "Wireframing, moodboard și mockup-uri în high-fidelity, aprobate împreună cu clientul înainte de dev.",
        duration: "Săptămâna 2",
      },
      {
        title: "Dezvoltare",
        description:
          "Implementare pixel-perfect, optimizări performanță, SEO tehnic și integrări cu serviciile clientului.",
        duration: "Săptămânile 2-4",
      },
      {
        title: "Lansare & suport",
        description:
          "Testare pe dispozitive reale, setup analytics, training admin și suport post-lansare.",
        duration: "Săptămâna 4",
      },
    ],
    technologies: hasEcommerce
      ? ["WordPress", "WooCommerce", "Stripe", "Tailwind", "Google Analytics"]
      : ["WordPress", "Elementor", "Tailwind", "Google Analytics", "Search Console"],
    services,
    deliverables: [
      { label: "Pagini custom", count: "8+" },
      { label: "Iterații design", count: "3" },
      { label: "Dispozitive testate", count: "15+" },
      { label: "Ore suport post-launch", count: "30" },
    ],
    metrics: [
      { label: "Lighthouse Performance", value: "95+", hint: "Mobile & desktop" },
      { label: "Largest Contentful Paint", value: "<1.5s" },
      { label: "Core Web Vitals", value: "Passed" },
      { label: "SEO Score", value: "100/100" },
    ],
    faq: [
      {
        question: "Cât durează un proiect similar?",
        answer:
          "În medie între 4 și 8 săptămâni, în funcție de complexitate, numărul de pagini și integrările necesare. Îți dăm un timeline exact după prima discuție.",
      },
      {
        question: "Ce include prețul final?",
        answer:
          "Totul: design custom, dezvoltare, domeniu + hosting în primul an, SSL, setup analytics, optimizări de bază SEO și instrucțiuni pentru admin. Fără costuri ascunse.",
      },
      {
        question: "Pot modifica singur conținutul după lansare?",
        answer:
          "Da. Primești acces la un panou de administrare simplu + un scurt training video. În plus, ai 30 de zile de suport gratuit pentru orice întrebare.",
      },
      {
        question: "Oferiți mentenanță pe termen lung?",
        answer:
          "Absolut. Avem pachete de mentenanță lunară care includ update-uri, backup-uri, monitorizare uptime și modificări minore — fără stres pentru tine.",
      },
    ],
  };
}

// Extrage anul din URL-ul imaginilor WP: .../wp-content/uploads/YYYY/MM/...
export function extractYearFromImages(images?: string[]): string | null {
  if (!images || images.length === 0) return null;
  const match = images[0].match(/\/uploads\/(\d{4})\//);
  return match ? match[1] : null;
}

// Extrage luna din URL WP (pentru sortare mai fină in cadrul aceluiași an).
export function extractMonthFromImages(images?: string[]): number {
  if (!images || images.length === 0) return 0;
  const match = images[0].match(/\/uploads\/\d{4}\/(\d{2})\//);
  return match ? parseInt(match[1], 10) : 0;
}

// Sortează proiectele descrescător după an + lună (cele mai noi primele).
// Proiectele "featured" (SaaS-uri noi) rămân mereu PRIMELE, în ordinea dată.
const FEATURED_KEYS = [
  "the-nest-botosani",
  "valeriu-iftime",
  "teona-ariana",
  "clinica-sf-gheorghe",
  "sarami-media",
  "nexit-marketplace",
  "invofyx-facturare",
  "cardova-carti-vizita",
  "coursbit-cursuri",
  "edulynk-fise-teste",
  "ebooklygoods",
  "asociatia-b-right-media",
];

export function sortProjectsNewestFirst<
  T extends { wpImages?: string[]; key?: string }
>(projects: T[]): T[] {
  return [...projects].sort((a, b) => {
    const fa = FEATURED_KEYS.indexOf((a as any).key ?? "");
    const fb = FEATURED_KEYS.indexOf((b as any).key ?? "");
    // Featured înaintea tuturor, în ordinea din FEATURED_KEYS
    if (fa !== -1 && fb !== -1) return fa - fb;
    if (fa !== -1) return -1;
    if (fb !== -1) return 1;
    const yearA = parseInt(extractYearFromImages(a.wpImages) ?? "0", 10);
    const yearB = parseInt(extractYearFromImages(b.wpImages) ?? "0", 10);
    if (yearA !== yearB) return yearB - yearA;
    return extractMonthFromImages(b.wpImages) - extractMonthFromImages(a.wpImages);
  });
}
