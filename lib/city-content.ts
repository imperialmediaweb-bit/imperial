// Conținut scris special pentru fiecare oraș, ca paginile de oraș să nu mai fie același
// text cu numele schimbat. Doar fapte reale despre oraș (economie, zone, repere),
// fără cifre inventate. Orașele care nu sunt aici păstrează pagina standard.

export type CityContent = {
  intro: string[];
  businesses: { name: string; need: string }[];
  faqs: { q: string; a: string }[];
};

export const CITY_CONTENT: Record<string, CityContent> = {
  botosani: {
    intro: [
      "Botoșaniul e orașul lui Eminescu, cu un Centru Vechi restaurat, teatru și o viață comercială concentrată în jurul centrului și al Uvertura Mall. Economia stă pe confecții și textile, comerț, agricultură în tot județul și servicii pentru oamenii din oraș și din Dorohoi, Flămânzi sau Săveni.",
      "Aici multe firme încă trăiesc din recomandări, dar clientul nou caută întâi pe telefon: „dentist Botoșani”, „service auto Botoșani”, „catering Botoșani”. Cine are un site clar și profilul Google îngrijit apare primul, pentru că concurența online serioasă e încă mică.",
    ],
    businesses: [
      { name: "Fabrici de confecții (lohn)", need: "site de prezentare în română și engleză, cu capacitate de producție și poze din fabrică, pentru clienți din afară" },
      { name: "Cabinete medicale și stomatologice", need: "pagini pe servicii, programare online și prețuri orientative" },
      { name: "Restaurante, catering, săli de evenimente", need: "meniu, galerie, cerere de ofertă pentru nunți și botezuri" },
      { name: "Service-uri auto și firme de construcții", need: "lista de servicii, zonele acoperite din județ și buton de sunat direct" },
      { name: "Ferme și producători locali", need: "magazin online simplu sau comenzi pe telefon, cu livrare în județ" },
    ],
    faqs: [
      { q: "Aveți birou în Botoșani?", a: "Da, Imperial Media e din Botoșani. Ne putem vedea față în față pentru discuția de început, iar restul proiectului merge online, ca să nu pierzi timp cu drumuri." },
      { q: "Faceți site și pentru firmele din Dorohoi sau din comunele județului?", a: "Da. Lucrăm cu firme din tot județul Botoșani; pagina se poate optimiza pe orașul sau zona în care vrei să te găsească clienții." },
      { q: "Pot să apar și în Botoșani Expres?", a: "Da. La lansarea site-ului primești un articol în Botoșani Expres, ziarul local din rețeaua noastră, cu link spre site-ul tău." },
    ],
  },
  suceava: {
    intro: [
      "Suceava e poarta Bucovinei: Cetatea de Scaun, mănăstirile pictate din jur și aeroportul aduc turiști tot anul, iar Universitatea „Ștefan cel Mare” ține orașul tânăr. Economia combină turismul, industria lemnului, comerțul și serviciile, cu zone comerciale în jurul Iulius Mall și Shopping City.",
      "Pentru pensiunile din Bucovina, rezervarea se decide pe Google cu săptămâni înainte, pe poze și recenzii. Pentru firmele din oraș (Obcini, George Enescu, Burdujeni, Centru), contează să apară la „serviciu + Suceava” pe telefon.",
    ],
    businesses: [
      { name: "Pensiuni și cazări din Bucovina", need: "galerie mare, disponibilitate, rezervare directă fără comision la platforme, în română și engleză" },
      { name: "Firme din industria lemnului și mobilă", need: "catalog de produse, cerere de ofertă și pagină pentru clienți din străinătate" },
      { name: "Cabinete medicale și clinici", need: "programare online și pagini pe specialități" },
      { name: "Restaurante și cafenele din centru", need: "meniu actualizat, rezervări și hartă" },
      { name: "Firme de servicii pentru casă", need: "listă de servicii, zone acoperite (Suceava, Fălticeni, Rădăuți) și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din Bucovina?", a: "Da. Un site de pensiune are nevoie de poze mari, prețuri pe sezon, formular de rezervare direct și variantă în engleză. Rezervările directe te scapă de comisionul platformelor." },
      { q: "Lucrați și cu firme din Rădăuți, Fălticeni sau Câmpulung Moldovenesc?", a: "Da, cu firme din tot județul Suceava. Totul se face online, iar pagina se optimizează pe orașul în care vrei clienți." },
      { q: "Pot apărea și în presa locală din Suceava?", a: "Da. Rețeaua noastră include ziarul local din județul Suceava, iar la lansarea site-ului primești articol de prezentare cu link spre site." },
    ],
  },
  iasi: {
    intro: [
      "Iașiul e cel mai mare centru universitar și medical din Moldova: universități mari, spitale regionale și un sector IT în creștere, cu centre ale unor companii internaționale. Asta înseamnă o clientelă tânără, care caută și compară totul pe telefon.",
      "Concurența online e mare în Copou, Tătărași, Păcurari sau în zona Palas, mai ales la clinici, educație privată și HoReCa. Ca să apari la „clinică Iași” sau „restaurant Copou”, ai nevoie de pagini separate pe fiecare serviciu și de un site rapid pe mobil.",
    ],
    businesses: [
      { name: "Clinici private și cabinete", need: "câte o pagină pe fiecare specialitate, profil medici și programare online" },
      { name: "Școli private, after-school, meditații", need: "program, prețuri, înscriere online și pagini pe cursuri" },
      { name: "Restaurante și cafenele pentru studenți", need: "meniu, oferte, comenzi online fără comisionul aplicațiilor de livrare" },
      { name: "Imobiliare și dezvoltatori", need: "listă de proprietăți, filtre și cerere de vizionare" },
      { name: "Firme IT și startup-uri", need: "site de prezentare în engleză, portofoliu și pagină de cariere" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru clinici din Iași?", a: "Da. Pentru o clinică facem câte o pagină pe fiecare specialitate, profilul medicilor, programare online și setările GDPR corecte, ca să apară la căutările de tipul „specialitate + Iași”." },
      { q: "Puteți face site-ul în română și engleză?", a: "Da. A doua limbă e o opțiune de 499 lei, utilă pentru firmele IT, clinicile cu pacienți străini și cazări." },
      { q: "Lucrați și cu firme din Pașcani sau din zona metropolitană?", a: "Da, cu firme din tot județul Iași, inclusiv din comunele din jurul orașului, unde se mută tot mai multe afaceri." },
    ],
  },
  "cluj-napoca": {
    intro: [
      "Clujul e capitala IT a României și un oraș universitar mare, cu festivaluri care aduc turiști tot anul. Clienții de aici sunt foarte digitali: compară site-uri, citesc recenzii și se așteaptă la programare sau comandă online.",
      "În Mărăști, Gheorghieni, Mănăștur sau în centru, firmele mici concurează cu agenții și lanțuri care au deja site-uri bune. De aceea aici nu ajunge doar „să existe” site-ul: trebuie să fie rapid, clar și făcut pe căutările reale ale clienților.",
    ],
    businesses: [
      { name: "Firme IT și startup-uri", need: "site în engleză, portofoliu de proiecte și pagină de cariere" },
      { name: "Clinici, stomatologie, estetică", need: "programare online, pagini pe tratamente și prețuri" },
      { name: "Cafenele, restaurante, cazări", need: "meniu, rezervări, galerie și variantă în engleză pentru turiști" },
      { name: "Imobiliare și construcții", need: "proiecte, filtre de căutare și formular de vizionare" },
      { name: "Săli de sport, studiouri de yoga, cursuri", need: "orar, abonamente și înscriere online" },
    ],
    faqs: [
      { q: "Merită un site custom în Cluj, unde concurența online e mare?", a: "Da, tocmai de aceea. Un site rapid, cu pagini separate pe fiecare serviciu și date structurate pentru Google, are mai multe șanse decât un șablon care arată la fel ca al concurenței." },
      { q: "Faceți site-uri în engleză pentru firme IT?", a: "Da. Varianta în a doua limbă costă 499 lei și o recomandăm pentru firmele care au clienți sau angajați din afara țării." },
      { q: "Lucrați cu firme din Florești sau Apahida?", a: "Da. Lucrăm cu firme din tot județul Cluj, inclusiv din localitățile din jurul orașului." },
    ],
  },
  bucuresti: {
    intro: [
      "Bucureștiul are cea mai densă piață din țară: sedii de companii în Pipera, Floreasca și centru, mii de firme de servicii în fiecare sector și cel mai mare volum de comerț online. Pe aproape orice căutare există zeci de concurenți cu site.",
      "Aici câștigă cine se diferențiază: pagini pe fiecare serviciu și pe fiecare sector sau cartier în care lucrezi (Militari, Titan, Drumul Taberei, Berceni), site rapid pe telefon și recenzii adunate constant în profilul Google.",
    ],
    businesses: [
      { name: "Servicii profesionale: avocați, contabili, consultanți", need: "pagini pe fiecare serviciu, prezentarea echipei și programare la consultanță" },
      { name: "Clinici și cabinete în fiecare sector", need: "programare online și pagini pe specialități și pe locații" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări și comenzi online fără comisionul aplicațiilor" },
      { name: "Firme de renovări, instalații, curățenie", need: "pagini pe sectoarele deservite, galerie de lucrări și cerere de ofertă" },
      { name: "Magazine online", need: "magazin rapid, plăți cu cardul, curier integrat și facturare automată" },
    ],
    faqs: [
      { q: "Puteți face pagini separate pe fiecare sector din București?", a: "Da. Pentru firmele care lucrează la domiciliul clientului (renovări, instalații, curățenie) facem pagini pe sectoarele sau cartierele deservite, ca să apari la căutările locale." },
      { q: "Faceți și magazine online pentru firme din București?", a: "Da. Magazinul online pornește de la 4.000 lei, cu plăți cu cardul, curier și facturare." },
      { q: "Lucrați și cu firme din Ilfov?", a: "Da, cu firme din Voluntari, Otopeni, Bragadiru, Popești-Leordeni și tot județul Ilfov." },
    ],
  },
  timisoara: {
    intro: [
      "Timișoara are o economie puternică de industrie, automotive și IT, un centru istoric renovat și cartiere vechi precum Fabric, Iosefin și Elisabetin, care revin la viață cu cafenele și afaceri noi. Clienții sunt obișnuiți cu standarde vestice.",
      "Apropierea de graniță aduce și clienți din Serbia și Ungaria, plus diaspora care caută servicii de acasă online. Pentru multe firme de aici, un site în două limbi și profil Google îngrijit fac diferența.",
    ],
    businesses: [
      { name: "Furnizori din industrie și automotive", need: "site de prezentare în română și engleză, cu capabilități și certificări" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
      { name: "Cafenele și restaurante din centru și Fabric", need: "meniu, rezervări și galerie" },
      { name: "Firme IT", need: "portofoliu, servicii și cariere, în engleză" },
      { name: "Imobiliare și construcții", need: "proiecte, filtre și formular de vizionare" },
    ],
    faqs: [
      { q: "Faceți site-uri în două limbi pentru firmele din Timișoara?", a: "Da. A doua limbă costă 499 lei; e utilă pentru furnizorii din industrie, firmele IT și afacerile cu clienți din străinătate." },
      { q: "Lucrați cu firme din Dumbrăvița sau Giroc?", a: "Da, cu firme din tot județul Timiș, inclusiv din localitățile din jurul orașului." },
      { q: "Cât durează un site de prezentare?", a: "Un site de prezentare e gata în aproximativ două săptămâni de la primirea textelor și pozelor." },
    ],
  },
  constanta: {
    intro: [
      "Constanța trăiește din port și turism: Mamaia, Năvodari și stațiunile de pe litoral aduc vârful de clienți vara, dar rezervările se fac online cu luni înainte. Orașul are și o piață mare de servicii pentru localnici, în Tomis, centru și zona Universității Ovidius.",
      "Pentru cazări și restaurante, sezonul se câștigă primăvara, pe Google și pe recenzii. Pentru firmele de transport, logistică și servicii portuare, contează un site serios, în română și engleză.",
    ],
    businesses: [
      { name: "Hoteluri, apartamente în regim hotelier, pensiuni", need: "galerie, prețuri pe sezon, rezervare directă și variantă în engleză" },
      { name: "Restaurante și beach bar-uri", need: "meniu, rezervări, evenimente" },
      { name: "Firme de transport, logistică, servicii portuare", need: "site de prezentare în engleză, servicii și cerere de ofertă" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Firme de servicii pentru casă", need: "zone acoperite (Constanța, Mamaia, Ovidiu, Năvodari) și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru cazări din Mamaia și de pe litoral?", a: "Da. Un site de cazare cu rezervare directă te scapă de comisionul platformelor; îl recomandăm gata cu cel puțin două luni înainte de sezon." },
      { q: "Puteți face site în engleză pentru firme de logistică?", a: "Da, a doua limbă costă 499 lei." },
      { q: "Lucrați cu firme din Mangalia sau Medgidia?", a: "Da, cu firme din tot județul Constanța." },
    ],
  },
  brasov: {
    intro: [
      "Brașovul e unul dintre cele mai puternice orașe turistice din țară: centrul istoric cu Piața Sfatului, Poiana Brașov și drumul spre Râșnov și Bran aduc turiști tot anul. În jurul orașului există și o industrie solidă și multe firme noi în zona Coresi.",
      "Turiștii aleg cazarea și restaurantul pe telefon, după poze și recenzii, iar localnicii caută servicii în cartierele lor. Ambele tipuri de clienți ajung la tine doar dacă apari primul pe Google.",
    ],
    businesses: [
      { name: "Pensiuni, cabane, apartamente în regim hotelier", need: "galerie, disponibilitate, rezervare directă și variantă în engleză" },
      { name: "Restaurante și cafenele din centrul istoric", need: "meniu, rezervări și hartă" },
      { name: "Agenții de turism și activități (ski, drumeții, tururi)", need: "pachete, calendar și rezervare online" },
      { name: "Firme din industrie și furnizori", need: "site de prezentare în română și engleză" },
      { name: "Clinici și servicii pentru localnici", need: "programare online și pagini pe servicii" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din Brașov și din Bran?", a: "Da. Facem site-uri cu rezervare directă, galerie mare și variantă în engleză, ca să nu depinzi doar de platformele cu comision." },
      { q: "Lucrați cu firme din Săcele, Ghimbav sau Râșnov?", a: "Da, cu firme din tot județul Brașov." },
      { q: "Puteți face și profilul Google al afacerii?", a: "Da. Profilul Google Business complet costă 200 lei și e cel mai important pas pentru o afacere turistică sau locală." },
    ],
  },
  bacau: {
    intro: [
      "Bacăul e un nod comercial al Moldovei centrale, cu aeroport, industrie aeronautică și mulți antreprenori locali, unii crescuți până la branduri naționale. Piața de servicii e diversă, de la producție la comerț și HoReCa.",
      "Concurența online e încă moderată: în multe domenii, câteva firme cu site bun prind majoritatea căutărilor din județ. E un moment bun să intri înaintea concurenței.",
    ],
    businesses: [
      { name: "Producători și firme industriale", need: "catalog de produse, capabilități și cerere de ofertă" },
      { name: "Distribuitori și comerț en-gros", need: "catalog online, formular pentru parteneri" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă pentru evenimente" },
      { name: "Firme de construcții și amenajări", need: "galerie de lucrări, servicii și zone acoperite din județ" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Onești, Moinești sau Comănești?", a: "Da, cu firme din tot județul Bacău; pagina se optimizează pe orașul în care vrei clienți." },
      { q: "Faceți catalog online pentru producători?", a: "Da. Un catalog cu produse, fișe tehnice și cerere de ofertă se poate face ca site de prezentare sau ca magazin online, după cum vinzi." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei, cu opțiuni la preț fix, de la 99 lei pe pagină în plus." },
    ],
  },
  galati: {
    intro: [
      "Galațiul e orașul-port de la Dunăre, cu tradiție în siderurgie și construcții navale, universitate mare și o faleză care adună lumea în weekend. Piața de servicii locale e mare, dar puține firme au o prezență online serioasă.",
      "Asta e un avantaj: în multe domenii, un site rapid și un profil Google îngrijit sunt suficiente ca să prinzi căutările din tot județul, inclusiv din Tecuci.",
    ],
    businesses: [
      { name: "Firme din industrie, naval și servicii portuare", need: "site de prezentare în română și engleză, cu servicii și certificări" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante și terase pe faleză", need: "meniu, rezervări, evenimente" },
      { name: "Firme de construcții și instalații", need: "galerie de lucrări, servicii și buton de apel" },
      { name: "Magazine și service-uri", need: "program, servicii și hartă" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Tecuci sau din județul Galați?", a: "Da, cu firme din tot județul." },
      { q: "Faceți site-uri în engleză pentru firme din zona portului?", a: "Da, a doua limbă costă 499 lei." },
      { q: "Cât durează un site?", a: "Un site de prezentare e gata în aproximativ două săptămâni de la primirea textelor și pozelor." },
    ],
  },
  ploiesti: {
    intro: [
      "Ploieștiul e oraș industrial, cu rafinării și mulți furnizori din jur, la o oră de București și la intrarea pe Valea Prahovei. Mulți clienți compară oferta locală cu cea din capitală, așa că prezentarea online trebuie să fie la același nivel.",
      "Pentru afacerile de pe Valea Prahovei (Sinaia, Bușteni, Azuga), turismul se joacă online. Pentru firmele din oraș, contează paginile pe servicii și profilul Google.",
    ],
    businesses: [
      { name: "Furnizori și firme industriale", need: "site de prezentare, capabilități și cerere de ofertă" },
      { name: "Cazări și restaurante pe Valea Prahovei", need: "galerie, rezervare directă, variantă în engleză" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
      { name: "Firme de construcții și instalații", need: "lucrări, servicii, zone acoperite" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni de pe Valea Prahovei?", a: "Da, cu rezervare directă și galerie, ca să nu depinzi doar de platformele cu comision." },
      { q: "Lucrați cu firme din Câmpina sau Mizil?", a: "Da, cu firme din tot județul Prahova." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; opțiunile se adaugă la preț fix." },
    ],
  },
  pitesti: {
    intro: [
      "Piteștiul gravitează în jurul industriei auto, cu uzina Dacia de la Mioveni și mulți furnizori în zonă. Asta aduce putere de cumpărare și o piață de servicii activă, de la clinici la HoReCa.",
      "Concurența online e moderată: o firmă locală cu site bun și profil Google îngrijit poate ajunge în primele rezultate pentru căutările din tot județul Argeș.",
    ],
    businesses: [
      { name: "Furnizori din industria auto", need: "site de prezentare în română și engleză, capabilități și certificări" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
      { name: "Service-uri auto și piese", need: "servicii, programare, buton de apel" },
      { name: "Firme de construcții", need: "lucrări, servicii, zone acoperite" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Mioveni, Câmpulung sau Curtea de Argeș?", a: "Da, cu firme din tot județul Argeș." },
      { q: "Faceți site în engleză pentru furnizori auto?", a: "Da, a doua limbă costă 499 lei." },
      { q: "Pot programa clienții online?", a: "Da. Programările automate în calendar, cu reamintire pe email, costă 399 lei." },
    ],
  },
  sibiu: {
    intro: [
      "Sibiul combină turismul cultural (centrul istoric cu Piața Mare, festivalurile și Păltinișul) cu industria de componente auto din jurul orașului. Clienții, turiști sau localnici, au așteptări ridicate, inclusiv la site-urile firmelor.",
      "Turiștii aleg online, pe poze și recenzii, iar furnizorii industriali au nevoie de prezentare serioasă în engleză. Un site rapid, în două limbi, acoperă ambele situații.",
    ],
    businesses: [
      { name: "Pensiuni, hoteluri, apartamente în centru", need: "galerie, rezervare directă, variantă în engleză și germană" },
      { name: "Restaurante și cafenele din centrul istoric", need: "meniu, rezervări și hartă" },
      { name: "Furnizori auto și industriali", need: "site de prezentare în engleză și germană" },
      { name: "Agenții de turism și ghizi", need: "tururi, calendar și rezervare online" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri în engleză sau germană pentru firme din Sibiu?", a: "Da. Fiecare limbă în plus costă 499 lei; e utilă pentru turism și pentru furnizorii cu clienți din străinătate." },
      { q: "Lucrați cu firme din Mediaș, Cisnădie sau Avrig?", a: "Da, cu firme din tot județul Sibiu." },
      { q: "Faceți site-uri pentru pensiuni din Mărginimea Sibiului?", a: "Da, cu rezervare directă și galerie mare." },
    ],
  },
  oradea: {
    intro: [
      "Oradea a devenit unul dintre cele mai îngrijite orașe din țară: centrul Art Nouveau renovat, Băile Felix aproape și o comunitate de antreprenori activă. Mulți turiști vin din Ungaria și din restul țării, iar localnicii sunt obișnuiți să caute totul online.",
      "Concurența online crește de la an la an, așa că paginile pe servicii, variantele în mai multe limbi și recenziile contează tot mai mult.",
    ],
    businesses: [
      { name: "Cazări în Oradea și la Băile Felix", need: "galerie, rezervare directă, variantă în engleză și maghiară" },
      { name: "Restaurante și cafenele din centru", need: "meniu, rezervări, evenimente" },
      { name: "Clinici, stomatologie, tratamente", need: "programare online, pagini pe tratamente, variantă pentru pacienți din străinătate" },
      { name: "Firme din producție și logistică", need: "site de prezentare în engleză" },
      { name: "Firme de servicii pentru casă", need: "servicii, zone acoperite și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri în maghiară sau engleză?", a: "Da. Fiecare limbă în plus costă 499 lei." },
      { q: "Lucrați cu cazări de la Băile Felix?", a: "Da, cu rezervare directă, galerie și prețuri pe sezon." },
      { q: "Lucrați cu firme din Salonta, Beiuș sau Marghita?", a: "Da, cu firme din tot județul Bihor." },
    ],
  },
  craiova: {
    intro: [
      "Craiova crește în jurul industriei auto (uzina Ford Otosan), al universității și al serviciilor pentru toată Oltenia. Parcul Romanescu, centrul renovat și zona Electroputere adună viața comercială a orașului.",
      "E o piață mare, cu concurență online încă sub potențial: firmele care își fac acum un site bun și profilul Google prind pozițiile bune înaintea celorlalte.",
    ],
    businesses: [
      { name: "Furnizori auto și industriali", need: "site de prezentare în română și engleză, capabilități" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
      { name: "Restaurante, terase, săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
      { name: "Firme de construcții și amenajări", need: "lucrări, servicii, zone acoperite din Dolj" },
      { name: "Școli private și cursuri", need: "program, prețuri și înscriere online" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Băilești, Calafat sau Filiași?", a: "Da, cu firme din tot județul Dolj." },
      { q: "Cât costă un site de prezentare în Craiova?", a: "Pornește de la 1.500 lei, cu opțiuni la preț fix, de exemplu programări online 399 lei sau logo 199 lei." },
      { q: "Faceți și magazine online?", a: "Da, de la 4.000 lei, cu plăți cu cardul și curier." },
    ],
  },
  braila: {
    intro: [
      "Brăila e oraș-port la Dunăre, cu un centru vechi plin de clădiri istorice, faleză și stațiunea Lacul Sărat chiar lângă oraș. Economia se sprijină pe comerț, servicii și pe agricultura mare din Insula Mare a Brăilei și din tot județul.",
      "Concurența online e încă moderată: în multe domenii, o firmă cu site rapid și profil Google îngrijit prinde majoritatea căutărilor de tipul „serviciu + Brăila”.",
    ],
    businesses: [
      { name: "Cazări și tratamente la Lacul Sărat", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme agricole și de utilaje", need: "site de prezentare, produse și cerere de ofertă" },
      { name: "Restaurante și terase pe faleză", need: "meniu, rezervări, evenimente" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Ianca, Însurăței sau Făurei?", a: "Da, cu firme din tot județul Brăila." },
      { q: "Faceți site-uri pentru cazări de la Lacul Sărat?", a: "Da, cu galerie, prețuri și formular de rezervare directă." },
      { q: "Cât costă un site de prezentare în Brăila?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  arad: {
    intro: [
      "Aradul e un oraș de graniță cu industrie puternică (mulți furnizori auto și logistică), Cetatea de pe Mureș și o zonă viticolă renumită în apropiere, Miniș–Măderat. Mulți clienți vin din Ungaria și din diaspora și caută serviciile online.",
      "Pentru firmele de aici contează un site rapid, eventual în două limbi, și un profil Google îngrijit, ca să apară la căutările din tot județul.",
    ],
    businesses: [
      { name: "Furnizori industriali și firme de logistică", need: "site în română și engleză, capabilități, cerere de ofertă" },
      { name: "Crame și pensiuni din podgoria Miniș", need: "galerie, degustări, rezervare directă" },
      { name: "Clinici și cabinete stomatologice", need: "programare online, variantă pentru pacienți din străinătate" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări, hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri în maghiară sau engleză pentru firme din Arad?", a: "Da. Fiecare limbă în plus costă 499 lei." },
      { q: "Lucrați cu firme din Lipova, Pecica sau Ineu?", a: "Da, cu firme din tot județul Arad." },
      { q: "Cât durează un site?", a: "Un site de prezentare e gata în aproximativ două săptămâni de la primirea textelor și pozelor." },
    ],
  },
  "targu-mures": {
    intro: [
      "Târgu Mureș e un centru universitar și medical important, cu o comunitate bilingvă română–maghiară și un centru istoric dominat de Palatul Culturii. Clinicile, cabinetele și serviciile private concurează mult pe căutările pacienților și ale clienților.",
      "Un site în română și maghiară, cu pagini separate pe fiecare serviciu, ajută firmele de aici să ajungă la ambele comunități.",
    ],
    businesses: [
      { name: "Clinici și cabinete private", need: "programare online, pagini pe specialități, variantă în maghiară" },
      { name: "Cafenele și restaurante din centru", need: "meniu, rezervări, evenimente" },
      { name: "Firme de construcții și amenajări", need: "galerie de lucrări, servicii, zone acoperite" },
      { name: "Școli private și cursuri", need: "program, prețuri, înscriere online" },
    ],
    faqs: [
      { q: "Faceți site-uri în română și maghiară?", a: "Da. A doua limbă costă 499 lei." },
      { q: "Lucrați cu firme din Sighișoara, Reghin sau Târnăveni?", a: "Da, cu firme din tot județul Mureș." },
      { q: "Pot programa pacienții online?", a: "Da. Programările automate în calendar, cu reamintire pe email, costă 399 lei." },
    ],
  },
  "baia-mare": {
    intro: [
      "Baia Mare e poarta spre Maramureș: bisericile de lemn, Cimitirul Vesel de la Săpânța, Sighetu Marmației și pârtiile de la Borșa aduc turiști tot anul. Orașul își mută economia spre servicii și comerț, iar mulți clienți sunt în diaspora.",
      "Pentru pensiuni și ghizi, rezervarea se face online, după poze și recenzii; pentru firmele din oraș, contează să apară primele la căutările din județ.",
    ],
    businesses: [
      { name: "Pensiuni și case tradiționale din Maramureș", need: "galerie mare, rezervare directă, variantă în engleză" },
      { name: "Ghizi și agenții de turism", need: "tururi, calendar și rezervare online" },
      { name: "Firme de construcții și prelucrarea lemnului", need: "galerie de lucrări, cerere de ofertă" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din Maramureș?", a: "Da, cu rezervare directă și galerie, ca să nu depinzi doar de platformele cu comision." },
      { q: "Lucrați cu firme din Sighetu Marmației, Borșa sau Baia Sprie?", a: "Da, cu firme din tot județul Maramureș." },
      { q: "Pot face site și pentru clienții din diaspora?", a: "Da. O variantă în engleză sau altă limbă costă 499 lei." },
    ],
  },
  buzau: {
    intro: [
      "Buzăul trăiește din comerț, industrie ușoară și agricultură, iar județul are atracții cunoscute: Vulcanii Noroioși, Muzeul Chihlimbarului de la Colți și podgoriile de la Pietroasele, în Dealu Mare.",
      "Clientela caută tot mai mult online, iar oferta locală de prezență digitală profesionistă e încă subțire, deci e loc bun pentru cine se mișcă primul.",
    ],
    businesses: [
      { name: "Crame și producători de vin din Dealu Mare", need: "prezentare, magazin online sau comenzi, degustări" },
      { name: "Pensiuni din zona Vulcanilor Noroioși", need: "galerie, rezervare directă" },
      { name: "Firme de distribuție și producție", need: "catalog, cerere de ofertă" },
      { name: "Service-uri auto și firme de construcții", need: "servicii, galerie, buton de apel" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Râmnicu Sărat sau Nehoiu?", a: "Da, cu firme din tot județul Buzău." },
      { q: "Faceți magazin online pentru o cramă?", a: "Da, magazinul online pornește de la 4.000 lei." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei, cu opțiuni la preț fix." },
    ],
  },
  "ramnicu-valcea": {
    intro: [
      "Râmnicu Vâlcea stă pe Valea Oltului, între stațiunile Călimănești–Căciulata și Băile Olănești, iar în județ se află Horezu, cu ceramica și mănăstirea, și podgoria Drăgășani. Turismul balnear și cultural aduce clienți tot anul.",
      "Cazările și serviciile care apar primele pe Google prind rezervările; firmele din oraș au nevoie de pagini clare pe servicii și de profil Google.",
    ],
    businesses: [
      { name: "Hoteluri și pensiuni din stațiunile balneare", need: "galerie, prețuri, rezervare directă" },
      { name: "Meșteri ceramiști din Horezu", need: "magazin online sau catalog" },
      { name: "Crame din Drăgășani", need: "prezentare, comenzi, degustări" },
      { name: "Clinici și firme de servicii", need: "programare online, servicii, hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru cazări din Călimănești sau Băile Olănești?", a: "Da, cu rezervare directă și galerie mare." },
      { q: "Lucrați cu firme din Drăgășani, Horezu sau Brezoi?", a: "Da, cu firme din tot județul Vâlcea." },
      { q: "Faceți magazine online pentru meșteri?", a: "Da, de la 4.000 lei." },
    ],
  },
  "satu-mare": {
    intro: [
      "Satu Mare e oraș de graniță, aproape de Ungaria și Ucraina, cu industrie ușoară, comerț activ și o comunitate bilingvă. Mulți clienți sunt în diaspora și ajung la firmele locale doar prin căutări online.",
      "Un site în două limbi și un profil Google bine completat fac diferența pentru firmele din Satu Mare, Carei sau Negrești-Oaș.",
    ],
    businesses: [
      { name: "Firme de construcții și amenajări", need: "galerie de lucrări, cerere de ofertă, variantă pentru clienți din diaspora" },
      { name: "Producători și furnizori industriali", need: "site în engleză, capabilități" },
      { name: "Clinici și cabinete", need: "programare online, variantă în maghiară" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
    ],
    faqs: [
      { q: "Faceți site-uri în maghiară?", a: "Da. Fiecare limbă în plus costă 499 lei." },
      { q: "Lucrați cu firme din Carei sau Negrești-Oaș?", a: "Da, cu firme din tot județul Satu Mare." },
      { q: "Pot primi cereri de ofertă de la clienți din străinătate?", a: "Da, prin formular și WhatsApp direct de pe site." },
    ],
  },
  "piatra-neamt": {
    intro: [
      "Piatra Neamț e înconjurat de munți și trăiește tot mai mult din turism: Ceahlăul, Lacul Bicaz, Cheile Bicazului și mănăstirile din zona Târgu Neamț (Neamț, Agapia, Văratec) aduc vizitatori tot anul.",
      "Cazările și serviciile care apar primele pe Google culeg rezervările zonei; firmele din oraș au nevoie de un site rapid și de profil Google.",
    ],
    businesses: [
      { name: "Pensiuni la Ceahlău și Lacul Bicaz", need: "galerie, disponibilitate, rezervare directă" },
      { name: "Agenții de turism și activități", need: "trasee, pachete, rezervare online" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări, hartă" },
      { name: "Firme de servicii și construcții", need: "servicii, galerie, buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din zona Ceahlăului?", a: "Da, cu rezervare directă și galerie mare." },
      { q: "Lucrați cu firme din Roman sau Târgu Neamț?", a: "Da, cu firme din tot județul Neamț." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei." },
    ],
  },
  "drobeta-turnu-severin": {
    intro: [
      "Drobeta-Turnu Severin e orașul de la Porțile de Fier, aproape de Clisura Dunării, cu Cazanele, Orșova, Eșelnița și Dubova, una dintre cele mai frumoase zone turistice din țară.",
      "Piața de servicii locale e compactă și cu concurență online redusă, deci firmele care se poziționează acum prind căutările din tot județul Mehedinți.",
    ],
    businesses: [
      { name: "Pensiuni și excursii cu barca în Clisura Dunării", need: "galerie, prețuri, rezervare directă, variantă în engleză" },
      { name: "Restaurante cu pește și terase", need: "meniu, rezervări" },
      { name: "Firme de servicii din oraș", need: "servicii, profil Google, buton de apel" },
      { name: "Clinici și cabinete", need: "programare online" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din Clisura Dunării?", a: "Da, cu rezervare directă și variantă în engleză." },
      { q: "Lucrați cu firme din Orșova sau Strehaia?", a: "Da, cu firme din tot județul Mehedinți." },
      { q: "Cât costă o limbă în plus?", a: "Fiecare limbă în plus costă 499 lei." },
    ],
  },
  focsani: {
    intro: [
      "Focșaniul e capitala Vrancei, cea mai mare zonă viticolă a țării, cu podgoriile de la Panciu, Odobești și Cotești, și cu Mausoleul de la Mărășești aproape. Economia combină viticultura, agricultura, comerțul și serviciile.",
      "Pentru crame și producători, un site cu magazin sau comenzi online deschide vânzări în toată țara; pentru firmele din oraș, contează să apară primele la căutările din județ.",
    ],
    businesses: [
      { name: "Crame și producători de vin", need: "prezentare, magazin online, degustări" },
      { name: "Firme agricole", need: "produse, cerere de ofertă" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
      { name: "Clinici și firme de servicii", need: "programare online, servicii" },
    ],
    faqs: [
      { q: "Faceți magazin online pentru o cramă din Vrancea?", a: "Da, magazinul online pornește de la 4.000 lei." },
      { q: "Lucrați cu firme din Adjud, Panciu sau Odobești?", a: "Da, cu firme din tot județul Vrancea." },
      { q: "Cât durează un site?", a: "Un site de prezentare e gata în aproximativ două săptămâni." },
    ],
  },
  "targu-jiu": {
    intro: [
      "Târgu Jiu e orașul lui Brâncuși, cu Coloana Infinitului, Masa Tăcerii și Poarta Sărutului, iar în județ sunt Rânca, Novaci și Defileul Jiului. Economia trece de la energie spre servicii și turism.",
      "Piața de servicii locale e în tranziție spre online și are încă poziții bune libere pe Google pentru firmele care își fac acum un site serios.",
    ],
    businesses: [
      { name: "Pensiuni la Rânca și Novaci", need: "galerie, rezervare directă" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări" },
      { name: "Firme de construcții și servicii tehnice", need: "lucrări, servicii, cerere de ofertă" },
      { name: "Clinici și cabinete", need: "programare online, pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni de la Rânca?", a: "Da, cu rezervare directă și galerie mare." },
      { q: "Lucrați cu firme din Motru, Rovinari sau Bumbești-Jiu?", a: "Da, cu firme din tot județul Gorj." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei." },
    ],
  },
  targoviste: {
    intro: [
      "Târgoviștea, fosta capitală a Țării Românești, are Curtea Domnească și Turnul Chindiei, iar județul Dâmbovița e cunoscut pentru legumicultură și e la o oră de București.",
      "Mulți clienți compară oferta locală cu cea din capitală, așa că un site rapid și clar e esențial pentru firmele din Târgoviște, Pucioasa sau Moreni.",
    ],
    businesses: [
      { name: "Producători de legume și ferme", need: "prezentare, comenzi sau magazin online" },
      { name: "Firme de construcții și instalații", need: "lucrări, servicii, zone acoperite" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
      { name: "Clinici și cabinete", need: "programare online" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Pucioasa, Moreni sau Găești?", a: "Da, cu firme din tot județul Dâmbovița." },
      { q: "Faceți magazin online pentru producători?", a: "Da, de la 4.000 lei." },
      { q: "Pot primi comenzi pe WhatsApp de pe site?", a: "Da, butonul de WhatsApp e inclus." },
    ],
  },
  vaslui: {
    intro: [
      "Vasluiul e un oraș cu economie bazată pe agricultură, comerț și servicii, iar în județ sunt Bârladul și podgoria de la Huși. Piața online locală e încă la început.",
      "Concurența pe Google e mică, așa că o firmă cu un site bun și profil Google completat apare repede în primele rezultate din județ.",
    ],
    businesses: [
      { name: "Crame din zona Huși", need: "prezentare, comenzi, degustări" },
      { name: "Firme agricole", need: "produse, cerere de ofertă" },
      { name: "Service-uri auto și construcții", need: "servicii, buton de apel" },
      { name: "Restaurante și săli de evenimente", need: "meniu, galerie, cerere de ofertă" },
    ],
    faqs: [
      { q: "Lucrați cu firme din Bârlad, Huși sau Negrești?", a: "Da, cu firme din tot județul Vaslui." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei." },
      { q: "Vă ocupați și de profilul Google?", a: "Da, profilul Google Business complet costă 200 lei." },
    ],
  },
  bistrita: {
    intro: [
      "Bistrița are un centru istoric săsesc, industrie (inclusiv producție pentru automotive) și acces spre Colibița, Pasul Tihuța și stațiunea Sângeorz-Băi. Turismul de munte și industria merg în paralel.",
      "Pensiunile au nevoie de rezervare directă și galerie; firmele din oraș, de pagini clare pe servicii și de un profil Google bine făcut.",
    ],
    businesses: [
      { name: "Pensiuni la Colibița și Tihuța", need: "galerie, disponibilitate, rezervare directă" },
      { name: "Furnizori industriali", need: "site în engleză, capabilități" },
      { name: "Restaurante și cafenele din centru", need: "meniu, rezervări" },
      { name: "Clinici și firme de servicii", need: "programare online, servicii" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni de la Colibița?", a: "Da, cu rezervare directă și galerie mare." },
      { q: "Lucrați cu firme din Beclean, Năsăud sau Sângeorz-Băi?", a: "Da, cu firme din tot județul Bistrița-Năsăud." },
      { q: "Faceți site în engleză?", a: "Da, a doua limbă costă 499 lei." },
    ],
  },
  tulcea: {
    intro: [
      "Tulcea e poarta Deltei Dunării: de aici pleacă vasele spre Sulina, Crișan și Murighiol, iar turismul de pescuit și de observare a păsărilor aduce vizitatori din țară și din străinătate.",
      "Pensiunile și ghizii din Deltă trăiesc din rezervări online, iar turiștii aleg după poze, recenzii și cât de ușor rezervă direct.",
    ],
    businesses: [
      { name: "Pensiuni și case de vacanță în Deltă", need: "galerie, prețuri pe sezon, rezervare directă, variantă în engleză" },
      { name: "Ghizi, excursii cu barca, pescuit", need: "trasee, calendar, rezervare online" },
      { name: "Restaurante cu pește", need: "meniu, rezervări" },
      { name: "Firme de servicii din oraș", need: "servicii, profil Google" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru pensiuni din Delta Dunării?", a: "Da, cu rezervare directă și variantă în engleză, ca să nu depinzi doar de platformele cu comision." },
      { q: "Lucrați cu firme din Sulina, Babadag sau Măcin?", a: "Da, cu firme din tot județul Tulcea." },
      { q: "Cât costă o limbă în plus?", a: "Fiecare limbă în plus costă 499 lei." },
    ],
  },
  roman: {
    intro: [
      "Romanul e al doilea oraș din județul Neamț, nod feroviar și centru industrial și comercial pentru Moldova centrală, cu Episcopia Romanului și o piață de servicii activă.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Neamț.",
    ],
    businesses: [
      { name: "Firme de construcții și instalații", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Neamț?", a: "Da. Lucrăm online cu firme din tot județul Neamț, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  barlad: {
    intro: [
      "Bârladul e un oraș cu tradiție culturală (Muzeul „Vasile Pârvan”) și industrială, cunoscut pentru fabrica de rulmenți, și cel mai mare oraș din sudul județului Vaslui.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Vaslui.",
    ],
    businesses: [
      { name: "Producători și firme industriale", need: "site de prezentare, capabilități, cerere de ofertă" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Service-uri auto și construcții", need: "servicii, programare și buton de apel" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Vaslui?", a: "Da. Lucrăm online cu firme din tot județul Vaslui, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  dorohoi: {
    intro: [
      "Dorohoiul e al doilea oraș din județul Botoșani, centrul comercial al nordului județului, cu o economie de comerț, servicii și agricultură.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Botoșani.",
    ],
    businesses: [
      { name: "Magazine și firme de comerț", need: "servicii, profil Google, buton de apel" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Botoșani?", a: "Da. Lucrăm online cu firme din tot județul Botoșani, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  radauti: {
    intro: [
      "Rădăuțiul e un oraș din Bucovina, aproape de mănăstirile Putna și Sucevița și de centrul de ceramică neagră de la Marginea, cu industrie a lemnului și comerț.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Suceava.",
    ],
    businesses: [
      { name: "Pensiuni și cazări pentru turiștii din Bucovina", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme din industria lemnului și mobilă", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Ateliere de ceramică și meșteșuguri", need: "servicii, profil Google, buton de apel" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Suceava?", a: "Da. Lucrăm online cu firme din tot județul Suceava, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  "campulung-moldovenesc": {
    intro: [
      "Câmpulung Moldovenesc e un oraș de munte din Bucovina, între Rarău și Giumalău, cu turism de iarnă și de vară și cu o tradiție puternică a prelucrării lemnului.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Suceava.",
    ],
    businesses: [
      { name: "Pensiuni și cabane", need: "galerie, prețuri, rezervare directă" },
      { name: "Ghizi și activități montane", need: "trasee, calendar, rezervare online" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
      { name: "Firme din industria lemnului", need: "galerie de lucrări, servicii și zone acoperite" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Suceava?", a: "Da. Lucrăm online cu firme din tot județul Suceava, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  slobozia: {
    intro: [
      "Slobozia e reședința județului Ialomița, în inima Bărăganului, cu economie agricolă și stațiunea balneară Amara în apropiere.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Ialomița.",
    ],
    businesses: [
      { name: "Ferme și firme agricole", need: "produse, cerere de ofertă sau comenzi" },
      { name: "Cazări și tratamente la Amara", need: "galerie, prețuri, rezervare directă" },
      { name: "Service-uri auto și utilaje", need: "servicii, programare și buton de apel" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Ialomița?", a: "Da. Lucrăm online cu firme din tot județul Ialomița, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  calarasi: {
    intro: [
      "Călărașiul e oraș la Dunăre (brațul Borcea), cu legătură prin feribot spre Silistra, economie agricolă și industrială și o piață de servicii locală.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Călărași.",
    ],
    businesses: [
      { name: "Firme agricole și de utilaje", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Firme de transport și logistică", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Călărași?", a: "Da. Lucrăm online cu firme din tot județul Călărași, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  giurgiu: {
    intro: [
      "Giurgiu e orașul de la Podul Prieteniei spre Ruse, punct important de trecere a graniței, cu activitate de transport, logistică și comerț, iar parcul natural Comana e aproape.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Giurgiu.",
    ],
    businesses: [
      { name: "Firme de transport și logistică", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Service-uri auto și camioane", need: "servicii, programare și buton de apel" },
      { name: "Restaurante și cazări", need: "meniu, rezervări și hartă" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Giurgiu?", a: "Da. Lucrăm online cu firme din tot județul Giurgiu, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  alexandria: {
    intro: [
      "Alexandria e reședința județului Teleorman, cu economie agricolă puternică și o piață de servicii pentru tot județul, la o distanță bună de București.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Teleorman.",
    ],
    businesses: [
      { name: "Ferme și firme agricole", need: "produse, cerere de ofertă sau comenzi" },
      { name: "Service-uri auto și utilaje", need: "servicii, programare și buton de apel" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Teleorman?", a: "Da. Lucrăm online cu firme din tot județul Teleorman, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  slatina: {
    intro: [
      "Slatina e reședința județului Olt, cunoscută pentru industria aluminiului și pentru furnizorii din jurul ei, cu o piață de servicii în creștere.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Olt.",
    ],
    businesses: [
      { name: "Furnizori industriali", need: "site de prezentare, capabilități, cerere de ofertă" },
      { name: "Firme de construcții și instalații", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Olt?", a: "Da. Lucrăm online cu firme din tot județul Olt, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  campina: {
    intro: [
      "Câmpina e un oraș din Prahova, la intrarea pe Valea Prahovei, cu Castelul Iulia Hasdeu și o tradiție în industria petrolului.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Prahova.",
    ],
    businesses: [
      { name: "Pensiuni și cazări spre Valea Prahovei", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme industriale și de servicii petroliere", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Prahova?", a: "Da. Lucrăm online cu firme din tot județul Prahova, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  "alba-iulia": {
    intro: [
      "Alba Iulia e orașul Unirii, cu cetatea Alba Carolina renovată, turism istoric tot anul și podgorii renumite în județ.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Alba.",
    ],
    businesses: [
      { name: "Cazări și restaurante pentru turiști", need: "galerie, prețuri, rezervare directă" },
      { name: "Crame din județul Alba", need: "prezentare, comenzi, degustări" },
      { name: "Ghizi și agenții de turism", need: "trasee, calendar, rezervare online" },
      { name: "Firme de servicii pentru localnici", need: "galerie de lucrări, servicii și zone acoperite" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Alba?", a: "Da. Lucrăm online cu firme din tot județul Alba, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  deva: {
    intro: [
      "Deva are cetatea de pe deal și e aproape de Castelul Corvinilor și de Sarmizegetusa Regia, cu turism istoric și o piață de servicii pentru tot județul Hunedoara.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Hunedoara.",
    ],
    businesses: [
      { name: "Cazări și restaurante pentru turiști", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Hunedoara?", a: "Da. Lucrăm online cu firme din tot județul Hunedoara, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  hunedoara: {
    intro: [
      "Hunedoara e orașul Castelului Corvinilor, cu tradiție siderurgică și turism istoric care aduce vizitatori din toată țara.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Hunedoara.",
    ],
    businesses: [
      { name: "Cazări și restaurante pentru turiștii de la castel", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme de construcții și instalații", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Hunedoara?", a: "Da. Lucrăm online cu firme din tot județul Hunedoara, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  sighisoara: {
    intro: [
      "Sighișoara are una dintre puținele cetăți medievale locuite din Europa, inclusă în patrimoniul UNESCO, și trăiește în mare parte din turism.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Mureș.",
    ],
    businesses: [
      { name: "Pensiuni și hoteluri în cetate", need: "galerie, prețuri, rezervare directă" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări și hartă" },
      { name: "Ghizi și tururi", need: "trasee, calendar, rezervare online" },
      { name: "Ateliere și magazine de suveniruri", need: "servicii, profil Google, buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Mureș?", a: "Da. Lucrăm online cu firme din tot județul Mureș, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  medias: {
    intro: [
      "Mediașul e un oraș săsesc cu centru istoric și industrie legată de gazele naturale, aproape de cetatea fortificată de la Biertan.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Sibiu.",
    ],
    businesses: [
      { name: "Furnizori industriali", need: "site de prezentare, capabilități, cerere de ofertă" },
      { name: "Cazări și restaurante", need: "galerie, prețuri, rezervare directă" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Sibiu?", a: "Da. Lucrăm online cu firme din tot județul Sibiu, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  dej: {
    intro: [
      "Dejul e un oraș din județul Cluj, cu salina de la Ocna Dej și o economie de industrie și comerț, aproape de piața mare a Clujului.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Cluj.",
    ],
    businesses: [
      { name: "Firme de producție", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Cluj?", a: "Da. Lucrăm online cu firme din tot județul Cluj, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  turda: {
    intro: [
      "Turda e cunoscută pentru Salina Turda și Cheile Turzii, care aduc turiști tot anul, și pentru industria din jurul orașului.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Cluj.",
    ],
    businesses: [
      { name: "Cazări și restaurante pentru turiștii de la salină", need: "galerie, prețuri, rezervare directă" },
      { name: "Ghizi și activități", need: "trasee, calendar, rezervare online" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Cluj?", a: "Da. Lucrăm online cu firme din tot județul Cluj, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  fagaras: {
    intro: [
      "Făgărașul are cetatea din centrul orașului și e la poalele Munților Făgăraș, cu turism montan și o piață de servicii pentru Țara Făgărașului.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Brașov.",
    ],
    businesses: [
      { name: "Pensiuni și cabane", need: "galerie, prețuri, rezervare directă" },
      { name: "Ghizi și activități montane", need: "trasee, calendar, rezervare online" },
      { name: "Firme de construcții", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Brașov?", a: "Da. Lucrăm online cu firme din tot județul Brașov, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  resita: {
    intro: [
      "Reșița are o tradiție siderurgică veche și e poarta spre Semenic, lacul Văliug și Cheile Nerei, cu turism de munte în creștere.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Caraș-Severin.",
    ],
    businesses: [
      { name: "Pensiuni la Semenic și Văliug", need: "galerie, prețuri, rezervare directă" },
      { name: "Firme industriale", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Caraș-Severin?", a: "Da. Lucrăm online cu firme din tot județul Caraș-Severin, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  lugoj: {
    intro: [
      "Lugojul e un oraș din Timiș cu tradiție muzicală și culturală, industrie și o piață de servicii aflată aproape de Timișoara.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Timiș.",
    ],
    businesses: [
      { name: "Firme de producție și furnizori", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
      { name: "Restaurante și săli de evenimente", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Timiș?", a: "Da. Lucrăm online cu firme din tot județul Timiș, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  zalau: {
    intro: [
      "Zalăul e reședința județului Sălaj, cu industrie (inclusiv anvelope și țevi) și situl roman Porolissum în apropiere.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Sălaj.",
    ],
    businesses: [
      { name: "Furnizori industriali", need: "site de prezentare, capabilități, cerere de ofertă" },
      { name: "Firme de construcții și instalații", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Sălaj?", a: "Da. Lucrăm online cu firme din tot județul Sălaj, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  "sighetul-marmatiei": {
    intro: [
      "Sighetu Marmației e în inima Maramureșului istoric, cu Memorialul Victimelor Comunismului și Cimitirul Vesel de la Săpânța aproape, la granița cu Ucraina.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Maramureș.",
    ],
    businesses: [
      { name: "Pensiuni și case tradiționale", need: "galerie, prețuri, rezervare directă" },
      { name: "Ghizi și tururi în Maramureș", need: "trasee, calendar, rezervare online" },
      { name: "Restaurante", need: "meniu, rezervări și hartă" },
      { name: "Meșteșugari și artizani", need: "servicii, profil Google, buton de apel" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Maramureș?", a: "Da. Lucrăm online cu firme din tot județul Maramureș, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  mangalia: {
    intro: [
      "Mangalia e orașul din sudul litoralului, lângă stațiunile Saturn, Venus, Neptun și Olimp, cu șantier naval și turism de vară.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Constanța.",
    ],
    businesses: [
      { name: "Hoteluri, vile și apartamente pe litoral", need: "galerie, prețuri, rezervare directă" },
      { name: "Restaurante și beach bar-uri", need: "meniu, rezervări și hartă" },
      { name: "Agenții de turism", need: "trasee, calendar, rezervare online" },
      { name: "Firme de servicii pentru localnici", need: "galerie de lucrări, servicii și zone acoperite" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Constanța?", a: "Da. Lucrăm online cu firme din tot județul Constanța, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  medgidia: {
    intro: [
      "Medgidia e un oraș din Dobrogea, pe Canalul Dunăre–Marea Neagră, cu industrie (ciment) și agricultură.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Constanța.",
    ],
    businesses: [
      { name: "Firme industriale", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Ferme și firme agricole", need: "produse, cerere de ofertă sau comenzi" },
      { name: "Service-uri auto", need: "servicii, programare și buton de apel" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Constanța?", a: "Da. Lucrăm online cu firme din tot județul Constanța, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  voluntari: {
    intro: [
      "Voluntari e lipit de București, cu zona de birouri Pipera și cartiere noi, deci mii de firme și de familii care caută servicii aproape de casă.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Ilfov.",
    ],
    businesses: [
      { name: "Firme de servicii pentru birouri", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Firme de renovări și curățenie", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Restaurante și cafenele", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Ilfov?", a: "Da. Lucrăm online cu firme din tot județul Ilfov, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  "popesti-leordeni": {
    intro: [
      "Popești-Leordeni e unul dintre orașele care cresc cel mai repede lângă București, cu multe ansambluri rezidențiale noi și afaceri locale noi.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Ilfov.",
    ],
    businesses: [
      { name: "Firme de renovări și amenajări", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Grădinițe și after-school", need: "program, înscriere online, galerie" },
      { name: "Restaurante și livrări", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Ilfov?", a: "Da. Lucrăm online cu firme din tot județul Ilfov, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
  bragadiru: {
    intro: [
      "Bragadiru e un oraș din Ilfov, în sud-vestul Bucureștiului, cu cartiere noi și o piață locală în creștere.",
      "Pentru firmele de aici, un site rapid pe telefon și un profil Google completat sunt diferența dintre a fi găsit și a fi ocolit la căutările din oraș și din județul Ilfov.",
    ],
    businesses: [
      { name: "Firme de renovări și amenajări", need: "galerie de lucrări, servicii și zone acoperite" },
      { name: "Clinici și cabinete", need: "programare online și pagini pe specialități" },
      { name: "Grădinițe și after-school", need: "program, înscriere online, galerie" },
      { name: "Restaurante și livrări", need: "meniu, rezervări și hartă" },
    ],
    faqs: [
      { q: "Faceți site-uri pentru firme din tot județul Ilfov?", a: "Da. Lucrăm online cu firme din tot județul Ilfov, iar pagina se optimizează pe orașul în care vrei să te găsească clienții." },
      { q: "Cât costă un site de prezentare?", a: "Pornește de la 1.500 lei; magazinul online pornește de la 4.000 lei." },
    ],
  },
};

export function getCityContent(slug: string): CityContent | undefined {
  return CITY_CONTENT[slug];
}
