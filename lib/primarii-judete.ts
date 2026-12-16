// Județele (41 + București) pentru paginile „Creare site primărie <județ>”.
// Fiecare are o frază proprie, ca paginile să nu fie copii una după alta.

import { LOCATIONS } from "@/lib/locations";

export interface JudetPrimarii {
  slug: string;
  name: string; // „Botoșani”
  seat: string; // reședința de județ
  region: string;
  note: string; // frază proprie județului
}

export const JUDETE_PRIMARII: JudetPrimarii[] = [
  { slug: "alba", name: "Alba", seat: "Alba Iulia", region: "Transilvania", note: "Primăriile din Alba, de la comunele din Munții Apuseni până la orașele de pe Valea Mureșului, au nevoie de un site pe care locuitorii îl pot folosi ușor și de pe telefon." },
  { slug: "arad", name: "Arad", seat: "Arad", region: "Crișana", note: "În județul Arad, multe comune de câmpie și de pe Valea Mureșului au încă site-uri vechi, greu de actualizat, în care documentele se pierd." },
  { slug: "arges", name: "Argeș", seat: "Pitești", region: "Muntenia", note: "Primăriile din Argeș, de la Pitești și Curtea de Argeș până la comunele de munte, publică zilnic hotărâri, anunțuri și formulare care trebuie să fie ușor de găsit." },
  { slug: "bacau", name: "Bacău", seat: "Bacău", region: "Moldova", note: "Județul Bacău are orașe mari, precum Bacău, Onești și Moinești, și multe comune pe Valea Siretului și a Trotușului, fiecare cu propriile obligații de transparență." },
  { slug: "bihor", name: "Bihor", seat: "Oradea", region: "Crișana", note: "Bihorul are unul dintre cele mai mari numere de comune din țară, iar multe dintre ele au nevoie de un site modern, nu de o pagină veche, nemodificată de ani de zile." },
  { slug: "bistrita-nasaud", name: "Bistrița-Năsăud", seat: "Bistrița", region: "Transilvania", note: "Pentru primăriile din Bistrița-Năsăud, cu multe comune de munte și locuitori plecați la muncă în străinătate, un site bun înseamnă acte și informații la îndemână, de oriunde." },
  { slug: "botosani", name: "Botoșani", seat: "Botoșani", region: "Moldova", note: "Primăriile din județul Botoșani, de la Dorohoi și Darabani până la comunele mici din nordul Moldovei, au nevoie de un site clar, cu documente și formulare ușor de găsit." },
  { slug: "braila", name: "Brăila", seat: "Brăila", region: "Muntenia", note: "Comunele din câmpia Brăilei și orașul Brăila au nevoie de site-uri în care anunțurile, taxele și hotărârile de consiliu se găsesc în câteva secunde." },
  { slug: "brasov", name: "Brașov", seat: "Brașov", region: "Transilvania", note: "Primăriile din Brașov, de la stațiunile turistice până la comunele din Țara Bârsei și Țara Făgărașului, au nevoie de un site care servește atât locuitorii, cât și vizitatorii." },
  { slug: "bucuresti", name: "București", seat: "București", region: "Muntenia", note: "Pentru primăriile de sector și instituțiile din București, volumul mare de documente și cereri face ca un site bine organizat, cu căutare și asistent AI, să conteze cu adevărat." },
  { slug: "buzau", name: "Buzău", seat: "Buzău", region: "Muntenia", note: "Județul Buzău se întinde de la câmpie până în Munții Buzăului, iar comunele lui au nevoie de site-uri pe care locuitorii le pot folosi fără drumuri la ghișeu." },
  { slug: "calarasi", name: "Călărași", seat: "Călărași", region: "Muntenia", note: "Primăriile din Călărași, multe în comune de pe malul Dunării, pot reduce drumurile la ghișeu cu formulare online și răspunsuri automate la întrebările frecvente." },
  { slug: "caras-severin", name: "Caraș-Severin", seat: "Reșița", region: "Banat", note: "În Caraș-Severin, unde comunele de munte sunt departe de oraș, un site cu acte descărcabile și asistent care răspunde oricând economisește timp pentru toată lumea." },
  { slug: "cluj", name: "Cluj", seat: "Cluj-Napoca", region: "Transilvania", note: "Primăriile din județul Cluj, de la comunele aflate în creștere din jurul Cluj-Napocii până la cele din zona Huedin și Dej, au tot mai mulți locuitori care cer servicii online." },
  { slug: "constanta", name: "Constanța", seat: "Constanța", region: "Dobrogea", note: "Pentru primăriile din Constanța, de la orașele de pe litoral la comunele dobrogene, un site bun ajută și locuitorii, și turiștii, și investitorii." },
  { slug: "covasna", name: "Covasna", seat: "Sfântu Gheorghe", region: "Transilvania", note: "Primăriile din Covasna au nevoie de un site clar, cu documente bine organizate și, unde e cazul, cu informații în mai multe limbi pentru locuitori." },
  { slug: "dambovita", name: "Dâmbovița", seat: "Târgoviște", region: "Muntenia", note: "Dâmbovița are multe comune mari, aproape de București, unde numărul de cereri și documente crește de la an la an." },
  { slug: "dolj", name: "Dolj", seat: "Craiova", region: "Oltenia", note: "Primăriile din Dolj, de la Craiova până la comunele din sudul Olteniei, au nevoie de site-uri în care hotărârile, bugetul și taxele locale se găsesc ușor." },
  { slug: "galati", name: "Galați", seat: "Galați", region: "Moldova", note: "Pentru primăriile din Galați, de la Tecuci până la comunele de lângă Prut și Siret, un site modern înseamnă mai puține drumuri la ghișeu pentru locuitori." },
  { slug: "giurgiu", name: "Giurgiu", seat: "Giurgiu", region: "Muntenia", note: "Comunele din Giurgiu, multe aflate aproape de București, primesc tot mai mulți locuitori noi, care caută online acte, taxe și anunțuri." },
  { slug: "gorj", name: "Gorj", seat: "Târgu Jiu", region: "Oltenia", note: "Primăriile din Gorj, de la Târgu Jiu și Motru până la comunele de sub munte, pot pune online formularele și răspunsurile pe care locuitorii le cer cel mai des." },
  { slug: "harghita", name: "Harghita", seat: "Miercurea Ciuc", region: "Transilvania", note: "Pentru primăriile din Harghita, un site cu documente bine organizate și, unde e cazul, cu conținut în mai multe limbi, face informația accesibilă tuturor locuitorilor." },
  { slug: "hunedoara", name: "Hunedoara", seat: "Deva", region: "Transilvania", note: "Hunedoara are multe orașe, de la Deva și Hunedoara până la cele de pe Valea Jiului, fiecare cu un volum mare de documente publice de pus online." },
  { slug: "ialomita", name: "Ialomița", seat: "Slobozia", region: "Muntenia", note: "Primăriile din câmpia Ialomiței pot scuti locuitorii de drumuri cu formulare online, plata taxelor și un asistent care răspunde la întrebări oricând." },
  { slug: "iasi", name: "Iași", seat: "Iași", region: "Moldova", note: "Județul Iași are comune mari, în plină creștere în jurul orașului, iar locuitorii lor se așteaptă la servicii online la fel de bune ca la oraș." },
  { slug: "ilfov", name: "Ilfov", seat: "Buftea", region: "Muntenia", note: "Ilfovul are unele dintre comunele cu cea mai rapidă creștere din țară. Primăriile de aici primesc zilnic cereri de la locuitori noi, care caută totul online." },
  { slug: "maramures", name: "Maramureș", seat: "Baia Mare", region: "Maramureș", note: "Pentru primăriile din Maramureș, cu mulți locuitori plecați la muncă în străinătate, un site bun înseamnă acte și informații disponibile de oriunde." },
  { slug: "mehedinti", name: "Mehedinți", seat: "Drobeta-Turnu Severin", region: "Oltenia", note: "Primăriile din Mehedinți, de la Drobeta-Turnu Severin până la comunele de pe Dunăre, au nevoie de un site simplu, cu tot ce cer locuitorii cel mai des." },
  { slug: "mures", name: "Mureș", seat: "Târgu Mureș", region: "Transilvania", note: "Mureșul are orașe precum Târgu Mureș, Reghin și Sighișoara și multe comune, iar fiecare primărie trebuie să publice la timp hotărâri, anunțuri și documente." },
  { slug: "neamt", name: "Neamț", seat: "Piatra Neamț", region: "Moldova", note: "Primăriile din Neamț, de la Piatra Neamț și Roman până la comunele de munte și cele turistice, au nevoie de un site ușor de actualizat chiar de angajați." },
  { slug: "olt", name: "Olt", seat: "Slatina", region: "Oltenia", note: "Comunele din Olt pot pune online formularele, taxele și anunțurile, ca locuitorii să nu mai bată drumul la primărie pentru fiecare act." },
  { slug: "prahova", name: "Prahova", seat: "Ploiești", region: "Muntenia", note: "Prahova are orașe industriale, stațiuni pe Valea Prahovei și multe comune, fiecare cu un volum mare de documente și cereri de la cetățeni." },
  { slug: "salaj", name: "Sălaj", seat: "Zalău", region: "Transilvania", note: "Pentru primăriile din Sălaj, multe în comune mici, un site complet, cu asistent AI și formulare, ține loc de un funcționar în plus la ghișeu." },
  { slug: "satu-mare", name: "Satu Mare", seat: "Satu Mare", region: "Crișana", note: "Primăriile din Satu Mare, de la Carei până la comunele din Țara Oașului, au mulți locuitori plecați în străinătate, care au nevoie de acte și informații online." },
  { slug: "sibiu", name: "Sibiu", seat: "Sibiu", region: "Transilvania", note: "Primăriile din Sibiu, de la comunele din Mărginimea Sibiului până la Mediaș, servesc deopotrivă locuitori, turiști și investitori." },
  { slug: "suceava", name: "Suceava", seat: "Suceava", region: "Bucovina", note: "Bucovina are multe comune mari și orașe precum Rădăuți, Fălticeni și Câmpulung Moldovenesc. Primăriile de aici au nevoie de un site cu documente ușor de găsit." },
  { slug: "teleorman", name: "Teleorman", seat: "Alexandria", region: "Muntenia", note: "Primăriile din Teleorman pot ajuta locuitorii, mulți dintre ei vârstnici, cu un site simplu, ușor de citit și accesibil, așa cum cere legea." },
  { slug: "timis", name: "Timiș", seat: "Timișoara", region: "Banat", note: "Timișul are comune în plină creștere în jurul Timișoarei, unde primăriile primesc tot mai multe cereri pentru autorizații, taxe și informații publice." },
  { slug: "tulcea", name: "Tulcea", seat: "Tulcea", region: "Dobrogea", note: "Pentru primăriile din Tulcea, inclusiv cele din Delta Dunării, unde drumul la ghișeu poate dura ore întregi, actele online fac o diferență reală." },
  { slug: "valcea", name: "Vâlcea", seat: "Râmnicu Vâlcea", region: "Oltenia", note: "Primăriile din Vâlcea, de la stațiunile de pe Valea Oltului până la comunele de munte, au nevoie de un site care servește și locuitorii, și turiștii." },
  { slug: "vaslui", name: "Vaslui", seat: "Vaslui", region: "Moldova", note: "Comunele din Vaslui, Bârlad și Huși pot pune online formularele și informațiile cerute zilnic, cu un site simplu, ușor de folosit de pe telefon." },
  { slug: "vrancea", name: "Vrancea", seat: "Focșani", region: "Moldova", note: "Primăriile din Vrancea, de la Focșani și Adjud până la comunele din podgorii și din munți, au nevoie de un site clar și mereu actualizat." },
];

export function getJudet(slug: string): JudetPrimarii | undefined {
  return JUDETE_PRIMARII.find((j) => j.slug === slug);
}

/** Pagina orașului de reședință din /creare-site-web, dacă există. */
export function seatCityPage(j: JudetPrimarii): string | undefined {
  const loc = LOCATIONS.find((l) => l.county === j.name && l.isCountySeat);
  return loc ? `/creare-site-web/${loc.slug}` : undefined;
}

/** Celelalte orașe din județ care au pagină la noi (pentru textul local). */
export function otherCities(j: JudetPrimarii): string[] {
  return LOCATIONS.filter((l) => l.county === j.name && !l.isCountySeat).map((l) => l.name);
}
