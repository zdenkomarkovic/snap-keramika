// Svi sadržaji sajta na jednom mestu: kontakt, navigacija, usluge, mediji.

/** Pravi bezbednu putanju do fajla u /public (folderi imaju razmake). */
export const media = (folder: string, file: string) =>
  `/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;

import imageManifest from "./media-manifest.json";
import videoManifest from "./video-manifest.json";

const natural = (a: string, b: string) =>
  a.localeCompare(b, "sr", { numeric: true });

/** Sve optimizovane (webp) slike iz jednog foldera u /public, prirodnim redosledom. */
export const folderImages = (folder: string) =>
  imageManifest
    // "Gemini_Generated_*" je slika "pre" (obične pločice) i prikazuje se samo u sekciji Pre/Posle
    .filter((i) => i.folder === folder && !i.file.startsWith("Gemini_Generated"))
    .map((i) => i.file)
    .sort(natural)
    .map((f) => media(folder, f));

const KUHINJE = "FOTOGRAFIJE ZA KUHINJE";
const KUPATILA = "FOTOGRAFIJE ZA KUPATILA";
const STOLOVI = "FOTOGRAFIJE ZA STOLOVE";
const BROJEVI = "FOTOGRAFIJE ZA KUCNE BROJEVE";
const MOZAIK = "PRIMER MOZAIKA SA BROJEVIMA";
const TABLE = "TABLE SA NATPISIMA";
const ONAMA = "O NAMA";

export const CONTACT = {
  name: "SNAP Studio Dekorativne Keramike",
  phones: [
    { label: "063 328 402", href: "tel:+38163328402" },
    { label: "065 328 4022", href: "tel:+381653284022" },
    { label: "011 7589 547", href: "tel:+38117589547" },
  ],
  whatsapp: "https://wa.me/38163328402",
  viber: "viber://chat?number=%2B38163328402",
  email: "gssnap@gmail.com",
  address: "Agaruška 7, 11090 Beograd – Rakovica",
  hours: [
    { days: "Ponedeljak – Petak", time: "08:00 – 16:00" },
    { days: "Subota – Nedelja", time: "Zatvoreno" },
  ],
  facebook: "https://www.facebook.com/profile.php?id=61588687089648",
  instagram: "https://www.instagram.com/dekorsnap/",
  // Lokacija sa Google Maps (GRAFIČKI STUDIO SNAP); adresa ostaje kao navedena iznad.
  mapCoords: "44.7356849,20.4621461",
  mapsUrl: "https://maps.app.goo.gl/AQqeMkbdEtuhs5Hq6",
};

export const NAV = [
  { href: "/", label: "Početna" },
  { href: "/#usluge", label: "Usluge", children: true },
  { href: "/galerija", label: "Galerija" },
  { href: "/o-nama", label: "O nama" },
  { href: "/#pitanja", label: "Pitanja" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export type Category =
  | "Kuhinje"
  | "Kupatila"
  | "Stolovi"
  | "Kućni brojevi"
  | "Mozaici"
  | "Table";

export interface Service {
  slug: string;
  title: string;
  short: string;
  long: string;
  points: string[];
  cover: string;
  images: string[];
  folder: string;
  category: Category;
  formValue: string;
  /** SEO naslov i opis stranice (ako se razlikuju od title/short). */
  /** Ako je zadato, hero stranice je plav i prikazuje ovu sliku. */
  heroImage?: string;
  /** CTA specifičan za uslugu (iznad sekcije sa ostalim uslugama). */
  cta?: { title: string; text: string; button: string };
  /** SEO naslov (H1) stranice; kartice koriste kraći title. */
  h1?: string;
  /** Sekcija "Zašto izabrati naše…": naslov i prednosti. */
  why?: { title: string; items: { t: string; d: string }[] };
  seoTitle?: string;
  seoDescription?: string;
  /** Proširen tekst stranice: naslovi sekcija i pasusi. */
  article?: { h: string; p: string[] }[];
  /** Pitanja i odgovori specifični za uslugu. */
  faq?: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "dekorativne-plocice-za-kuhinje",
    title: "Kuhinjske pločice",
    short:
      "Dekorativni mozaici od pločica sa Vašim motivom.",
    long: "Zid iznad radne površine postaje centralni motiv kuhinje. Vaša fotografija, ornament ili ilustracija prenosi se na keramičke pločice koje se peru, briše i podnose paru i toplotu bez gubitka boje.",
    points: [
      "Motiv po vašem izboru ili iz naše kolekcije",
      "Otporno na toplotu, masnoću i hemijska sredstva",
      "Prilagođeno dimenzijama vašeg zida i pločica",
    ],
    cover: media(KUHINJE, "1.webp"),
    images: folderImages(KUHINJE),
    folder: KUHINJE,
    category: "Kuhinje",
    formValue: "Dekorativne pločice za kuhinje",
    why: {
      title: "Zašto izabrati naše kuhinjske pločice",
      items: [
        { t: "Boje koje ne bledi", d: "Pigmenti su pečeni na preko 900°C i ulaze u strukturu pločice, pa dekoracija ostaje ista i može se prati hemijskim sredstvima." },
        { t: "Otporne na toplotu i paru", d: "Panel iza šporeta i radne površine podnosi toplotu, paru i masnoću bez gubitka boje." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Ispitane pločice", d: "Radimo na pločicama koje smo ispitali, pa nema rizika od loma pri pečenju ni pucanja posle montaže." },
        { t: "Od 1999. godine", d: "Preko dve decenije iskustva u fotokeramici i stabilan, pouzdan odnos prema klijentima." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Pločice za kuhinju sa slikom: dekorativni paneli i mozaici po meri",
    cta: {
      title: "Oslikane pločice za kuhinju: slika na pločici po vašoj želji",
      text: "Pošaljite dimenzije zida i sliku ili motiv koji želite na pločicama za kuhinju. Ponuda iz Beograda stiže u roku od 24 sata.",
      button: "Zatražite ponudu za kuhinju",
    },
    heroImage: media(KUHINJE, "3.webp"),
    seoTitle: "Pločice za kuhinju sa slikom, Beograd",
    seoDescription:
      "Kuhinjske pločice sa vašim motivom ili fotografijom: dekorativni paneli iza šporeta i radne površine. Fotokeramika, boje pečene na 900°C, Beograd.",
    article: [
      {
        h: "Dekorativne kuhinjske pločice sa vašim motivom",
        p: [
          "Zid između radne površine i gornjih elemenata najuočljiviji je deo svake kuhinje. Upravo tu dekorativne kuhinjske pločice daju prostoru karakter: umesto običnih belih pločica možete imati fotografiju, ornament, ilustraciju ili dekorativni mozaik sastavljen od pločica sa vašim motivom.",
          "Motiv prenosimo tehnologijom fotokeramike, na keramičke pločice. Na tržištu smo od 1999. godine i svaki panel pripremamo prema dimenzijama vaše kuhinje.",
        ],
      },
      {
        h: "Gde se postavljaju dekorativni paneli u kuhinji",
        p: [
          "Najčešće se postavljaju iza šporeta i radne površine, kao zaštita zida od vode i masnoće i istovremeno kao centralni motiv prostora. Dobro izgledaju i na kuhinjskom ostrvu, u niši, iznad sudopere ili na celom zidu iznad elemenata.",
          "Možete ukrasiti samo jedan deo zida, na primer panel iza ploče za kuhanje, ili ceo zid, u zavisnosti od toga koliko izražen želite da bude motiv.",
        ],
      },
      {
        h: "Zašto fotokeramika za kuhinju",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice. Zato boja ne bledi, otporna je na UV zračenje, a dekoracija se može prati hemijskim sredstvima za čišćenje. U kuhinji, gde se pločice stalno brišu i izložene su pari i toploti, to je presudna prednost u odnosu na slikane ili nalepljene dekoracije.",
          "Pločice koristimo u onim dimenzijama koje smo ispitali i imamo na stanju, što je siguran put do dekoracije koja izdržava pečenje i ne puca posle montaže.",
        ],
      },
      {
        h: "Vaš motiv ili motiv iz naše kolekcije",
        p: [
          "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn. Za sopstveni dizajn koristi se kolorni profil koji vam mi pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
          "Ako imate sopstvene pločice, prvo proverite sa nama da li su pogodne: moraju da izdrže pečenje, glazura mora biti kompatibilna sa pigmentom, a površina ravna i glatka.",
        ],
      },
      {
        h: "Kako se kuhinjske pločice montiraju",
        p: [
          "Pločice se lepe i fuguju standardnim lepkovima i fugama za pločice, kao i svaka druga keramika. Elastično lepljenje potrebno je samo na spoljašnjim mestima izloženim suncu, a ne u enterijeru kuhinje.",
        ],
      },
      {
        h: "Kako do ponude za kuhinjske pločice u Beogradu",
        p: [
          "Pošaljite nam dimenzije zida, fotografiju kuhinje i motiv koji vam se dopada. Odgovaramo u roku od 24 sata i savetujemo vas oko izbora motiva i pločica. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Da li kuhinjske pločice mogu da stoje iza šporeta?",
        a: "Da. Pigmenti su pečeni na preko 900°C, pa dekoracija podnosi toplotu, paru i čišćenje bez gubitka boje.",
      },
      {
        q: "Mogu li da dobijem pločice sa svojom fotografijom ili dizajnom?",
        a: "Da, uz kolorni profil koji vam pošaljemo, jer su boje specifične i zahtevaju poseban profil.",
      },
      {
        q: "Kako se održavaju dekorativne kuhinjske pločice?",
        a: "Kao svaka keramika. Dekoracija je u strukturi pločice, pa se može prati i hemijskim sredstvima za čišćenje.",
      },
      {
        q: "Kako se postavljaju?",
        a: "Standardnim lepkom i fugom za pločice, kao i svaka druga keramika. Elastično lepljenje potrebno je samo na spoljašnjim mestima izloženim suncu.",
      },
    ],
  },
  {
    slug: "keramicki-mozaici-za-kupatila",
    title: "Kupatilski mozaici",
    short:
      "Foto mozaici otporni na vlagu i visoku temperaturu, za zid iza lavaboa ili u tuš kabini.",
    long: "Fotografija mora, grada ili apstraktna kompozicija na zidu kupatila. Pigmenti se pretapaju sa glazurom na 900°C, pa vlaga, para i sredstva za čišćenje ne mogu da ih oštete.",
    points: [
      "Potpuno otporno na vlagu i paru",
      "Mozaik se uklapa u postojeće pločice",
      "Isporuka sa numerisanim pločicama za lako postavljanje",
    ],
    cover: media(KUPATILA, "1.webp"),
    images: folderImages(KUPATILA),
    folder: KUPATILA,
    category: "Kupatila",
    formValue: "Keramički mozaici za kupatila",
    why: {
      title: "Zašto izabrati naše kupatilske mozaike",
      items: [
        { t: "Otporni na vlagu i paru", d: "Pigmenti se stapaju sa glazurom, pa vlaga, para i sredstva za čišćenje ne oštećuju dekoraciju." },
        { t: "Uklapa se u vaše pločice", d: "Mozaik se postavlja uz postojeće pločice, pa nije potrebno menjati ceo prostor." },
        { t: "Numerisane pločice", d: "Pločice stižu numerisane, pa se motiv sastavlja bez greške u redosledu." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Od 1999. godine", d: "Preko dve decenije iskustva u fotokeramici i stabilan, pouzdan odnos prema klijentima." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Dekorativne pločice za kupatilo: mozaik sa slikom za tuš i zid",
    cta: {
      title: "Pločice sa slikom za kupatilo: mozaik za tuš i zid iza lavaboa",
      text: "Otporan na vlagu i paru. Pošaljite dimenzije zida i fotografiju kupatila, pa predlažemo motiv.",
      button: "Zatražite ponudu za kupatilo",
    },
    heroImage: media(KUPATILA, "2.webp"),
    seoTitle: "Dekorativne pločice za kupatilo",
    seoDescription:
      "Kupatilski mozaici sa vašim motivom: dekorativne pločice za zid iza lavaboa i tuš kabinu, otporne na vlagu i paru. Fotokeramika, Beograd.",
    article: [
      {
        h: "Dekorativne pločice za kupatilo sa vašim motivom",
        p: [
          "Kupatilo ne mora da bude samo funkcionalan prostor. Kupatilski mozaik sa fotografijom mora, grada, cveća ili apstraktnom kompozicijom pretvara jedan zid u centralni motiv prostorije, a pločice ostaju iste one koje se koriste u svakom kupatilu.",
          "Motiv prenosimo na keramičke pločice tehnologijom fotokeramike. Na tržištu smo od 1999. godine i svaki rad pripremamo prema dimenzijama vašeg zida.",
        ],
      },
      {
        h: "Gde se postavlja mozaik u kupatilu",
        p: [
          "Najčešće se postavlja na zid iza lavaboa, u tuš kabini, oko kade ili na jednom istaknutom zidu. Moguće je ukrasiti samo jedan deo zida ili ceo zid, u zavisnosti od toga koliko izražen želite da bude motiv.",
          "Mozaik se uklapa u pločice koje već imate u kupatilu, pa nije potrebno menjati ceo prostor da bi dobio novi izgled.",
        ],
      },
      {
        h: "Otpornost na vlagu i paru",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice. Zato vlaga, para i sredstva za čišćenje ne mogu da oštete dekoraciju, a boje ne bleđe. To je važna razlika u odnosu na ukrase koji se samo nalepe na zid.",
          "Dekoracija se može prati hemijskim sredstvima. Preporučujemo je za zidove. Za pod se ne preporučuje na mestima gde se gazi, jer obuća sa peskom vremenom izbrusi tanak sloj boje.",
        ],
      },
      {
        h: "Numerisane pločice za lako postavljanje",
        p: [
          "Veliki motiv se razlaže na više pločica koje isporučujemo numerisane, kako biste ih bez greške sastavili na zidu. Majstor ih jednostavno složi po oznakama, pa nema pogrešnog redosleda motiva.",
          "Pločice se lepe i fuguju standardnim lepkovima i fugama za pločice, kao i svaka druga keramika.",
        ],
      },
      {
        h: "Vaš motiv ili motiv iz naše kolekcije",
        p: [
          "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstvenu fotografiju ili dizajn. Za sopstveni dizajn koristi se kolorni profil koji vam pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
        ],
      },
      {
        h: "Kako do ponude za kupatilske mozaike u Beogradu",
        p: [
          "Pošaljite nam dimenzije zida, fotografiju kupatila i motiv koji vam se dopada. Odgovaramo u roku od 24 sata i savetujemo vas oko izbora motiva. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Da li je kupatilski mozaik otporan na vlagu i paru?",
        a: "Da. Pigmenti su pečeni na preko 900°C i deo su pločice, pa vlaga, para i sredstva za čišćenje ne oštećuju dekoraciju.",
      },
      {
        q: "Može li mozaik u tuš kabinu?",
        a: "Može. Dekoracija je otporna na vodu i paru, a pločice se postavljaju standardnim lepkom i fugom za pločice.",
      },
      {
        q: "Mogu li da dobijem mozaik sa svojom fotografijom?",
        a: "Da, uz kolorni profil koji vam pošaljemo, jer su boje specifične i zahtevaju poseban profil.",
      },
      {
        q: "Kako da znam kojim redom da postavim pločice?",
        a: "Pločice se isporučuju numerisane, pa se motiv sastavlja po oznakama, bez greške u redosledu.",
      },
    ],
  },
  {
    slug: "dekorativni-stolovi-sa-keramikom",
    title: "Dekorativni stolovi",
    short:
      "Stolovi sa keramičkom pločom za bašte, kafiće i trpezarije, svaki sa jedinstvenim dezenom.",
    long: "Keramička ploča štampana po meri postaje stono lice koje traje decenijama. Otporna je na UV zrake, vodu i grebanje, pa je odlična i za spoljašnje prostore.",
    points: [
      "Za baštu, terasu, ugostiteljstvo i dom",
      "UV stabilne boje bez bledenja",
      "Lako održavanje, bez posebne nege",
    ],
    cover: media(STOLOVI, "1.webp"),
    images: folderImages(STOLOVI),
    folder: STOLOVI,
    category: "Stolovi",
    formValue: "Dekorativni stolovi",
    why: {
      title: "Zašto izabrati naše dekorativne stolove",
      items: [
        { t: "Za baštu i terasu", d: "Boje su otporne na UV zračenje, a za spoljašnju upotrebu koristimo podne pločice koje ne upijaju vlagu i ne pucaju na mrazu." },
        { t: "Lako održavanje", d: "Dekoracija je u strukturi pločice, pa se ploča može prati i hemijskim sredstvima za čišćenje." },
        { t: "Iskustvo sa ugostiteljstvom", d: "Sarađivali smo sa hotelima i restoranima, a svaku ploču radimo po meri prostora." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Od 1999. godine", d: "Preko dve decenije iskustva u fotokeramici i stabilan, pouzdan odnos prema klijentima." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Stolovi sa keramičkom pločom: baštenski i ugostiteljski stolovi po meri",
    cta: {
      title: "Keramički sto sa slikom: baštenski i ugostiteljski stolovi po meri",
      text: "Za baštu, terasu, kafić ili dom. Recite nam dimenzije i namenu, a motiv biramo zajedno.",
      button: "Zatražite ponudu za sto",
    },
    heroImage: media(STOLOVI, "IMG_20260503_114910.webp"),
    seoTitle: "Stolovi sa keramičkom pločom",
    seoDescription:
      "Dekorativni stolovi sa keramičkom pločom i vašim motivom, za baštu, terasu, kafiće i dom. Boje otporne na UV zračenje, pečene na 900°C. Beograd.",
    article: [
      {
        h: "Dekorativni stolovi sa keramičkom pločom i vašim motivom",
        p: [
          "Sto sa dekorativnom keramičkom pločom je komad nameštaja koji se odmah primeti. Na keramičku ploču prenosimo fotografiju, ornament ili ilustraciju po vašem izboru, pa svaki sto može da bude potpuno jedinstven.",
          "Motiv prenosimo tehnologijom fotokeramike. Na tržištu smo od 1999. godine i svaku ploču pripremamo po vašim dimenzijama i željenom motivu.",
        ],
      },
      {
        h: "Baštenski stolovi i stolovi za terasu",
        p: [
          "Stolovi sa keramičkom pločom odlično su rešenje za baštu, terasu i dvorište. Boje su otporne na UV zračenje, pa direktno sunce ne predstavlja problem, a keramika ne upija vlagu kao drvo.",
          "Za upotrebu napolju koristimo podne, a ne zidne pločice, jer podne ne upijaju vlagu i ne mogu da se oštete na mrazu. To je jedini uslov za dugotrajan spoljašnji sto.",
        ],
      },
      {
        h: "Stolovi za kafiće, restorane i ugostiteljstvo",
        p: [
          "Sto sa vašim logom, motivom ili dezenom prepoznatljiv je detalj enterijera kafića, restorana i hotela. Sarađivali smo sa hotelima i restoranima, a svaku ploču radimo po meri prostora.",
          "Ploče se lako održavaju: dekoracija je u strukturi pločice, pa se može prati i hemijskim sredstvima za čišćenje.",
        ],
      },
      {
        h: "Zašto fotokeramika za stolove",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice. Zato boja ne bledi i ne ljušti se, za razliku od dekoracija koje se samo štampaju ili nalepe na površinu.",
          "Ploča je otporna na vodu, a boje na UV zračenje, pa je sto pogodan i za svakodnevnu upotrebu.",
        ],
      },
      {
        h: "Vaš motiv ili motiv iz naše kolekcije",
        p: [
          "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstvenu fotografiju ili dizajn. Za sopstveni dizajn koristi se kolorni profil koji vam pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
        ],
      },
      {
        h: "Kako do ponude za dekorativni sto u Beogradu",
        p: [
          "Pošaljite nam dimenzije stola, namenu (unutra ili napolju) i motiv koji vam se dopada. Odgovaramo u roku od 24 sata i savetujemo vas oko izbora ploče. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Može li sto sa keramičkom pločom da stoji napolju?",
        a: "Može. Za spoljašnje prostore koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu, a boje su otporne na UV zračenje.",
      },
      {
        q: "Da li boja bledi na suncu?",
        a: "Ne. Pigmenti su pečeni na preko 900°C i deo su pločice, pa je dekoracija otporna na UV zračenje.",
      },
      {
        q: "Mogu li da dobijem sto sa svojom fotografijom ili logom?",
        a: "Da, uz kolorni profil koji vam pošaljemo, jer su boje specifične i zahtevaju poseban profil.",
      },
      {
        q: "Kako se održava keramički sto?",
        a: "Lako. Dekoracija je u strukturi pločice, pa se može prati i hemijskim sredstvima za čišćenje.",
      },
    ],
  },
  {
    slug: "keramicki-kucni-brojevi",
    title: "Kućni brojevi",
    short:
      "Keramički brojevi otporni na sve vremenske uslove, u raznim stilovima i bojama.",
    long: "Kućni broj je prvo što gost vidi. Naše pločice sa brojem, ulicom ili imenom porodice rade se u stilu koji pristaje vašoj fasadi, od mediteranskog do modernog minimalizma.",
    points: [
      "Broj, ulica, ime porodice ili logo",
      "Otporno na kišu, mraz i sunce",
      "Dimenzije i okvir po želji",
    ],
    cover: media(BROJEVI, "2.webp"),
    images: folderImages(BROJEVI),
    folder: BROJEVI,
    category: "Kućni brojevi",
    formValue: "Keramički kućni brojevi",
    why: {
      title: "Zašto izabrati naše keramičke kućne brojeve",
      items: [
        { t: "Otporni na vremenske uslove", d: "Boje su otporne na UV zračenje, a podne pločice ne upijaju vlagu i ne pucaju na mrazu." },
        { t: "Broj, ulica ili ime porodice", d: "Na pločicu možete staviti broj, ulicu, ime porodice ili logo, uz ornament po želji." },
        { t: "Dimenzije i okvir po želji", d: "Veličinu i izgled biramo zajedno, prema fasadi ili ogradi na kojoj će stajati." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Od 1999. godine", d: "Preko dve decenije iskustva u fotokeramici i stabilan, pouzdan odnos prema klijentima." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Kućni broj od keramike: broj, ulica i ime porodice po meri",
    cta: {
      title: "Keramički kućni broj sa ulicom i imenom porodice",
      text: "Pošaljite broj, ulicu ili ime porodice i ornament koji vam se dopada. Ponuda stiže u roku od 24 sata.",
      button: "Zatražite ponudu za kućni broj",
    },
    heroImage: media(BROJEVI, "3-2.webp"),
    seoTitle: "Keramički kućni brojevi po meri",
    seoDescription:
      "Keramički kućni brojevi po meri: broj, ulica, ime porodice ili logo na pločici. Otporni na kišu, mraz i sunce, boje pečene na 900°C. Beograd.",
    article: [
      {
        h: "Keramički kućni brojevi po meri",
        p: [
          "Kućni broj je prvo što gost vidi kada dođe do vaše kuće. Keramički kućni broj nije samo oznaka, već dekorativni detalj fasade ili ograde koji se izrađuje u stilu koji vam odgovara, od mediteranskog do modernog minimalizma.",
          "Motiv prenosimo na keramičku pločicu tehnologijom fotokeramike. Na tržištu smo od 1999. godine i svaku pločicu radimo prema vašim željama.",
        ],
      },
      {
        h: "Šta može da stoji na pločici",
        p: [
          "Pored broja možete dodati naziv ulice, ime porodice, naziv kuće ili firmu, kao i logo, ornament ili ilustraciju. Dimenzije i okvir biramo zajedno, tako da pločica odgovara prostoru na kome će stajati.",
          "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn. Za sopstveni dizajn koristi se kolorni profil koji vam pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
        ],
      },
      {
        h: "Otporni na kišu, mraz i sunce",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice, pa boja ne bledi. Boje su otporne na UV zračenje, tako da direktno sunce ne predstavlja problem.",
          "Za kućne brojeve koji stoje napolju koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu. Zato je keramički kućni broj dugotrajno rešenje za fasadu, ogradu ili kapiju.",
        ],
      },
      {
        h: "Kako se kućni broj postavlja",
        p: [
          "Pločica se lepi standardnim lepkom za pločice. Na mestu izloženom suncu preporučuje se elastično lepljenje umesto krutih cementnih lepkova, zbog različitog toplotnog širenja materijala.",
        ],
      },
      {
        h: "Kako do ponude za keramički kućni broj u Beogradu",
        p: [
          "Pošaljite nam tekst koji želite na pločici, približne dimenzije, fotografiju fasade ili ograde i motiv koji vam se dopada. Odgovaramo u roku od 24 sata. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Da li keramički kućni broj može da stoji napolju?",
        a: "Može. Koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu, a boje su otporne na UV zračenje.",
      },
      {
        q: "Da li boja vremenom bledi?",
        a: "Ne. Pigmenti su pečeni na preko 900°C i deo su pločice, pa je dekoracija otporna na sunce i vremenske uslove.",
      },
      {
        q: "Šta sve može da piše na pločici?",
        a: "Broj, naziv ulice, ime porodice ili logo, uz ornament ili ilustraciju po želji.",
      },
      {
        q: "Kako se kućni broj lepi?",
        a: "Standardnim lepkom za pločice. Na suncu izloženim mestima koristi se elastično lepljenje.",
      },
    ],
  },
  {
    slug: "keramicki-mozaik-paneli",
    title: "Mozaik paneli",
    short:
      "Umetnički mozaici za enterijer i eksterijer, od foto reprodukcija do apstraktnih kompozicija.",
    long: "Veliki motiv razlaže se na pločice, a svaka je numerisana na poleđini kako biste ga bez greške sastavili na zidu. Idealno za fasade, hodnike, restorane i javne prostore.",
    points: [
      "Numerisane pločice za bezbedno slaganje",
      "Veliki formati, bez vidljivih spojeva u motivu",
      "Za javne objekte, hotele i privatne prostore",
    ],
    cover: media(MOZAIK, "Mozaik 3x3.webp"),
    images: folderImages(MOZAIK),
    folder: MOZAIK,
    category: "Mozaici",
    formValue: "Mozaik paneli",
    why: {
      title: "Zašto izabrati naše mozaik panele",
      items: [
        { t: "Numerisane pločice", d: "Svaka pločica je numerisana na poleđini, pa se panel sastavlja po oznakama, bez greške." },
        { t: "Veliki motiv po meri", d: "Fotografija ili kompozicija razlaže se na pločice prema dimenzijama vašeg zida ili fasade." },
        { t: "Za javne prostore i dom", d: "Sarađivali smo sa Dečjim kulturnim centrom Beograd, Narodnim muzejom Srbije, hotelima i restoranima." },
        { t: "Trajne boje", d: "Pigmenti su pečeni na preko 900°C, pa boja ne bledi i otporna je na UV zračenje." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Mozaik paneli od keramike: slika na pločicama za zid i fasadu",
    cta: {
      title: "Mozaik od pločica sa slikom za fasadu, hodnik i restoran",
      text: "Veliki motiv stiže na numerisanim pločicama. Pošaljite dimenzije prostora, a ponuda stiže u roku od 24 sata.",
      button: "Zatražite ponudu za mozaik",
    },
    heroImage: media(MOZAIK, "Mozaik 3x3.webp"),
    seoTitle: "Keramički mozaik paneli po meri",
    seoDescription:
      "Keramički mozaik paneli po meri: veliki motiv razložen na numerisane pločice za lako postavljanje. Za fasade, hodnike, restorane i dom. Beograd.",
    article: [
      {
        h: "Keramički mozaik paneli po meri",
        p: [
          "Mozaik panel je veliki motiv, fotografija ili kompozicija, razložen na više keramičkih pločica koje zajedno čine jednu celinu. Tako zid, fasada ili hodnik dobijaju umetničko delo po meri prostora, bez ograničenja dimenzija jedne pločice.",
          "Motiv prenosimo na keramičke pločice tehnologijom fotokeramike. Na tržištu smo od 1999. godine i svaki panel pripremamo prema vašem prostoru i motivu.",
        ],
      },
      {
        h: "Mozaik za fasadu, enterijer i javne prostore",
        p: [
          "Mozaik paneli idealni su za fasade, hodnike, ulaze, restorane, hotele i javne prostore, ali jednako dobro izgledaju i u domu, na primer kao zid u dnevnoj sobi ili iznad kamina.",
          "Sarađivali smo sa ustanovama kao što su Dečji kulturni centar Beograd i Narodni muzej Srbije, kao i sa hotelima i restoranima.",
        ],
      },
      {
        h: "Numerisane pločice za bezbedno slaganje",
        p: [
          "Svaka pločica je numerisana na poleđini, pa se panel sastavlja bez greške u redosledu. Majstoru je dovoljno da pločice složi po oznakama, a motiv se na zidu nastavlja baš onako kako je zamišljen.",
          "Kako izgleda označavanje i kako se panel slaže, pogledajte u prikazu na ovoj stranici.",
        ],
      },
      {
        h: "Otporni na vreme i čišćenje",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice. Zato boja ne bledi, otporna je na UV zračenje, a dekoracija se može prati hemijskim sredstvima.",
          "Za spoljašnju upotrebu, na primer za fasade, koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu. Na suncu izloženim mestima preporučuje se elastično lepljenje umesto krutih cementnih lepkova.",
        ],
      },
      {
        h: "Vaš motiv ili motiv iz naše kolekcije",
        p: [
          "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstvenu fotografiju ili dizajn. Za sopstveni dizajn koristi se kolorni profil koji vam pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
        ],
      },
      {
        h: "Kako do ponude za mozaik panel u Beogradu",
        p: [
          "Pošaljite nam dimenzije zida ili fasade, fotografiju prostora i motiv koji vam se dopada. Odgovaramo u roku od 24 sata i savetujemo vas oko izbora motiva i pločica. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Kako da znam kojim redom da postavim pločice mozaika?",
        a: "Svaka pločica je numerisana na poleđini, pa se panel sastavlja po oznakama, bez greške u redosledu.",
      },
      {
        q: "Može li mozaik panel na fasadu?",
        a: "Može. Za spoljašnje prostore koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu, a boje su otporne na UV zračenje.",
      },
      {
        q: "Mogu li da dobijem mozaik sa svojom fotografijom?",
        a: "Da, uz kolorni profil koji vam pošaljemo, jer su boje specifične i zahtevaju poseban profil.",
      },
      {
        q: "Kako se mozaik lepi?",
        a: "Standardnim lepkom i fugom za pločice. Na suncu izloženim mestima koristi se elastično lepljenje.",
      },
    ],
  },
  {
    slug: "table-sa-natpisima",
    title: "Table sa natpisima",
    short:
      "Keramičke table i natpisi za fasade, kuće, lokale i spomen-obeležja.",
    long: "Naziv ulice, istorijski podatak ili ime lokala, urađeno u keramici koja ostaje čitka i svetla decenijama, na fasadi izloženoj suncu, kiši i zimi.",
    points: [
      "Fasadne table i nazivi ulica",
      "Spomen-obeležja i oznake objekata",
      "Trajne boje otporne na UV i mraz",
    ],
    cover: media(TABLE, "Kosancicev venac na fasadi.webp"),
    images: folderImages(TABLE),
    folder: TABLE,
    category: "Table",
    formValue: "Ostalo",
    why: {
      title: "Zašto izabrati naše keramičke table",
      items: [
        { t: "Čitko i svetlo godinama", d: "Boje ne bledi i otporne su na UV zračenje, pa natpis ostaje čitak na suncu, kiši i zimi." },
        { t: "Za fasade i spomen-obeležja", d: "Izrađujemo fasadne table, nazive ulica, oznake objekata i spomen-obeležja." },
        { t: "Tekst, grb ili logo", d: "Natpis možete kombinovati sa ornamentom, ilustracijom, grbom ili logom." },
        { t: "Iskustvo sa ustanovama", d: "Sarađivali smo sa Narodnim muzejom Srbije i Dečjim kulturnim centrom Beograd." },
        { t: "Vaš motiv", d: "Možete izabrati motiv iz naših idejnih rešenja ili doneti sopstveni dizajn, uz kolorni profil koji vam pošaljemo." },
        { t: "Trajna garancija", d: "Na naše proizvode dajemo trajnu garanciju, a dogovorene rokove poštujemo." },
      ],
    },
    h1: "Table sa natpisima od keramike: fasadne table i nazivi ulica",
    cta: {
      title: "Tabla sa natpisom od keramike za fasadu, ulicu i lokal",
      text: "Naziv ulice, ime lokala ili spomen-obeležje. Pošaljite tekst i dimenzije, a ponuda stiže u roku od 24 sata.",
      button: "Zatražite ponudu za tablu",
    },
    heroImage: media(TABLE, "Kosancicev venac na fasadi.webp"),
    seoTitle: "Keramičke table sa natpisima",
    seoDescription:
      "Keramičke table sa natpisima po meri: nazivi ulica, fasadne table, spomen-obeležja i oznake objekata. Boje otporne na UV zračenje i mraz. Beograd.",
    article: [
      {
        h: "Keramičke table sa natpisima po meri",
        p: [
          "Keramička tabla je trajan način da se označi kuća, lokal, ulica ili spomen-obeležje. Natpis, ornament ili slika se prenose na keramičke pločice tehnologijom fotokeramike, pa tabla ostaje čitka i svetla i na fasadi izloženoj suncu, kiši i zimi.",
          "Na tržištu smo od 1999. godine i svaku tablu pripremamo prema vašem tekstu, dimenzijama i stilu objekta.",
        ],
      },
      {
        h: "Fasadne table, nazivi ulica i spomen-obeležja",
        p: [
          "Izrađujemo fasadne table, nazive ulica, istorijske podatke, oznake objekata, nazive lokala i spomen-obeležja. Tekst možete kombinovati sa ornamentom, ilustracijom, grbom ili logom.",
          "Za ustanove i prostore sa istorijskim značajem tabla može da prati izgled objekta, sa pismom i bojama koje mu odgovaraju.",
        ],
      },
      {
        h: "Otporne na sunce, kišu i mraz",
        p: [
          "Pigmenti se pečenjem na preko 900°C stapaju sa glazurom i ulaze u strukturu pločice. Zato boja ne bledi, otporna je na UV zračenje, a tabla se može prati hemijskim sredstvima.",
          "Za table koje stoje napolju koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu.",
        ],
      },
      {
        h: "Kako se tabla postavlja",
        p: [
          "Pločice se lepe standardnim lepkom za pločice. Na fasadi izloženoj suncu preporučuje se elastično lepljenje umesto krutih cementnih lepkova, zbog različitog toplotnog širenja materijala.",
        ],
      },
      {
        h: "Vaš tekst i motiv",
        p: [
          "Pošaljite nam tekst, ornament, grb ili logo koji želite na tabli. Za sopstveni dizajn koristi se kolorni profil koji vam pošaljemo, jer se radi o posebnim bojama za koje se pravi poseban profil.",
        ],
      },
      {
        h: "Kako do ponude za keramičku tablu u Beogradu",
        p: [
          "Pošaljite nam tekst, približne dimenzije i fotografiju mesta na kome će tabla stajati. Odgovaramo u roku od 24 sata i savetujemo vas oko izbora. Konsultacije su besplatne.",
        ],
      },
    ],
    faq: [
      {
        q: "Da li keramička tabla može da stoji na fasadi?",
        a: "Može. Koristimo podne pločice, koje ne upijaju vlagu i ne pucaju na mrazu, a boje su otporne na UV zračenje.",
      },
      {
        q: "Da li natpis vremenom bledi?",
        a: "Ne. Pigmenti su pečeni na preko 900°C i deo su pločice, pa je dekoracija otporna na sunce i vremenske uslove.",
      },
      {
        q: "Šta sve može da piše na tabli?",
        a: "Naziv ulice, istorijski podatak, ime lokala ili objekta, uz ornament, grb ili logo po želji.",
      },
      {
        q: "Kako se tabla lepi?",
        a: "Standardnim lepkom za pločice. Na suncu izloženim mestima koristi se elastično lepljenje.",
      },
    ],
  },
];

export const getService = (slug: string) =>
  SERVICES.find((s) => s.slug === slug);

export interface GalleryItem {
  src: string;
  category: Category;
  caption: string;
}

const capt: Record<Category, string> = {
  Kuhinje: "Dekorativni panel za kuhinju",
  Kupatila: "Foto mozaik za kupatilo",
  Stolovi: "Keramički sto",
  "Kućni brojevi": "Keramički kućni broj",
  Mozaici: "Mozaik panel",
  Table: "Keramička tabla za fasadu",
};

export const GALLERY: GalleryItem[] = SERVICES.flatMap((s) =>
  s.images.map((src) => ({
    src,
    category: s.category,
    caption: capt[s.category],
  })),
).map((g) =>
  g.src.includes("Poledjina")
    ? { ...g, caption: "Numerisana poleđina pločica za lako slaganje" }
    : g,
);

export const GALLERY_CATEGORIES: Category[] = [
  "Kuhinje",
  "Kupatila",
  "Stolovi",
  "Kućni brojevi",
  "Mozaici",
  "Table",
];

const VIDEO_GROUPS: Record<string, { group: "radovi" | "radionica" }> = {
  "promo-10s.mp4": { group: "radovi" },
  "sto-video.mp4": { group: "radovi" },
  "stolovi-promo.mp4": { group: "radovi" },
  "fasada-promo.mp4": { group: "radovi" },
  "fasada-dugi-video.mp4": { group: "radovi" },
  "kosancicev-venac-2.mp4": { group: "radovi" },
  "tabla-video.mp4": { group: "radovi" },
  "radionica-uvod.mp4": { group: "radionica" },
  "radionica-1.mp4": { group: "radionica" },
  "radionica-2.mp4": { group: "radionica" },
  "radionica-3.mp4": { group: "radionica" },
};

export interface VideoItem {
  src: string;
  poster: string;
  width: number;
  height: number;
  group: "radovi" | "radionica";
  folder: string;
}

export const ALL_VIDEOS: VideoItem[] = videoManifest.map((v) => ({
  src: media(v.folder, v.file),
  poster: media(v.folder, v.poster),
  width: v.width,
  height: v.height,
  folder: v.folder,
  group: VIDEO_GROUPS[v.file]?.group ?? "radovi",
}));

const byFile = (name: string) => ALL_VIDEOS.find((v) => v.src.endsWith(encodeURIComponent(name)))!;

/** Glavni promo video (za početnu). */
export const VIDEOS = [byFile("promo-10s.mp4")];
export const WORKSHOP_VIDEOS = ALL_VIDEOS.filter((v) => v.group === "radionica");
export const WORK_VIDEOS = ALL_VIDEOS.filter((v) => v.group === "radovi").sort(
  (a, b) => Number(b.src.includes("promo-10s")) - Number(a.src.includes("promo-10s")),
);

/** Videi koji pripadaju folderu usluge (npr. table sa natpisima). */
export const videosForFolder = (folder: string) =>
  ALL_VIDEOS.filter((v) => v.folder === folder);

export const ABOUT_IMAGES = folderImages(ONAMA);

export const PROCESS = [
  {
    n: "01",
    title: "Dizajn",
    text: "Biramo motiv zajedno sa vama i usklađujemo boje posebnim profilom za keramičke pigmente.",
  },
  {
    n: "02",
    title: "Štampa",
    text: "Praškasti keramički pigmenti štampaju se na specijalne transfer nalepnice.",
  },
  {
    n: "03",
    title: "Pečenje na 900°C",
    text: "Nalepnice se peku, a glazura i pigment postaju jedna nerazdvojiva celina.",
  },
  {
    n: "04",
    title: "Kontrola kvaliteta",
    text: "Svaki proizvod prolazi vizuelnu i tehničku proveru pre isporuke.",
  },
];

export const FAQ = [
  {
    q: "1. Da li su boje trajne?",
    a: "Da, trajnost boja je neograničena. Pigmenti koje koristimo su u praškastom stanju mogu da izdrže temperature od preko 900 stepeni po Celzijusu. Na tako visokoj temperaturi dolazi do topljenja glazure pločice i pigmenta, pri čemu dolazi do stapanja glazure i pigmenta I pigment ulazi u strukturu pločice. Zbog toga je trajnost neograničena i dekoracije se mogu se prati hemijskim sredstvima.",
  },
  {
    q: "2. Da li dekoracije mogu da stoje napolju?",
    a: "Da, dekoracije na keramičkim pločicama koje mi izrađujemo mogu stajati napolju. Uslov za to nisu boje i tehnološki process, već keramičke pločice koje se koriste. Tu se radi o problemu higroskopije. Najkraće rečeno, dekoracije koje su namenjene da stoje na otvorenom ne smeju biti izrađene od zidnih već od podnih pločica, jer podne pločice ne apsorbuju vlagu i ne mogu se oštetiti prilikom mrazeva. Inače, same boje su otporne na UV zračenje tako da direktna izloženost sunčevoj svetlosti ne predstavlja problem.",
  },
  {
    q: "3. Da li može da se štampa motiv, dizajn koji klijent obezbedi?",
    a: "Da, može. Bitno je da se koristi kolorni profil koji mi pošaljemo jer se radi o specifičnim nestandardnim bojama za koje se mora praviti poseban kolorni profil.",
  },
  {
    q: "4. Da li može da se radi štampa dekoracije na plocicama koje obezbeđuje klijent?",
    a: "Pre nego što se dobije potvrdan odgovor na ovo pitanje, potrebno je ispuniti ova dva osnovna  uslova:\n\na. Da li ta pločica može da izdrži pečenje na potrebnoj temperature? Naše iskustvo je pokazalo da pri korišćenju neispitanih materijala  često pri pokušaju pečenja, na nekoj tački zagrevanja odnosno hlađenja dolazi do loma materijala.  Mi nemamo informaciju o tome koja sirovina je korišćena za izradu odnosno koji režim zagrevanja i hlađenja je propisan. Generalno svaki keramički material pri zagrevanju prolazi najmanje kroz dve transformacije kristalne rešetke koje se odvijaju  pri zagrevanju i pri hlađenju na oko 570 stepeni po Celzijusu, pri čemu dolazi do nagle promene zapremine pločice. Pored te osnovne, u zavisnosti od materijala i tehnologije koji su korišćeni mogu postojati jedna ili više  kritičnih tačaka na krivi pečenja. Nije nam namera da ulazimo u tehnološke detalje koji u krajnjem slučaju i nisu interesantni za krajnjeg korisnika ali, zaključak je da, ako koristimo materijal koji nam je nepoznat ulazimo u neizvesnost da li će se u toku procesa pečenja desiti lom. Takođe, čak i u slučaju da se ništa vidljivo ne ošteti posle pečenja, moguće je da zbog neadekvatnog režima pečenja dođe do generisanja napona u materijalu koji može nakon nekoliko meseci da dovede do pucanja montirane pločice.\n\nb. Da li je glazura pločice kompatibilna sa pigmentom koji koristimo? U prvom pitanju je ukratko objašnjen princip sjedinjavanja pigmenta i glazure. Ako boja i glazura nisu kompatibilne proces će se završiti delimično i nepotpuno.\n\nc. Potrebno je da površina pločice bude ravna i glatka. Tehnologija koju koristimo podrazumeva štampu nalepnica koje se lepe na pločicu. Ukoliko je pločica reljefna nije moguće zalepiti nalepnicu potpuno i u tom slučaju, na tim mestima u toku pečenja pojavljuju se bele regije.\n\nUzimajući u obzir ova tri problema, preporučujemo korišćenje pločica koje smo ispitali i koje imamo na stanju u navedenim dimenzijama.",
  },
  {
    q: "5. Da li dekoracija moze stajati na podu?",
    a: "Ovde se postavlja pitanje habajućeg sloja. U prvoj tački je kratko opisan process sinteze pigmenta i glazure. Sloj boje koji prodire u strukturu glazure je mikronski tanak, kao što je navedeno, otporan je na UV zračenje i hemijske uticaje ali ga je moguće oštetiti abrazivnim uticajem. Ukoliko je mesto gde se nalazi dekoracija frekventno i ako se ulazi s polja, u obući koja na sebi ima pesak, malo po malo mehaničkim dejstvom peska sa obuće sloj glazure koji nosi boju će se istrošiti i doći će do skidanja dekoracije. Dakle mi to ne preporučijemo osim eventualno za mesta gde se neće gaziti obućom.",
  },
  {
    q: "6. Kako se pločice na kojima je uradjena dekoracija montiraju (lepe) na predviđeno mesto?",
    a: "Pločice se mogu lepiti i fugovati standardnim lepkovima za pločice. Ukoliko se dekoracija lepi napolju na mestu koje je izloženo suncu, treba poštovati univerzalno pravilo za montažu koje važi i za montažu ostalog pločastog građevinskom materijala, da se zbog različitog temperaturskog koeficijenta širenja izdegava montaža lepkovima na bazi cementa koji obezbeđuju krutu vezu. U takvim slučajevima treba se opredeliti za sredstva i metode koji obezbeđiju elastičnu vezu.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Jelena M.",
    place: "Beograd",
    project: "Panel za kuhinju",
    text: "Kuhinja je dobila potpuno novi karakter. Boje su žive i posle godinu dana izgledaju isto kao prvog dana.",
  },
  {
    name: "Dragan P.",
    place: "Beograd",
    project: "Instalacija u muzeju",
    text: "Profesionalna saradnja od ideje do postavljanja. Poštovali su rokove i kvalitet je vrhunski.",
  },
  {
    name: "Milica S.",
    place: "Zemun",
    project: "Sto za baštu",
    text: "Sto stoji napolju kroz sva godišnja doba i ništa mu se nije desilo. Svi komšije pitaju gde smo ga napravili.",
  },
];

/** Putanje usluga čiji je hero plav (zbog bele navigacije u zaglavlju). */
export const DARK_HERO_PATHS = [
  "/galerija",
  "/kontakt",
  ...SERVICES.filter((s) => s.heroImage).map((s) => `/usluge/${s.slug}`),
];
