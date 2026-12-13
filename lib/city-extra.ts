// Text în plus, scris pentru fiecare oraș în parte: zone, localități din jur,
// ce caută oamenii de acolo și întrebări locale. Fără cifre inventate.
// Se adaugă peste CITY_CONTENT, ca paginile de oraș să nu semene între ele.

export type CityExtra = {
  more: string[];
  faqs: { q: string; a: string }[];
};

export const CITY_EXTRA: Record<string, CityExtra> = {
  iasi: {
    more: [
      "Clienții din Iași caută pe zone: Copou, Tătărași, Nicolina, Păcurari, Podu Roș, Canta sau Bucium. O clinică din Tătărași și un salon din Copou nu concurează pe aceleași căutări, așa că site-ul trebuie să spună clar zona și cum se ajunge acolo.",
      "Studenții și angajații din IT aleg aproape totul de pe telefon: programare la dentist, sală, livrare de mâncare, cursuri. Un site care se încarcă greu sau nu are buton de sunat pierde clientul în câteva secunde, în favoarea firmei de lângă.",
    ],
    faqs: [
      { q: "Faceți site pentru o clinică privată din Iași?", a: "Da. Pentru clinici facem pagini separate pe fiecare specialitate și medic, programare online și prețuri orientative, pentru că pacienții din Iași compară mai multe clinici înainte să sune." },
      { q: "Lucrați și cu firme din Pașcani, Hârlău sau Târgu Frumos?", a: "Da, cu firme din tot județul Iași. Site-ul se poate optimiza pe localitatea din care vrei clienți, nu doar pe municipiu." },
      { q: "Pot avea site în română și engleză pentru studenții străini?", a: "Da. Mulți studenți străini de la universitățile din Iași caută servicii în engleză, așa că varianta în engleză aduce clienți pe care concurența îi pierde." },
    ],
  },
  suceava: {
    more: [
      "Turiștii care vin la mănăstirile din Bucovina, la Voroneț, Moldovița, Sucevița sau Putna, își caută cazarea și masa înainte să plece de acasă. Pensiunile din Gura Humorului, Vatra Moldoviței sau Sucevița care apar sus pe Google iau rezervările direct, fără comisionul platformelor de rezervări.",
      "În municipiu, clienții caută pe cartiere, ca Obcini, George Enescu, Burdujeni sau Zamca, iar firmele de construcții și cele care lucrează lemnul vând în tot județul și în afară. Pentru ele contează un site cu lucrări făcute, poze reale și formular de cerere de ofertă.",
    ],
    faqs: [
      { q: "Faceți site cu rezervări pentru o pensiune din Bucovina?", a: "Da. Pensiunea primește site cu camere, prețuri, galerie și cerere de rezervare directă, plus pagini pe obiectivele din jur, ca turiștii care caută mănăstirile să ajungă la tine." },
      { q: "Lucrați cu firme din Rădăuți, Fălticeni sau Câmpulung Moldovenesc?", a: "Da, cu firme din tot județul Suceava, iar pagina se poate face pe orașul din care vrei clienți." },
      { q: "Puteți face site în mai multe limbi pentru turiști?", a: "Da. Pentru turismul din Bucovina recomandăm română și engleză; se pot adăuga și alte limbi, la preț fix pe limbă." },
    ],
  },
  bacau: {
    more: [
      "Bacăul e oraș de trecere între Moldova și Transilvania, pe drumul spre Valea Trotușului și spre Slănic Moldova. Firmele de transport, depozitele și service-urile de pe DN2 primesc mulți clienți din afara orașului, care îi caută pe Google când au nevoie urgent.",
      "În oraș, oamenii caută pe zone precum Centru, Mioriței, Bistrița Lac, CFR sau Gherăiești. Pentru firmele mici, ca saloane, cabinete sau ateliere, ce aduce telefoane noi e un site clar, cu adresa pe hartă și program afișat.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Onești, Moinești sau Comănești?", a: "Da, cu firme din tot județul Bacău. Pentru Valea Trotușului facem pagina pe orașul tău, ca să te găsească oamenii din zonă." },
      { q: "Faceți site pentru firme de transport și logistică din Bacău?", a: "Da: servicii, rute, flotă, cerere de ofertă rapidă și, unde e nevoie, versiune în engleză pentru clienții din afară." },
      { q: "Mă ajutați și cu profilul Google al firmei din Bacău?", a: "Da. Configurăm profilul Google cu adresa, programul și pozele, legat de site, ca să apari pe hartă la căutările din oraș." },
    ],
  },
  "piatra-neamt": {
    more: [
      "Piatra Neamț trăiește tot mai mult din turism: telegondola spre Cozla, lacul Bicaz, Cheile Bicazului, Ceahlăul și mănăstirile Agapia, Văratec și Neamț. Cazările și restaurantele care se văd bine pe Google culeg turiștii întregii văi a Bistriței.",
      "Clienții din oraș caută pe zone precum Centru, Dărmănești, Precista, Mărăței sau Speranța. Pentru firmele de servicii, un site care răspunde direct la întrebările de preț și de program aduce apeluri în loc de vizite pierdute.",
    ],
    faqs: [
      { q: "Faceți site pentru o cabană sau pensiune pe Valea Bistriței?", a: "Da: camere, prețuri, galerie, rezervare directă și pagini despre Bicaz, Ceahlău și obiectivele din jur, ca să te găsească turiștii care își plănuiesc drumul." },
      { q: "Lucrați și cu firme din Târgu Neamț sau Roman?", a: "Da, cu firme din tot județul Neamț." },
      { q: "Pot primi rezervări direct, fără comision?", a: "Da. Cererile de rezervare vin pe email și telefon, direct la tine, fără comisionul platformelor." },
    ],
  },
  roman: {
    more: [
      "Romanul e al doilea oraș al județului Neamț, cu tradiție în industria metalurgică și cu o piață de comerț și servicii care deservește și comunele din jur, până spre Bacău și Iași.",
      "Aici concurența online e încă mică: multe firme locale nu au site sau au unul vechi, care nu se vede pe telefon. Un site rapid, cu servicii clare și număr de telefon la vedere, te pune în fața lor la căutările din zonă.",
    ],
    faqs: [
      { q: "Faceți site pentru firme mici din Roman?", a: "Da. Majoritatea clienților noștri sunt firme mici: service-uri, cabinete, magazine, firme de construcții. Site-ul de prezentare pornește de la 1.500 lei." },
      { q: "Pot apărea pe Google și pentru comunele din jurul Romanului?", a: "Da. Pagina se poate optimiza pe Roman și pe localitățile din jur din care vin clienții tăi." },
      { q: "Ne vedem și față în față?", a: "Discuția de început se poate face la telefon sau video, iar restul proiectului merge online, ca să nu pierzi timp cu drumuri." },
    ],
  },
  vaslui: {
    more: [
      "Vasluiul e un oraș mic, cu agricultură în tot județul, industrie ușoară și o piață de servicii în care aproape toată lumea se cunoaște. Clienții noi însă, mai ales cei tineri, caută întâi pe telefon, chiar și pentru un meșter sau un service.",
      "Pentru firmele din Vaslui, un site serios e încă un lucru care te scoate în evidență: puțini concurenți au o prezență online îngrijită, așa că pozițiile bune pe Google se prind repede.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Bârlad, Huși sau Negrești?", a: "Da, cu firme din tot județul Vaslui; pagina se face pe localitatea din care vrei clienți." },
      { q: "Faceți site pentru ferme și producători agricoli din Vaslui?", a: "Da: prezentare, produse, cerere de ofertă și, dacă vrei, comenzi online cu livrare în județ." },
      { q: "Se poate plăti site-ul în rate?", a: "Da, site-ul de prezentare se poate plăti în două rate." },
    ],
  },
  galati: {
    more: [
      "Galațiul e cel mai mare port la Dunăre, cu șantier naval, combinat siderurgic și multe firme de transport, logistică și servicii industriale. Multe dintre ele lucrează cu parteneri din străinătate, care le caută online și judecă firma după site.",
      "În oraș, clienții caută pe zone precum Țiglina, Mazepa, Micro 19, Micro 40 sau Centru, iar mulți vin și din Brăila, aflată foarte aproape. Firmele care apar sus pe ambele orașe câștigă o piață dublă.",
    ],
    faqs: [
      { q: "Faceți site în engleză pentru firme din portul Galați?", a: "Da. Pentru firmele navale și de logistică recomandăm site în română și engleză, cu servicii, certificări și cerere de ofertă." },
      { q: "Pot apărea pe Google și în Brăila?", a: "Da. Facem pagini separate pentru Galați și Brăila, ca să te găsească clienții din ambele orașe." },
      { q: "Lucrați cu firme din Tecuci sau Târgu Bujor?", a: "Da, cu firme din tot județul Galați." },
    ],
  },
  focsani: {
    more: [
      "Clienții cramelor din Vrancea vin din toată țara: oameni care caută vin de la producător, degustări la Panciu sau Odobești, cadouri pentru firme. Un magazin online cu poveste, soiuri și livrare prin curier vinde și în afara sezonului de vizite.",
      "În Focșani, firmele de servicii concurează pe căutări simple, ca „dentist Focșani” sau „service auto Focșani”. Puține au site bun, așa că un site rapid cu prețuri orientative și buton de sunat te pune direct în fața lor.",
    ],
    faqs: [
      { q: "Faceți site cu programări pentru degustări la cramă?", a: "Da: pagina de degustări, calendar sau cerere de rezervare, plus prezentarea cramei și a vinurilor." },
      { q: "Ce trebuie să aibă magazinul online al unei crame?", a: "Fișă pe fiecare vin (soi, an, podgorie), verificarea vârstei, plată cu cardul și livrare prin curier, plus pachete cadou pentru firme." },
      { q: "Lucrați cu firme din Mărășești?", a: "Da, cu firme din tot județul Vrancea, inclusiv Mărășești, Adjud, Panciu și Odobești." },
    ],
  },
  barlad: {
    more: [
      "Bârladul e al doilea oraș al județului Vaslui, cu tradiție culturală și industrială și cu o piață care deservește sudul județului, până spre Tutova și Murgeni.",
      "Concurența online e mică: multe firme din Bârlad se bazează doar pe recomandări. Primele care își fac un site corect și un profil Google îngrijit iau aproape toate căutările locale.",
    ],
    faqs: [
      { q: "Faceți site pentru firme din Bârlad?", a: "Da. Site-ul de prezentare pornește de la 1.500 lei și e gata în aproximativ două săptămâni." },
      { q: "Pot apărea pe Google pentru tot sudul județului Vaslui?", a: "Da, pagina se poate optimiza pe Bârlad și pe localitățile din jur." },
      { q: "Mă ajutați cu textele și pozele?", a: "Da. Îți spunem exact ce ne trebuie și scriem noi textele după o discuție scurtă cu tine." },
    ],
  },
  dorohoi: {
    more: [
      "Dorohoiul e al doilea oraș al județului Botoșani, aproape de granița de nord, cu o piață de comerț și servicii care deservește comunele din nordul județului.",
      "Mulți oameni din zonă lucrează în străinătate și caută din diaspora firme de construcții, meșteri sau servicii pentru familia de acasă. Un site clar, cu poze din lucrări și număr de WhatsApp, îi aduce direct la tine.",
    ],
    faqs: [
      { q: "Sunteți aproape de Dorohoi?", a: "Da, Imperial Media e din Botoșani, la mai puțin de o oră de Dorohoi. Ne putem vedea dacă e nevoie, iar restul merge online." },
      { q: "Faceți site pentru firme de construcții din Dorohoi?", a: "Da: lucrări făcute, poze, servicii, zone acoperite și cerere de ofertă, plus buton de WhatsApp pentru clienții din diaspora." },
      { q: "Pot apărea și în ziarul local?", a: "Da, la lansare poți primi un articol în Botoșani Expres, ziarul local din rețeaua noastră." },
    ],
  },
  radauti: {
    more: [
      "Rădăuțiul e în inima Bucovinei, aproape de Sucevița, Putna și Marginea, cunoscută pentru ceramica neagră. Turiștii trec prin oraș spre mănăstiri și caută cazare, masă și meșteșugari locali pe telefon.",
      "Pentru firmele din Rădăuți, un site bine făcut înseamnă clienți și din tot nordul județului Suceava, și din turismul care trece prin zonă în fiecare sezon.",
    ],
    faqs: [
      { q: "Faceți site pentru un atelier de ceramică din Marginea?", a: "Da: prezentarea atelierului, produse, comenzi online și pagini pentru turiștii care vor să vă viziteze." },
      { q: "Lucrați cu pensiuni din zona Rădăuți–Sucevița?", a: "Da: camere, prețuri, galerie și rezervare directă, fără comision." },
      { q: "Cât costă un site în Rădăuți?", a: "Site-ul de prezentare pornește de la 1.500 lei, magazinul online de la 4.000 lei." },
    ],
  },
  "campulung-moldovenesc": {
    more: [
      "Câmpulung Moldovenesc e oraș de munte, între Obcinele Bucovinei și Rarău, cu turism de iarnă și de vară și cu tradiție în prelucrarea lemnului. Cazările și ghizii montani care se văd online își umplu sezonul mai ușor.",
      "Turiștii caută pe Google „cazare Câmpulung Moldovenesc”, „Rarău” sau „Pojorâta” cu săptămâni înainte. Un site cu poze reale, prețuri și rezervare directă câștigă în fața anunțurilor fără detalii.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune lângă Rarău?", a: "Da: camere, prețuri pe sezon, galerie, trasee din zonă și rezervare directă." },
      { q: "Lucrați și cu firme de prelucrare a lemnului din zonă?", a: "Da: produse, capacitate, lucrări făcute și cerere de ofertă, inclusiv în engleză pentru clienții din afară." },
      { q: "Pot apărea și pentru Vatra Dornei sau Pojorâta?", a: "Da, pagina se poate optimiza pe localitățile din jur din care vin clienții." },
    ],
  },
  bucuresti: {
    more: [
      "În București nimeni nu caută „firmă în București”, ci pe sector și pe cartier: Drumul Taberei, Titan, Berceni, Militari, Floreasca, Pipera sau Dristor. Un cabinet din Titan nu concurează cu unul din Băneasa, așa că site-ul trebuie să spună clar zona, cum ajungi și cât stai la coadă.",
      "Concurența online e cea mai mare din țară, deci câștigă cine răspunde cel mai repede la întrebările clientului: preț, program, parcare, recenzii reale. Site-urile lente sau fără telefon la vedere pierd clientul în favoarea primei firme de pe hartă.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe sectorul meu din București?", a: "Da. Facem pagini pe sectorul și cartierele în care lucrezi, ca să apari la căutările din zona ta, nu pierdut în tot Bucureștiul." },
      { q: "Lucrați și cu firme din Ilfov: Voluntari, Otopeni, Chiajna?", a: "Da, cu firme din București și din tot Ilfovul." },
      { q: "Faceți magazine online pentru firme din București?", a: "Da, magazinul online pornește de la 4.000 lei, cu plăți cu cardul, curier și facturare legate." },
    ],
  },
  ploiesti: {
    more: [
      "Ploieștiul e oraș de industrie, cu rafinării, firme de servicii petroliere și multe firme de logistică pe drumul spre Brașov. Pentru firmele B2B, site-ul e primul lucru pe care îl verifică un client nou înainte să ceară ofertă.",
      "Clienții din oraș caută pe zone ca Nord, Malu Roșu, Vest, Mihai Bravu sau Bereasca, iar Valea Prahovei, cu Sinaia, Bușteni și Azuga, aduce mult turism. Pensiunile de pe vale care apar sus pe Google iau rezervările înaintea concurenței.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune pe Valea Prahovei?", a: "Da: camere, prețuri pe sezon, galerie și rezervare directă, plus pagini despre pârtii și trasee din zonă." },
      { q: "Lucrați cu firme din Câmpina, Băicoi sau Mizil?", a: "Da, cu firme din tot județul Prahova." },
      { q: "Faceți site-uri pentru firme industriale și de servicii petroliere?", a: "Da: servicii, certificări, proiecte, cerere de ofertă și variantă în engleză pentru partenerii din afară." },
    ],
  },
  pitesti: {
    more: [
      "Piteștiul trăiește din industria auto, cu uzina Dacia de la Mioveni și furnizorii ei, plus comerț și servicii. Mulți angajați au venituri stabile și caută online servicii bune: clinici, săli, restaurante, construcții.",
      "Clienții caută pe zone precum Trivale, Găvana, Prundu, Războieni sau Exercițiu. În sezon, mulți trec spre Curtea de Argeș și Transfăgărășan, așa că și turismul din zonă se joacă tot pe Google.",
    ],
    faqs: [
      { q: "Faceți site pentru furnizori auto din zona Pitești–Mioveni?", a: "Da: capacități, certificări, piese, cerere de ofertă și versiune în engleză pentru clienții străini." },
      { q: "Lucrați cu firme din Curtea de Argeș sau Câmpulung?", a: "Da, cu firme din tot județul Argeș." },
      { q: "Faceți site pentru pensiuni de pe Transfăgărășan?", a: "Da: camere, prețuri, galerie, rezervare directă și informații despre drum și obiective." },
    ],
  },
  targoviste: {
    more: [
      "Târgoviștea, fostă capitală a Țării Românești, are Curtea Domnească și Turnul Chindiei, industrie și comerț, la mai puțin de o oră și jumătate de București. Clienții compară firmele locale cu oferta din capitală, deci site-ul trebuie să arate profesionist.",
      "Firmele care apar bine pe Google în Târgoviște culeg și căutările din tot județul Dâmbovița, de la Pucioasa și Fieni până la Găești și Titu.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Pucioasa, Moreni sau Găești?", a: "Da, cu firme din tot județul Dâmbovița." },
      { q: "Faceți site pentru firme de construcții din Târgoviște?", a: "Da: lucrări făcute, poze reale, servicii, zone acoperite și cerere de ofertă." },
      { q: "Cât costă un site în Târgoviște?", a: "Site-ul de prezentare pornește de la 1.500 lei, magazinul online de la 4.000 lei." },
    ],
  },
  buzau: {
    more: [
      "Buzăul e nod rutier și feroviar între Moldova, Muntenia și Ardeal, cu comerț, agricultură și industrie ușoară. Firmele de transport și service-urile de pe drumurile mari primesc mulți clienți din trecere, care le caută urgent pe telefon.",
      "Zona are și turism: Vulcanii Noroioși, Dealul Istrița cu podgoriile Pietroasele și satele de munte de pe Valea Buzăului. Cazările și cramele care se văd online iau turiștii care își plănuiesc drumul.",
    ],
    faqs: [
      { q: "Faceți site pentru pensiuni din zona Vulcanilor Noroioși?", a: "Da: camere, prețuri, rezervare directă și pagini despre obiectivele din jur." },
      { q: "Lucrați cu firme din Râmnicu Sărat sau Nehoiu?", a: "Da, cu firme din tot județul Buzău." },
      { q: "Faceți site pentru crame din Pietroasele?", a: "Da: prezentarea cramei, vinurile, degustări și magazin online cu livrare prin curier." },
    ],
  },
  braila: {
    more: [
      "Brăila, oraș-port la Dunăre, are un centru istoric frumos, comerț și servicii, iar Galațiul e foarte aproape. Mulți clienți caută în ambele orașe, așa că firmele care apar sus în Brăila și Galați câștigă o piață dublă.",
      "Clienții caută pe zone ca Viziru, Hipodrom, Radu Negru sau Centru. Concurența online e încă moderată, deci un site rapid și un profil Google îngrijit urcă destul de repede.",
    ],
    faqs: [
      { q: "Pot apărea pe Google și în Galați?", a: "Da, facem pagini separate pentru Brăila și Galați." },
      { q: "Lucrați cu firme din Însurăței sau Ianca?", a: "Da, cu firme din tot județul Brăila." },
      { q: "Faceți site pentru firme agricole din Bărăgan?", a: "Da: produse, utilaje, servicii, cerere de ofertă și, dacă vrei, comenzi online." },
    ],
  },
  slobozia: {
    more: [
      "Slobozia e reședința Ialomiței, în mijlocul Bărăganului, cu agricultură mare în jur și o piață de servicii care deservește tot județul, până la Urziceni, Fetești și Țăndărei.",
      "Firmele agricole, de utilaje și de transport din zonă au clienți în toată țara, care judecă seriozitatea după site. Puține au o prezență online bună, deci locul de sus e liber.",
    ],
    faqs: [
      { q: "Faceți site pentru firme de utilaje agricole din Ialomița?", a: "Da: catalog de utilaje, piese, service și cerere de ofertă." },
      { q: "Lucrați cu firme din Urziceni, Fetești sau Țăndărei?", a: "Da, cu firme din tot județul Ialomița." },
      { q: "Pot vinde produse agricole online?", a: "Da, cu un magazin online simplu sau formular de comandă, cu livrare în județ sau prin curier." },
    ],
  },
  calarasi: {
    more: [
      "Călărașiul e la Dunăre, cu agricultură mare, port și industrie, aproape de podul spre Ostrov și de granița cu Bulgaria. Firmele de transport și agricultură lucrează cu clienți din toată țara, care le caută online.",
      "În oraș, concurența online e mică: primele firme de servicii care își fac un site corect iau căutările locale fără luptă. Turismul de pescuit și de pe Dunăre e o piață în care rezervările se fac tot pe Google.",
    ],
    faqs: [
      { q: "Faceți site pentru pensiuni sau bălți de pescuit pe Dunăre?", a: "Da: prezentare, prețuri, galerie și rezervare directă." },
      { q: "Lucrați cu firme din Oltenița?", a: "Da, cu firme din tot județul Călărași." },
      { q: "Cât costă un site în Călărași?", a: "Site-ul de prezentare pornește de la 1.500 lei, magazinul online de la 4.000 lei." },
    ],
  },
  giurgiu: {
    more: [
      "Giurgiu e port la Dunăre și punct de trecere spre Ruse, cu logistică, comerț și transport. Firmele de aici au clienți din București și din Bulgaria, care le găsesc doar dacă au site bun.",
      "Mulți bucureșteni caută servicii mai ieftine în Giurgiu, de la construcții la service auto. O pagină optimizată și pe căutările din sudul Bucureștiului aduce clienți pe care concurența locală nu îi vede.",
    ],
    faqs: [
      { q: "Pot atrage clienți din București?", a: "Da. Facem pagini care răspund și căutărilor din sudul Bucureștiului, nu doar din Giurgiu." },
      { q: "Faceți site și în bulgară sau engleză?", a: "Da, la preț fix pe limbă, pentru clienții de peste Dunăre." },
      { q: "Lucrați cu firme din Bolintin sau Mihăilești?", a: "Da, cu firme din tot județul Giurgiu." },
    ],
  },
  alexandria: {
    more: [
      "Alexandria e reședința Teleormanului, oraș agricol și administrativ, cu o piață de servicii care deservește tot județul, de la Roșiori de Vede până la Turnu Măgurele și Zimnicea.",
      "Aici puține firme au site bun, așa că oricine își face o prezență online serioasă ajunge repede sus la căutări ca „service auto Alexandria” sau „construcții Teleorman”.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Roșiori de Vede, Turnu Măgurele sau Zimnicea?", a: "Da, cu firme din tot județul Teleorman." },
      { q: "Faceți site pentru ferme din Teleorman?", a: "Da: produse, servicii, cerere de ofertă și comenzi online, dacă e nevoie." },
      { q: "Se poate plăti în rate?", a: "Da, site-ul de prezentare se poate plăti în două rate." },
    ],
  },
  slatina: {
    more: [
      "Slatina e oraș industrial, cunoscut pentru producția de aluminiu, cu o piață de servicii stabilă și o concurență online încă mică.",
      "Clienții din Olt caută pe telefon meșteri, service-uri, cabinete și restaurante, iar mulți nu găsesc decât anunțuri sau pagini de Facebook. Un site clar te scoate în față și pentru Caracal, Balș sau Corabia.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Caracal, Balș sau Corabia?", a: "Da, cu firme din tot județul Olt." },
      { q: "Faceți site pentru firme industriale din Slatina?", a: "Da: servicii, capacități, certificări și cerere de ofertă." },
      { q: "Cât durează un site?", a: "Un site de prezentare e gata în aproximativ două săptămâni de la primirea textelor și pozelor." },
    ],
  },
  "ramnicu-valcea": {
    more: [
      "Râmnicu Vâlcea are în jur stațiunile Călimănești–Căciulata, Băile Olănești și Băile Govora, plus mănăstirile Cozia și Horezu cu ceramica sa. Turismul balnear și cel cultural aduc clienți tot anul, care își caută cazarea online.",
      "În oraș, firmele de servicii concurează pe zone precum Centru, Ostroveni sau Nord. Un site rapid, cu prețuri și programări online, aduce apeluri directe.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune din Călimănești sau Olănești?", a: "Da: camere, tratamente din zonă, prețuri, galerie și rezervare directă." },
      { q: "Lucrați cu meșteri olari din Horezu?", a: "Da: prezentarea atelierului, produse și magazin online cu livrare prin curier." },
      { q: "Lucrați cu firme din Drăgășani sau Brezoi?", a: "Da, cu firme din tot județul Vâlcea." },
    ],
  },
  campina: {
    more: [
      "Câmpina e la intrarea pe Valea Prahovei, cu tradiție petrolieră, Castelul Iulia Hasdeu și mulți locuitori care fac naveta spre Ploiești și Brașov.",
      "Firmele din Câmpina au clienți și din Breaza, Comarnic sau Sinaia. Un site care se vede pe căutările din toată zona de nord a Prahovei aduce mai mult decât orice anunț.",
    ],
    faqs: [
      { q: "Pot apărea pe Google și în Breaza sau Comarnic?", a: "Da, pagina se poate optimiza pe localitățile din jur." },
      { q: "Faceți site pentru pensiuni din zona Câmpina–Breaza?", a: "Da: camere, prețuri, galerie și rezervare directă." },
      { q: "Cât costă un site în Câmpina?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  craiova: {
    more: [
      "Craiova e cel mai mare oraș din Oltenia, cu uzina Ford Otosan, universitate mare și o piață de servicii care crește. Mulți tineri lucrează în industrie și IT și caută totul pe telefon.",
      "Clienții caută pe cartiere precum Brazda lui Novac, Rovine, Craiovița, Lăpuș sau 1 Mai. Concurența online e încă sub nivelul orașelor mari din Ardeal, deci primele firme cu site bun urcă repede.",
    ],
    faqs: [
      { q: "Lucrați cu furnizori din zona industrială a Craiovei?", a: "Da: servicii, capacități, certificări, cerere de ofertă și versiune în engleză." },
      { q: "Lucrați cu firme din Calafat, Băilești sau Filiași?", a: "Da, cu firme din tot județul Dolj." },
      { q: "Faceți site pentru clinici din Craiova?", a: "Da: pagini pe specialități și medici, programare online și prețuri orientative." },
    ],
  },
  "drobeta-turnu-severin": {
    more: [
      "Drobeta-Turnu Severin e la Dunăre, lângă Porțile de Fier, cu ruinele podului lui Traian și Cazanele Dunării în apropiere. Turismul de pe Clisura Dunării, de la Orșova la Dubova și Eșelnița, se rezervă aproape tot online.",
      "În oraș, concurența online e mică, iar firmele care își fac acum un site serios prind pozițiile de sus fără mare efort.",
    ],
    faqs: [
      { q: "Faceți site pentru pensiuni de pe Clisura Dunării?", a: "Da: camere, excursii cu barca la Cazane, prețuri și rezervare directă." },
      { q: "Lucrați cu firme din Orșova sau Strehaia?", a: "Da, cu firme din tot județul Mehedinți." },
      { q: "Pot avea site și în engleză pentru turiști?", a: "Da, la preț fix pe limbă." },
    ],
  },
  "targu-jiu": {
    more: [
      "Târgu Jiu e orașul lui Brâncuși, cu Coloana Infinitului, Poarta Sărutului și Masa Tăcerii, iar în jur sunt Defileul Jiului, Rânca și mănăstirea Tismana. Turiștii caută cazare și restaurante pe telefon înainte să ajungă.",
      "Economia locală trece de la minerit și energie spre servicii și turism. Firmele care se mișcă acum online prind locurile bune înaintea celorlalte.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune la Rânca?", a: "Da: camere, prețuri pe sezon, pârtii și trasee, galerie și rezervare directă." },
      { q: "Lucrați cu firme din Motru, Rovinari sau Novaci?", a: "Da, cu firme din tot județul Gorj." },
      { q: "Cât costă un site în Târgu Jiu?", a: "Site-ul de prezentare pornește de la 1.500 lei, magazinul online de la 4.000 lei." },
    ],
  },
  "cluj-napoca": {
    more: [
      "În Cluj clienții caută pe cartiere: Mărăști, Mănăștur, Gheorgheni, Zorilor, Grigorescu, Bună Ziua sau, tot mai des, Florești și Baciu. O firmă din Florești care apare doar la „Cluj” pierde exact clienții de lângă ea.",
      "Standardul e cel mai sus din țară: clienții vin din IT și universități și recunosc pe loc un site făcut din șablon. Câștigă site-urile rapide, cu texte clare, prețuri și programare online, nu cele încărcate cu efecte.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe Florești sau pe un cartier din Cluj?", a: "Da, facem pagini pe zonele în care lucrezi, ca să apari la căutările de lângă tine." },
      { q: "Lucrați cu firme din Turda, Dej sau Gherla?", a: "Da, cu firme din tot județul Cluj." },
      { q: "Faceți site în engleză pentru clienți străini din Cluj?", a: "Da, la preț fix pe limbă; în Cluj mulți clienți, studenți și firme străine caută în engleză." },
    ],
  },
  brasov: {
    more: [
      "Brașovul trăiește din turism tot anul: Centrul Vechi, Poiana Brașov, Bran, Râșnov și Predeal. Turiștii aleg cazarea și restaurantul pe telefon, după poze, recenzii și cât de ușor rezervă.",
      "Pe lângă turism, Brașovul are industrie și multe firme de servicii. Clienții din oraș caută pe zone precum Răcădău, Astra, Tractorul, Noua sau Schei, iar cei din Săcele, Ghimbav și Cristian vor firme de lângă ei.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune în Bran sau Moieciu?", a: "Da: camere, prețuri pe sezon, galerie, rezervare directă fără comision și pagini despre obiectivele din jur." },
      { q: "Lucrați cu firme din Făgăraș, Codlea sau Săcele?", a: "Da, cu firme din tot județul Brașov." },
      { q: "Faceți site multilingv pentru turiști?", a: "Da: română, engleză și alte limbi la cerere, la preț fix pe limbă." },
    ],
  },
  sibiu: {
    more: [
      "Sibiul are turism cultural tot anul, cu Piața Mare, Muzeul Brukenthal, Muzeul ASTRA și festivalurile de teatru și jazz, plus Păltinișul și Mărginimea Sibiului aproape. Cazările și restaurantele cu site bun prind turiștii înainte să ajungă.",
      "Zona industrială are mulți furnizori auto care lucrează cu clienți din străinătate. Pentru ei, site-ul în engleză, cu certificări și capacitate de producție, e cartea de vizită.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune din Mărginimea Sibiului?", a: "Da: camere, preparate tradiționale, prețuri, galerie și rezervare directă." },
      { q: "Lucrați cu firme din Mediaș, Cisnădie sau Avrig?", a: "Da, cu firme din tot județul Sibiu." },
      { q: "Faceți site în germană?", a: "Da, la preț fix pe limbă; în Sibiu mulți parteneri și turiști vin din zona germanofonă." },
    ],
  },
  "targu-mures": {
    more: [
      "Târgu Mureș e oraș bilingv, cu clienți care caută și în română, și în maghiară. Un site în ambele limbi ajunge la tot orașul, nu doar la jumătate din el.",
      "Orașul are universitate de medicină, clinici și cabinete private multe, iar pacienții compară online înainte să programeze. Pagini clare pe specialități, prețuri orientative și programare online fac diferența.",
    ],
    faqs: [
      { q: "Faceți site în română și maghiară?", a: "Da, la preț fix pe limbă; în Târgu Mureș varianta în maghiară aduce clienți pe care concurența îi pierde." },
      { q: "Lucrați cu firme din Reghin, Sighișoara sau Luduș?", a: "Da, cu firme din tot județul Mureș." },
      { q: "Faceți site pentru clinici din Târgu Mureș?", a: "Da: specialități, medici, programare online și prețuri orientative." },
    ],
  },
  "alba-iulia": {
    more: [
      "Alba Iulia are Cetatea Alba Carolina, una dintre cele mai vizitate cetăți din țară, iar în jur sunt podgoriile de pe Valea Târnavelor și Munții Apuseni. Turismul aduce clienți pentru cazări, restaurante și ghizi tot anul.",
      "Firmele din oraș deservesc și Sebeșul, Blajul, Aiudul și Cugirul. Un site care se vede pe tot județul Alba aduce clienți în plus față de recomandări.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune lângă Cetatea Alba Carolina?", a: "Da: camere, prețuri, galerie, rezervare directă și ce poți vizita în jur." },
      { q: "Lucrați cu firme din Sebeș, Blaj sau Aiud?", a: "Da, cu firme din tot județul Alba." },
      { q: "Faceți site pentru crame din Alba?", a: "Da: prezentarea cramei, vinurile, degustări și magazin online." },
    ],
  },
  bistrita: {
    more: [
      "Bistrița e la poarta spre Pasul Tihuța și Bucovina, cu industrie, comerț și multe familii cu oameni plecați în străinătate, care caută de acolo meșteri și firme de construcții pentru casele de acasă.",
      "Un site cu lucrări făcute, poze reale și buton de WhatsApp aduce clienți din diaspora, care nu dau telefon la întâmplare, ci aleg firma după ce văd online.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Beclean sau Năsăud?", a: "Da, cu firme din tot județul Bistrița-Năsăud." },
      { q: "Faceți site pentru firme de construcții cu clienți din diaspora?", a: "Da: lucrări cu poze, servicii, prețuri orientative și WhatsApp la vedere." },
      { q: "Faceți site pentru pensiuni din zona Colibița sau Tihuța?", a: "Da: camere, prețuri, galerie și rezervare directă." },
    ],
  },
  deva: {
    more: [
      "Deva e reședința Hunedoarei, cu Cetatea Devei deasupra orașului, iar în jur sunt Castelul Corvinilor, Cetățile Dacice din Munții Orăștiei și Geoagiu Băi. Turismul cultural și balnear se rezervă tot online.",
      "Firmele din Deva lucrează și pentru Hunedoara, Simeria, Orăștie și Brad. Pagina pe fiecare localitate din care vin clienții te scoate în față la căutările lor.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Hunedoara, Orăștie sau Simeria?", a: "Da, cu firme din tot județul Hunedoara." },
      { q: "Faceți site pentru o pensiune lângă Sarmizegetusa Regia?", a: "Da: camere, trasee, prețuri și rezervare directă." },
      { q: "Cât costă un site în Deva?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  hunedoara: {
    more: [
      "Hunedoara e orașul Castelului Corvinilor, unul dintre cele mai vizitate monumente din țară, și are tradiție siderurgică. Turiștii care vin la castel caută unde să mănânce și să doarmă, pe telefon.",
      "Economia locală se mută spre servicii și turism, iar concurența online e încă mică. Restaurantele și cazările cu site bun iau turiștii castelului.",
    ],
    faqs: [
      { q: "Faceți site pentru un restaurant lângă Castelul Corvinilor?", a: "Da: meniu, poze, program, rezervare și hartă, ca să te găsească turiștii de la castel." },
      { q: "Lucrați cu firme din Deva sau Călan?", a: "Da, cu firme din tot județul Hunedoara." },
      { q: "Se poate face site și în engleză?", a: "Da, la preț fix pe limbă." },
    ],
  },
  sighisoara: {
    more: [
      "Sighișoara e cetate medievală locuită, în patrimoniul UNESCO, cu Turnul cu Ceas și Casa Vlad Dracul. Aproape toată economia orașului vine din turism: cazări, restaurante, ghizi și ateliere.",
      "Turiștii străini aleg tot online și în engleză. Cazările care au site propriu cu rezervare directă scapă de comisioanele platformelor și au clienți care revin.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune în cetatea Sighișoara?", a: "Da: camere, prețuri, galerie, rezervare directă și versiune în engleză și germană." },
      { q: "Faceți site pentru ghizi și tururi?", a: "Da: tururi, prețuri, calendar și cerere de rezervare." },
      { q: "Lucrați cu firme din Saschiz sau Biertan?", a: "Da, cu firme din toată zona, din județele Mureș și Sibiu." },
    ],
  },
  medias: {
    more: [
      "Mediașul are centru medieval, industrie legată de gazul natural și podgoriile de pe Valea Târnavelor, cu Biertanul aproape. Firmele industriale lucrează cu parteneri din afară, care le judecă după site.",
      "Pentru firmele de servicii din oraș, concurența online e mică: un site clar și un profil Google îngrijit le pun primele la căutările locale.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Dumbrăveni sau Copșa Mică?", a: "Da, cu firme din toată zona Mediaș, din județul Sibiu." },
      { q: "Faceți site pentru crame de pe Târnave?", a: "Da: prezentarea cramei, vinurile, degustări și magazin online." },
      { q: "Faceți site în engleză sau germană pentru firme industriale?", a: "Da, la preț fix pe limbă." },
    ],
  },
  dej: {
    more: [
      "Dejul e la confluența Someșurilor, cu industrie și comerț, și la distanță mică de Cluj, de Gherla și de Salina Dej. Mulți clienți compară firmele locale cu cele din Cluj, deci prezentarea online contează.",
      "Concurența online e mult mai mică decât în Cluj-Napoca, așa că o firmă din Dej cu site bun urcă repede la căutările din zonă.",
    ],
    faqs: [
      { q: "Pot apărea pe Google și în Gherla?", a: "Da, pagina se poate optimiza pe Dej, Gherla și localitățile din jur." },
      { q: "Cât costă un site în Dej?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
      { q: "Ne putem vedea?", a: "Discuția se poate face la telefon sau video, iar restul proiectului merge online." },
    ],
  },
  turda: {
    more: [
      "Turda are Salina Turda, una dintre cele mai vizitate atracții din țară, plus Cheile Turzii aproape. Restaurantele și cazările care apar sus pe Google la „Salina Turda” iau turiștii zilnic.",
      "Orașul are și industrie, cu firme de materiale de construcții, iar Câmpia Turzii e aproape. Firmele de servicii locale au concurență online mică.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune lângă Salina Turda?", a: "Da: camere, prețuri, galerie, rezervare directă și informații despre salină și Cheile Turzii." },
      { q: "Lucrați cu firme din Câmpia Turzii?", a: "Da, cu firme din toată zona, din județul Cluj." },
      { q: "Se poate face site și în engleză?", a: "Da, la preț fix pe limbă." },
    ],
  },
  fagaras: {
    more: [
      "Făgărașul are Cetatea Făgărașului și e poarta spre Munții Făgăraș și Transfăgărășan, cu Bâlea Lac și Sâmbăta de Sus aproape. Turismul montan aduce clienți pentru cazări, ghizi și restaurante.",
      "Mulți oameni din Țara Făgărașului lucrează în străinătate și caută de acolo firme pentru casele de acasă. Site-ul cu lucrări și WhatsApp la vedere îi aduce direct.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune lângă Transfăgărășan?", a: "Da: camere, prețuri, trasee, starea drumului și rezervare directă." },
      { q: "Lucrați cu firme din Victoria sau Avrig?", a: "Da, cu firme din toată zona Făgărașului." },
      { q: "Cât costă un site în Făgăraș?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  timisoara: {
    more: [
      "Timișoara are mult IT, industrie auto și electronică, și clienți obișnuiți cu standarde vestice. Clienții caută pe zone precum Complex Studențesc, Iosefin, Fabric, Elisabetin, Circumvalațiunii sau, tot mai des, Dumbrăvița și Giroc.",
      "Firmele din Dumbrăvița, Giroc sau Moșnița care apar doar la „Timișoara” pierd vecinii. Paginile pe zonă aduc exact clienții care vor ceva aproape.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe Dumbrăvița sau Giroc?", a: "Da, facem pagini pe localitățile și cartierele în care lucrezi." },
      { q: "Lucrați cu firme din Lugoj, Sânnicolau Mare sau Jimbolia?", a: "Da, cu firme din tot județul Timiș." },
      { q: "Faceți site în engleză, germană sau sârbă?", a: "Da, la preț fix pe limbă." },
    ],
  },
  arad: {
    more: [
      "Aradul e oraș de graniță, cu industrie, logistică și multe firme care lucrează cu Ungaria și restul Europei. Partenerii din afară verifică site-ul înainte de orice ofertă.",
      "Clienții din oraș caută pe zone precum Micălaca, Grădiște, Aurel Vlaicu, Gai sau Centru, iar mulți arădeni din diaspora caută firme pentru casele de acasă. Site-ul în română și engleză acoperă ambele piețe.",
    ],
    faqs: [
      { q: "Faceți site în maghiară sau engleză pentru firme din Arad?", a: "Da, la preț fix pe limbă." },
      { q: "Lucrați cu firme din Lipova, Ineu sau Pecica?", a: "Da, cu firme din tot județul Arad." },
      { q: "Faceți site pentru firme de logistică din Arad?", a: "Da: servicii, rute, flotă, depozite și cerere de ofertă rapidă." },
    ],
  },
  resita: {
    more: [
      "Reșița are tradiție metalurgică și își mută economia spre servicii și turism, cu Semenicul, Văliug și Trei Ape aproape. Cabanele și pensiunile din jur se rezervă aproape numai online.",
      "Concurența online locală e mică, deci firmele care își fac acum site și profil Google iau locurile de sus fără luptă.",
    ],
    faqs: [
      { q: "Faceți site pentru o cabană la Semenic sau Văliug?", a: "Da: camere, prețuri pe sezon, galerie și rezervare directă." },
      { q: "Lucrați cu firme din Caransebeș sau Oravița?", a: "Da, cu firme din tot județul Caraș-Severin." },
      { q: "Cât costă un site în Reșița?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  lugoj: {
    more: [
      "Lugojul e al doilea oraș al județului Timiș, pe Timiș, cu industrie, comerț și o piață de servicii care deservește și comunele din jur, plus autostrada spre Timișoara și Deva.",
      "Mulți clienți compară firmele din Lugoj cu cele din Timișoara. Un site profesionist arată că nu trebuie să mai faci drumul până acolo.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Făget sau Buziaș?", a: "Da, cu firme din toată zona Lugojului." },
      { q: "Cât costă un site în Lugoj?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
      { q: "Pot apărea și la căutările din Timișoara?", a: "Da, cu o pagină separată, dacă lucrezi și acolo." },
    ],
  },
  oradea: {
    more: [
      "Oradea are centrul Art Nouveau renovat, Cetatea Oradea și stațiunile Băile Felix și 1 Mai aproape. Turismul balnear și cel de city-break aduc clienți tot anul.",
      "Clienții caută pe zone precum Rogerius, Nufărul, Ioșia, Velența sau Centru, și în română, și în maghiară. Mulți vin și din Ungaria, aflată foarte aproape.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune în Băile Felix?", a: "Da: camere, tratamente, prețuri, galerie și rezervare directă." },
      { q: "Faceți site în română și maghiară?", a: "Da, la preț fix pe limbă." },
      { q: "Lucrați cu firme din Salonta, Marghita sau Beiuș?", a: "Da, cu firme din tot județul Bihor." },
    ],
  },
  "satu-mare": {
    more: [
      "Satu Mare e oraș de graniță, cu industrie ușoară, comerț și clienți din Ungaria aproape, plus mulți sătmăreni plecați în Germania și Italia care caută firme pentru casele de acasă.",
      "Clienții caută și în română, și în maghiară. Un site în ambele limbi acoperă tot orașul, iar unul cu WhatsApp la vedere aduce și clienții din diaspora.",
    ],
    faqs: [
      { q: "Faceți site în română și maghiară?", a: "Da, la preț fix pe limbă." },
      { q: "Lucrați cu firme din Carei, Negrești-Oaș sau Tășnad?", a: "Da, cu firme din tot județul Satu Mare." },
      { q: "Faceți site pentru firme de construcții cu clienți din diaspora?", a: "Da: lucrări cu poze, servicii și WhatsApp la vedere." },
    ],
  },
  "baia-mare": {
    more: [
      "Baia Mare e poarta spre Maramureșul istoric, cu bisericile de lemn, Mocănița de pe Valea Vaserului și Săpânța. Turiștii își planifică drumul online, inclusiv cazarea și masa.",
      "Economia orașului trece de la minerit la comerț și servicii, iar concurența online e încă în formare. Firmele care își fac acum site serios prind locurile de sus.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune din Maramureș?", a: "Da: camere, preparate tradiționale, obiective, prețuri și rezervare directă." },
      { q: "Lucrați cu firme din Sighetu Marmației, Borșa sau Târgu Lăpuș?", a: "Da, cu firme din tot județul Maramureș." },
      { q: "Cât costă un site în Baia Mare?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  zalau: {
    more: [
      "Zalăul e reședința Sălajului, cu industrie, comerț și castrul roman de la Porolissum aproape. Piața de servicii deservește tot județul, până la Șimleu Silvaniei, Jibou și Cehu Silvaniei.",
      "Concurența online e mică: puține firme locale au site bun, deci oricine își face o prezență serioasă urcă repede la căutările din județ.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Șimleu Silvaniei sau Jibou?", a: "Da, cu firme din tot județul Sălaj." },
      { q: "Faceți site în română și maghiară?", a: "Da, la preț fix pe limbă." },
      { q: "Cât costă un site în Zalău?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  "sighetul-marmatiei": {
    more: [
      "Sighetu Marmației e în inima Maramureșului istoric, lângă Cimitirul Vesel de la Săpânța, Memorialul Sighet și satele cu biserici de lemn din patrimoniul UNESCO. Turiștii vin din toată lumea și aleg cazarea online.",
      "Pensiunile și restaurantele cu site propriu și rezervare directă iau turiștii înaintea celor care apar doar pe platforme, fără comision.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune lângă Săpânța?", a: "Da: camere, prețuri, galerie, rezervare directă și versiune în engleză." },
      { q: "Lucrați cu meșteri populari din Maramureș?", a: "Da: prezentarea meșteșugului, produse și magazin online cu livrare prin curier." },
      { q: "Lucrați cu firme din Vișeu de Sus sau Borșa?", a: "Da, cu firme din tot Maramureșul." },
    ],
  },
  constanta: {
    more: [
      "Constanța trăiește din port și din turismul de pe litoral, cu Mamaia, Năvodari, Eforie, Costinești și Vama Veche. Rezervările de vară se fac din primăvară, online, iar cazările cu site propriu scapă de comisioanele platformelor.",
      "În oraș, clienții caută pe zone precum Tomis Nord, Tomis III, Faleză Nord, Km 4-5, Inel sau Coiciu. Firmele de servicii care merg tot anul, nu doar vara, au nevoie de un site care să le aducă clienți și în extrasezon.",
    ],
    faqs: [
      { q: "Faceți site pentru o cazare în Mamaia sau Vama Veche?", a: "Da: camere, prețuri pe sezon, galerie, rezervare directă și versiune în engleză." },
      { q: "Lucrați cu firme din Mangalia, Medgidia sau Năvodari?", a: "Da, cu firme din tot județul Constanța." },
      { q: "Faceți site pentru firme din port și logistică?", a: "Da: servicii, certificări, cerere de ofertă și versiune în engleză." },
    ],
  },
  tulcea: {
    more: [
      "Tulcea e poarta Deltei Dunării: de aici pleacă vasele spre Sulina, Crișan și Sfântu Gheorghe. Turiștii rezervă cazarea, excursiile cu barca și pescuitul online, cu luni înainte.",
      "Pensiunile și ghizii din Deltă care au site cu poze reale, prețuri și rezervare directă iau clienții înaintea celor care se bazează doar pe telefon.",
    ],
    faqs: [
      { q: "Faceți site pentru o pensiune în Delta Dunării?", a: "Da: camere, excursii, pescuit, prețuri, galerie și rezervare directă." },
      { q: "Faceți site pentru ghizi și excursii cu barca?", a: "Da: trasee, prețuri, calendar și cerere de rezervare." },
      { q: "Lucrați cu firme din Măcin, Babadag sau Isaccea?", a: "Da, cu firme din tot județul Tulcea." },
    ],
  },
  mangalia: {
    more: [
      "Mangalia e cel mai sudic oraș de pe litoral, cu stațiunile Saturn, Venus, Jupiter, Neptun și Olimp aproape. Sezonul de vară se joacă pe rezervările făcute online din primăvară.",
      "Cazările și restaurantele cu site propriu au clienți care revin și nu plătesc comision pentru fiecare rezervare.",
    ],
    faqs: [
      { q: "Faceți site pentru o vilă în Saturn sau Neptun?", a: "Da: camere, prețuri pe sezon, galerie și rezervare directă." },
      { q: "Faceți site și în engleză?", a: "Da, la preț fix pe limbă." },
      { q: "Cât costă un site în Mangalia?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  medgidia: {
    more: [
      "Medgidia e la jumătatea drumului dintre Constanța și Cernavodă, cu agricultură, industrie și comerț. Piața de servicii deservește și comunele din jur.",
      "Concurența online e mică: un site corect și un profil Google îngrijit te pun primul la căutările din Medgidia.",
    ],
    faqs: [
      { q: "Lucrați cu firme din Cernavodă?", a: "Da, cu firme din tot județul Constanța." },
      { q: "Faceți site pentru firme agricole?", a: "Da: produse, servicii, cerere de ofertă și comenzi online, dacă e nevoie." },
      { q: "Cât costă un site în Medgidia?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  voluntari: {
    more: [
      "Voluntari e lipit de nordul Bucureștiului, cu Pipera, ansambluri rezidențiale noi și multe birouri. Locuitorii caută servicii aproape de casă, nu în centrul Capitalei.",
      "Firmele din Voluntari care apar doar la „București” se pierd. Paginile pe Voluntari și Pipera aduc exact vecinii.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe Pipera și Voluntari?", a: "Da, facem pagini pe zonele în care lucrezi." },
      { q: "Lucrați cu firme din Otopeni sau Ștefăneștii de Jos?", a: "Da, cu firme din tot Ilfovul." },
      { q: "Cât costă un site în Voluntari?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  "popesti-leordeni": {
    more: [
      "Popești-Leordeni a crescut repede, cu ansambluri noi lângă sudul Bucureștiului. Familiile tinere caută aproape de casă: grădinițe, cabinete, saloane, service-uri.",
      "Firmele locale care apar la căutările din Popești-Leordeni, Berceni și Glina iau clienții pe care alții îi pierd în tot Bucureștiul.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe Popești-Leordeni și Berceni?", a: "Da, facem pagini pe zonele din care vin clienții." },
      { q: "Faceți site pentru o grădiniță privată?", a: "Da: program, activități, galerie, taxe și formular de înscriere." },
      { q: "Cât costă un site în Popești-Leordeni?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  bragadiru: {
    more: [
      "Bragadiru e lângă vestul Bucureștiului, cu ansambluri noi și multe familii mutate din Capitală. Oamenii caută servicii aproape, fără să intre în trafic.",
      "Paginile pe Bragadiru, Cornetu și Măgurele aduc clienții din zonă care altfel ar ajunge la firme din București.",
    ],
    faqs: [
      { q: "Puteți optimiza site-ul pe Bragadiru și Măgurele?", a: "Da, facem pagini pe zonele din care vin clienții." },
      { q: "Lucrați cu firme din tot Ilfovul?", a: "Da, cu firme din București și din tot Ilfovul." },
      { q: "Cât costă un site în Bragadiru?", a: "Site-ul de prezentare pornește de la 1.500 lei." },
    ],
  },
  botosani: {
    more: [
      "Clienții din Botoșani caută pe zone: Centru, Cartierul Bucovina, Grivița, Parcul Tineretului sau Cătămărăști. Mulți vin și din Dorohoi, Flămânzi, Săveni sau Darabani, așa că paginile pe localitate aduc clienți din tot județul.",
    ],
    faqs: [
      { q: "Lucrați și cu firme din Darabani sau Ștefănești?", a: "Da, cu firme din tot județul Botoșani." },
    ],
  },
};

export function getCityExtra(slug: string): CityExtra | undefined {
  return CITY_EXTRA[slug];
}
