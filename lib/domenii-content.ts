// Conținut propriu pentru paginile „Creare site <domeniu>” (/creare-site/<slug>).

export interface Domeniu {
  slug: string;
  name: string; // pentru titlu: „restaurant”
  chip: string;
  keyword: string; // cuvântul cheie principal: „creare site restaurant”
  intro: string;
  needs: string[]; // ce funcții are site-ul
  paragraphs: string[]; // de ce contează, specific domeniului
  faqs: { q: string; a: string }[];
}

export const DOMENII: Domeniu[] = [
  {
    slug: "restaurant",
    name: "restaurant",
    chip: "🍽️ Site pentru restaurant",
    keyword: "creare site restaurant",
    intro: "Imperial Media face site-uri pentru restaurante, pizzerii, cafenele și firme de catering, de la 1.500 lei: meniu ușor de actualizat, rezervări sau comenzi online, galerie foto, program și hartă. Fiecare site e construit de la zero, fără șabloane, gata în aproximativ două săptămâni.",
    needs: [
      "Meniu online, cu prețuri și fotografii, ușor de modificat",
      "Rezervări de mese sau comenzi online, la cerere",
      "Galerie cu localul și preparatele",
      "Program, adresă, hartă și buton de sunat direct de pe telefon",
      "Legături către Facebook, Instagram și platformele de livrare",
      "Pagini pentru evenimente, meniul zilei sau oferte speciale",
    ],
    paragraphs: [
      "Cei mai mulți clienți caută restaurantul pe telefon, chiar înainte să plece de acasă. Vor să vadă rapid meniul, prețurile, programul și cum ajung. Un site rapid, cu meniul la vedere, îi convinge să vină la tine, nu la vecinul care are doar o pagină de Facebook.",
      "Cu un site propriu primești și comenzi sau rezervări direct, fără comisioanele platformelor de livrare.",
    ],
    faqs: [
      { q: "Cât costă un site pentru restaurant?", a: "Un site de prezentare pentru restaurant pornește de la 1.500 lei, cu meniu, galerie, program și hartă. Rezervările sau comenzile online se adaugă la cerere, iar un magazin complet cu comenzi pornește de la 3.000 lei." },
      { q: "Pot modifica singur meniul pe site?", a: "Da. Meniul se actualizează dintr-un panou simplu: adaugi, scoți sau schimbi prețuri fără cunoștințe tehnice." },
      { q: "Pot primi comenzi online fără platformele de livrare?", a: "Da. Putem adăuga comenzi online direct pe site, ca să nu mai plătești comision la fiecare comandă." },
    ],
  },
  {
    slug: "salon-frizerie",
    name: "salon și frizerie",
    chip: "💇 Site pentru salon",
    keyword: "creare site salon",
    intro: "Imperial Media face site-uri pentru saloane de înfrumusețare, frizerii, saloane de unghii și cosmetică, de la 1.500 lei, cu programări online, listă de servicii și prețuri, galerie cu lucrări și echipă. Fiecare site e construit de la zero, fără șabloane.",
    needs: [
      "Programări online: clientul alege serviciul, ora și specialistul",
      "Listă de servicii cu prețuri și durată",
      "Galerie cu lucrări înainte și după",
      "Prezentarea echipei",
      "Recenzii ale clienților și legături spre Instagram",
      "Buton de sunat și WhatsApp",
    ],
    paragraphs: [
      "Clienții de salon vor să se programeze la orice oră, nu doar când răspunzi la telefon. Cu programările online pe site umpli golurile din agendă și nu mai pierzi clienți care sună când ai mâinile ocupate.",
      "Galeria de lucrări e cea mai bună reclamă: oamenii aleg salonul după ce văd rezultatele.",
    ],
    faqs: [
      { q: "Cât costă un site pentru salon sau frizerie?", a: "Un site de prezentare pornește de la 1.500 lei. Programările online se adaugă ca opțiune, iar prețul exact îl primești în ofertă." },
      { q: "Cum funcționează programările online pe site?", a: "Clientul alege serviciul, ziua și ora libere, eventual specialistul, și primește confirmare. Tu vezi toate programările într-un singur loc." },
      { q: "Pot pune prețurile serviciilor pe site?", a: "Da, și le poți modifica singur oricând dintr-un panou simplu." },
    ],
  },
  {
    slug: "medical",
    name: "cabinet medical și clinică",
    chip: "🩺 Site pentru cabinet medical",
    keyword: "creare site medical",
    intro: "Imperial Media face site-uri pentru cabinete medicale, stomatologice, clinici și laboratoare, de la 1.500 lei, cu programări online, prezentarea medicilor și a serviciilor, prețuri și informații pentru pacienți. Fiecare site e construit de la zero, fără șabloane, cu grijă pentru datele personale.",
    needs: [
      "Programări online pentru consultații",
      "Prezentarea medicilor: specialitate, experiență, program",
      "Servicii și tarife, clar explicate",
      "Informații pentru pacienți: pregătire pentru analize, întrebări frecvente",
      "Pagini de confidențialitate și consimțământ pentru datele personale",
      "Hartă, program și contact rapid",
    ],
    paragraphs: [
      "Pacienții caută medicul pe internet și aleg cabinetul care le inspiră încredere. Un site clar, cu medicii prezentați, prețurile la vedere și programare online, îi convinge să te aleagă.",
      "Datele de sănătate sunt sensibile, așa că formularele și programările sunt făcute cu atenție la protecția datelor personale.",
    ],
    faqs: [
      { q: "Cât costă un site pentru cabinet medical?", a: "Un site de prezentare pentru cabinet medical pornește de la 1.500 lei. Programările online și alte funcții se adaugă la cerere și primești prețul exact în ofertă." },
      { q: "Se pot face programări online pe site-ul clinicii?", a: "Da. Pacientul alege medicul, ziua și ora libere, iar clinica vede programările într-un singur loc." },
      { q: "Site-ul respectă regulile de protecție a datelor?", a: "Da. Includem politica de confidențialitate, consimțământul pentru date și formulare care cer doar datele necesare." },
    ],
  },
  {
    slug: "avocat",
    name: "avocat și cabinet de avocatură",
    chip: "⚖️ Site pentru avocat",
    keyword: "creare site avocat",
    intro: "Imperial Media face site-uri pentru avocați, cabinete și societăți de avocatură, notari și consultanți juridici, de la 1.500 lei: domenii de practică, prezentarea avocaților, articole juridice și formular de contact pentru consultații. Fiecare site e construit de la zero, fără șabloane, sobru și profesionist.",
    needs: [
      "Domeniile de practică, explicate pe înțelesul clienților",
      "Prezentarea avocaților și a experienței",
      "Formular de solicitare a unei consultații",
      "Blog cu articole juridice, care aduc clienți din Google",
      "Design sobru, care inspiră încredere",
      "Respectarea regulilor profesiei privind publicitatea",
    ],
    paragraphs: [
      "Oamenii caută avocat pe Google atunci când au o problemă concretă, de exemplu un divorț, o moștenire sau un litigiu. Un site care explică pe înțeles fiecare domeniu de practică și are articole utile apare în acele căutări.",
      "Textele sunt informative și sobre, potrivite cu regulile de publicitate ale profesiei.",
    ],
    faqs: [
      { q: "Cât costă un site pentru avocat?", a: "Un site de prezentare pentru avocat sau cabinet de avocatură pornește de la 1.500 lei, cu domenii de practică, prezentarea avocaților și formular de contact. Blogul juridic se poate adăuga la cerere." },
      { q: "Mă ajută un blog juridic să găsesc clienți?", a: "Da. Articolele care răspund la întrebări reale („cum se împarte o moștenire”, „cât durează un divorț”) apar în căutările Google și aduc oameni care au nevoie de un avocat." },
      { q: "Site-ul respectă regulile profesiei?", a: "Da. Textele sunt informative și sobre, fără promisiuni de rezultat, potrivite cu regulile de publicitate ale avocaților." },
    ],
  },
  {
    slug: "service-auto",
    name: "service auto și piese auto",
    chip: "🔧 Site pentru service auto",
    keyword: "creare site service auto",
    intro: "Imperial Media face site-uri pentru service-uri auto, vulcanizări, ITP, spălătorii și magazine de piese auto, de la 1.500 lei: servicii și prețuri orientative, programări online, galerie și contact rapid. Pentru piese auto facem magazin online de la 3.000 lei.",
    needs: [
      "Lista de servicii: mecanică, electrică, tinichigerie, vopsitorie, ITP, vulcanizare",
      "Programări online pentru reparații sau ITP",
      "Prețuri orientative pentru lucrările frecvente",
      "Galerie cu atelierul și lucrările",
      "Buton de sunat și WhatsApp, hartă cu locația",
      "Pentru piese auto: magazin online cu căutare după mașină sau cod",
    ],
    paragraphs: [
      "Când mașina are o problemă, omul caută pe telefon „service auto” în zona lui și sună primul care pare de încredere. Un site rapid, cu serviciile clare și buton de sunat, te pune înaintea celorlalți.",
      "Pentru magazinele de piese, un magazin online cu căutare bună aduce comenzi din tot județul, nu doar de la cei care trec pe la tejghea.",
    ],
    faqs: [
      { q: "Cât costă un site pentru service auto?", a: "Un site de prezentare pentru service auto pornește de la 1.500 lei. Programările online se adaugă la cerere. Un magazin online de piese auto pornește de la 3.000 lei." },
      { q: "Pot primi programări pentru ITP sau reparații prin site?", a: "Da. Clientul alege serviciul, ziua și ora, iar tu primești programarea imediat." },
      { q: "Faceți magazine online de piese auto?", a: "Da, de la 3.000 lei, cu categorii, căutare și comenzi online. Prețul exact depinde de numărul de produse și de funcții." },
    ],
  },
  {
    slug: "constructii",
    name: "firmă de construcții",
    chip: "🏗️ Site pentru construcții",
    keyword: "creare site firma constructii",
    intro: "Imperial Media face site-uri pentru firme de construcții, renovări, instalații, acoperișuri și amenajări, de la 1.500 lei: lucrări realizate, servicii, zone deservite și formular de cerere de ofertă. Fiecare site e construit de la zero, fără șabloane.",
    needs: [
      "Portofoliu de lucrări realizate, cu fotografii înainte și după",
      "Servicii explicate clar: construcții, renovări, instalații, finisaje",
      "Zonele și localitățile în care lucrezi",
      "Formular de cerere de ofertă, cu poze și dimensiuni",
      "Certificări, autorizări și echipamente",
      "Buton de sunat și WhatsApp",
    ],
    paragraphs: [
      "Clienții care vor să construiască sau să renoveze compară mai multe firme înainte să sune. Câștigă firma care arată lucrări reale, explică clar ce face și primește cereri de ofertă direct de pe site.",
      "Paginile cu zonele deservite te ajută să apari în căutări de genul „firmă construcții” plus orașul sau comuna clientului.",
    ],
    faqs: [
      { q: "Cât costă un site pentru o firmă de construcții?", a: "Un site de prezentare pentru firmă de construcții pornește de la 1.500 lei, cu portofoliu de lucrări, servicii și formular de cerere de ofertă." },
      { q: "Pot primi cereri de ofertă direct pe site?", a: "Da. Clientul descrie lucrarea, poate atașa poze, iar tu primești cererea pe e-mail sau pe telefon." },
      { q: "Pot adăuga singur lucrări noi în portofoliu?", a: "Da, dintr-un panou simplu, cu fotografii și o scurtă descriere." },
    ],
  },
  {
    slug: "imobiliare",
    name: "agenție imobiliară",
    chip: "🏠 Site pentru imobiliare",
    keyword: "creare site agentie imobiliara",
    intro: "Imperial Media face site-uri pentru agenții imobiliare, dezvoltatori și agenți independenți: anunțuri de vânzare și închiriere cu filtre, galerii foto, hărți și formulare de vizionare. Un site de prezentare pornește de la 1.500 lei, iar platformele cu anunțuri primesc ofertă după numărul de funcții.",
    needs: [
      "Anunțuri de vânzare și închiriere, cu filtre după zonă, preț și camere",
      "Galerie foto mare și hartă pentru fiecare proprietate",
      "Formular de programare a vizionării",
      "Prezentarea agenților",
      "Pentru dezvoltatori: pagină de proiect cu apartamente disponibile",
      "Panou simplu, din care agenții adaugă anunțuri",
    ],
    paragraphs: [
      "Cumpărătorii și chiriașii caută pe telefon și vor să filtreze repede după zonă și buget. Un site propriu cu anunțuri bine prezentate îți aduce clienți direct, nu doar prin portalurile la care plătești.",
      "Pentru dezvoltatori, o pagină de proiect cu planuri și apartamente disponibile vinde înainte ca blocul să fie gata.",
    ],
    faqs: [
      { q: "Cât costă un site pentru agenție imobiliară?", a: "Un site de prezentare pornește de la 1.500 lei. Un site cu anunțuri, filtre și panou pentru agenți primește ofertă după numărul de funcții. Estimarea este gratuită." },
      { q: "Pot adăuga singur anunțurile?", a: "Da. Agenții adaugă anunțuri cu fotografii, preț și descriere dintr-un panou simplu." },
      { q: "Faceți site-uri pentru proiecte rezidențiale?", a: "Da. Facem pagini de prezentare pentru proiecte, cu planuri, apartamente disponibile și formular de contact." },
    ],
  },
  {
    slug: "contabilitate",
    name: "firmă de contabilitate",
    chip: "📊 Site pentru contabilitate",
    keyword: "site firma contabilitate",
    intro: "Imperial Media face site-uri pentru firme de contabilitate, experți contabili, consultanți fiscali și firme de salarizare, de la 1.500 lei: servicii și pachete, prezentarea echipei, articole despre noutățile fiscale și formular de ofertă. Fiecare site e construit de la zero, fără șabloane.",
    needs: [
      "Servicii și pachete: contabilitate, salarizare, înființări, consultanță fiscală",
      "Formular de cerere de ofertă după tipul firmei",
      "Articole despre noutățile fiscale, care aduc clienți din Google",
      "Prezentarea echipei și a calificărilor",
      "Zonă de documente sau trimiterea documentelor online, la cerere",
      "Contact rapid și hartă",
    ],
    paragraphs: [
      "Antreprenorii își caută contabil când înființează o firmă sau când nu mai sunt mulțumiți de cel vechi. Îl aleg pe cel care explică clar ce oferă și cât costă.",
      "Articolele despre schimbările din legislație arată că ești la zi și aduc vizite din Google în fiecare lună.",
    ],
    faqs: [
      { q: "Cât costă un site pentru firmă de contabilitate?", a: "Un site de prezentare pentru firmă de contabilitate pornește de la 1.500 lei, cu servicii, pachete, prezentarea echipei și formular de ofertă." },
      { q: "Mă ajută articolele să găsesc clienți?", a: "Da. Articolele care explică noutățile fiscale apar în căutările Google și aduc antreprenori care au nevoie de contabil." },
      { q: "Pot primi documente de la clienți prin site?", a: "Da, la cerere putem adăuga o zonă prin care clienții trimit documentele online." },
    ],
  },
  {
    slug: "hotel-pensiune-turism",
    name: "hotel, pensiune și agenție de turism",
    chip: "🏨 Site pentru turism",
    keyword: "creare site hotel",
    intro: "Imperial Media face site-uri pentru hoteluri, pensiuni, cabane și agenții de turism, de la 1.500 lei: camere și tarife, galerie foto, cereri de rezervare directă, atracții din zonă și variante în mai multe limbi. Fiecare site e construit de la zero, fără șabloane.",
    needs: [
      "Camere sau oferte, cu fotografii, dotări și tarife",
      "Cereri de rezervare directă, fără comisioanele platformelor",
      "Galerie foto mare, cu locul și împrejurimile",
      "Atracții și activități din zonă",
      "Site în mai multe limbi, la cerere",
      "Pentru agenții: pachete și oferte de călătorie, ușor de actualizat",
    ],
    paragraphs: [
      "Turiștii găsesc adesea pensiunea pe o platformă de rezervări, dar apoi caută site-ul ei ca să rezerve direct sau să vadă mai multe poze. Fiecare rezervare directă de pe site-ul tău e o rezervare fără comision.",
      "Pentru agenții de turism, ofertele actualizate des și bine prezentate aduc cereri din Google și din rețelele sociale.",
    ],
    faqs: [
      { q: "Cât costă un site pentru pensiune sau hotel?", a: "Un site de prezentare pentru pensiune sau hotel pornește de la 1.500 lei, cu camere, galerie și cereri de rezervare. A doua limbă și alte funcții se adaugă la cerere." },
      { q: "Pot primi rezervări direct, fără comision?", a: "Da. Clienții trimit cererea de rezervare direct de pe site, iar tu o confirmi, fără să plătești comision unei platforme." },
      { q: "Faceți site-uri pentru agenții de turism?", a: "Da, cu pachete și oferte de călătorie pe care le actualizezi singur, plus formular de cerere de ofertă." },
    ],
  },
  {
    slug: "scoala-cursuri",
    name: "școală, grădiniță și cursuri",
    chip: "🎓 Site pentru școli și cursuri",
    keyword: "creare site scoala",
    intro: "Imperial Media face site-uri pentru școli, grădinițe, after-school-uri, centre de cursuri și meditații, de la 1.500 lei: prezentare, anunțuri pentru părinți, înscrieri online și documente. Pentru cursuri online construim și platforme cu conturi, lecții și plăți.",
    needs: [
      "Prezentarea școlii, a programului și a profesorilor",
      "Anunțuri și noutăți pentru părinți și elevi",
      "Înscrieri online și formulare",
      "Documente publice și regulamente",
      "Galerie cu activități",
      "Pentru cursuri online: conturi, lecții video, teste și plăți",
    ],
    paragraphs: [
      "Părinții compară școlile, grădinițele și after-school-urile pe internet înainte să vină în vizită. Un site clar, cu activitățile prezentate și înscriere online, face primul pas mai ușor.",
      "Pentru cursuri și meditații, o platformă proprie permite vânzarea cursurilor online, cu plată și acces automat. Am construit astfel de platforme, cum este Coursbit.",
    ],
    faqs: [
      { q: "Cât costă un site pentru școală sau grădiniță?", a: "Un site de prezentare pentru școală, grădiniță sau after-school pornește de la 1.500 lei, cu anunțuri, galerie și formular de înscriere." },
      { q: "Faceți platforme pentru cursuri online?", a: "Da. Construim platforme cu conturi de elev, lecții, teste și plăți online. Prețul depinde de funcții, iar estimarea este gratuită." },
      { q: "Pot publica singur anunțurile pentru părinți?", a: "Da, dintr-un panou simplu, fără cunoștințe tehnice." },
    ],
  },
  {
    slug: "biserica-parohie",
    name: "biserică și parohie",
    chip: "⛪ Site pentru biserici",
    keyword: "creare site biserica",
    intro: "Imperial Media face site-uri pentru biserici, parohii și mănăstiri, de la 1.500 lei: program de slujbe, anunțuri, istoric și galerie, plus, la cerere, donații online pentru construcție sau pictură, aplicație pe telefon cu notificări și preluarea automată a postărilor de pe Facebook. Am făcut deja un astfel de site pentru Parohia Sf. Cuvioasă Teodora de la Sihla din Botoșani.",
    needs: [
      "Program de slujbe și anunțuri, ușor de actualizat",
      "Donații online cu cardul sau prin transfer, pentru construcție, pictură sau proiecte sociale",
      "Arătarea progresului lucrărilor, ca oamenii să vadă unde merge darul",
      "Aplicație pe telefon, cu notificări pentru veștile parohiei",
      "Postările de pe Facebook preluate automat pe site",
      "Istoric, galerie, pomelnice și contact",
    ],
    paragraphs: [
      "Credincioșii, mai ales cei plecați departe sau în străinătate, vor să afle programul, să trimită un pomelnic sau să ajute la construcția bisericii fără să fie nevoiți să vină în persoană. Un site clar, cu donații online, le face asta simplu.",
      "La Parohia Sf. Cuvioasă Teodora de la Sihla, desenul bisericii se ridică bucată cu bucată pe măsură ce vin darurile, așa că fiecare donator vede cum contribuie.",
    ],
    faqs: [
      { q: "Cât costă un site pentru biserică sau parohie?", a: "Un site de prezentare pentru biserică pornește de la 1.500 lei. Donațiile online, aplicația pe telefon și preluarea automată de pe Facebook se adaugă la cerere și primiți prețul exact în ofertă." },
      { q: "Se pot primi donații online pe site-ul parohiei?", a: "Da, cu cardul sau prin transfer bancar, direct pe site, pentru construcție, pictură sau proiecte sociale." },
      { q: "Ați mai făcut site-uri pentru biserici?", a: "Da, de exemplu pentru Parohia Sf. Cuvioasă Teodora de la Sihla din Botoșani: donații online de la 29 de lei, biserica care se ridică la fiecare dar, aplicație cu notificări și blog preluat automat de pe Facebook." },
    ],
  },
];

export function getDomeniu(slug: string): Domeniu | undefined {
  return DOMENII.find((d) => d.slug === slug);
}
