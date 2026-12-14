/**
 * ============================================================
 *  WSZYSTKIE TREŚCI I MATERIAŁY STRONY W JEDNYM MIEJSCU
 * ============================================================
 *  Zdjęcia: wrzuć plik do /public/images/... i wpisz ścieżkę,
 *  np. "/images/trener/hero.jpg". Pusta ścieżka ("") = elegancki
 *  placeholder z opisem, co ma się tam znaleźć.
 *  Next.js sam zamieni zdjęcia na AVIF/WebP w odpowiednich rozmiarach.
 * ============================================================
 */

export type Img = { src: string; alt: string };

export const site = {
  name: "Kacper Chołodowski",
  shortName: "KC",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://kacpercholodowski.pl").replace(/\/$/, ""),
  title: "Trener personalny Zamość – Kacper Chołodowski | Online",
  description:
    "Kacper Chołodowski – trener personalny w Zamościu. FitLife, Revia Park. Trening 60 min za 150 zł, w pakiecie lub przy stałej współpracy 120 zł. Prowadzenie online.",
  ogImage: "/og.jpg",

  city: "Zamość",
  region: "lubelskie",
  gym: "FitLife",
  gymPlace: "Revia Park",
  /** Adres siłowni (Revia Park) – do danych dla Google */
  streetAddress: "Lubelska 40",
  postalCode: "22-400",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=FitLife+Revia+Park+Zamo%C5%9B%C4%87",
  /** Wizytówka Google – ocena i link do opinii */
  google: {
    rating: "5,0",
    count: 25,
    url: "https://www.google.com/maps/search/?api=1&query=Kacper+Cho%C5%82odowski+-+Trener+Personalny",
  },

  /** Kontakt bezpośredni. Pusty e-mail/telefon = nie wyświetla się. */
  email: "trenercholodowski@gmail.com",
  phone: "535 596 806",

  /** Rezerwacja treningów dla stałych podopiecznych (przekierowanie na kalendarz – patrz public/.htaccess) */
  booking: "/rezerwacja",
  bookingTarget: "https://moj-kalendarz.kacperch022.workers.dev/",

  social: {
    instagram: "https://www.instagram.com/kacper_cholodowski/",
    instagramHandle: "@kacper_cholodowski",
    facebook: "https://www.facebook.com/profile.php?id=61578291761858",
    bodyproject: "https://bodyproject.app",
  },

  /** Dane do polityki prywatności i regulaminu */
  legal: {
    companyName: "Kacper Chołodowski – Trener Personalny",
    companyAddress: "ul. Lubelska 40 lok. 37, 22-400 Zamość",
    nip: "9222918192",
    regon: "529675174",
    contactEmail: "trenercholodowski@gmail.com",
    updated: "grudzień 2026",
  },
};

export const nav = [
  { href: "#o-mnie", label: "O mnie" },
  { href: "#metamorfozy", label: "Metamorfozy" },
  { href: "#wspolpraca", label: "Oferta i ceny" },
  { href: "#bodyproject", label: "BodyProject" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export const images = {
  hero: { src: "/images/trener/hero.jpg", alt: "Kacper Chołodowski – trener personalny w Zamościu, zawodnik Classic Physique" } as Img,
  aboutMain: { src: "/images/trener/zawody-classic-physique.jpg", alt: "Kacper Chołodowski z medalami po zawodach IFBB Pro League / NPC Worldwide – European Festival of Bodybuilding & Fitness" } as Img,
  /** Mniejsze zdjęcie w sekcji O mnie – puste = brak */
  aboutSecond: { src: "/images/trener/trening-z-podopieczna.jpg?v=3", alt: "Kacper Chołodowski koryguje technikę ćwiczenia podczas treningu personalnego" } as Img,
  /** Zdjęcie przy formularzu – puste = sekcja bez zdjęcia */
  contact: { src: "/images/trener/kontakt.jpg", alt: "Kacper Chołodowski z hantlami na siłowni" } as Img,
  /** Pas zdjęć z treningów pod sekcją O mnie */
  band: [
    { src: "/images/trener/uginanie-hantla-2.jpg", alt: "Kacper Chołodowski podczas treningu bicepsa z hantlem w FitLife" },
    { src: "/images/trener/lustro.jpg", alt: "Kacper Chołodowski przed lustrem na siłowni" },
  ] as Img[],  /** Rząd pionowych zdjęć sylwetki pod pasem – puste = brak */
  form: [] as Img[],
};

export const hero = {
  eyebrow: ["Trener personalny", "Zamość i online"],
  caption: "FitLife · Revia Park, Zamość",
  subtitle: "Pomogę Ci schudnąć, zbudować mięśnie i poczuć się pewniej na siłowni.",
  text: "Prowadzę treningi personalne w Zamościu i pracuję z podopiecznymi online. Jeśli dopiero zaczynasz, pokażę Ci, jak ćwiczyć. Jeśli trenujesz już od jakiegoś czasu, wspólnie sprawdzimy, co warto zmienić w treningu i odżywianiu.",
};

export const goals = [
  [
    "Redukcja tkanki tłuszczowej",
    "Masz dość diet, po których waga wraca ze zdwojoną siłą? Połączymy treningi z prostym systemem żywieniowym w mojej aplikacji BodyProject.app – dostajesz konkretne posiłki, gotową listę zakupów i jasny plan, dzięki czemu chudniesz bez głodówek i zgadywania, co dziś zjeść."
  ],
  [
    "Budowa sylwetki i siły",
    "Trenujesz od miesięcy, ale w lustrze niewiele się zmienia? Przeanalizujemy technikę, bodźce treningowe i regenerację, a w aplikacji BodyProject.app dopniemy kalorie i makroskładniki pod budowę masy. Wszystko masz pod ręką w telefonie, żeby każdy trening w końcu zaczął przynosić rezultat."
  ],
  [
    "Pierwsze kroki na siłowni",
    "Nie wiesz, od czego zacząć? Przeprowadzę Cię przez wszystko od zera – od ustawienia maszyn i bezpiecznej techniki, po proste nawyki żywieniowe w aplikacji BodyProject.app. Pełne wsparcie zarówno na sali, jak i poza nią."
  ],
  [
    "Powrót po przerwie lub kontuzji",
    "Wracasz po kontuzji albo dłuższej przerwie? Boli Cię dół pleców i nie wiesz, jak ćwiczyć? Dobierzemy ruchy i obciążenia do Twoich możliwości. Stopniowo wzmocnimy mięśnie tułowia, bioder i nóg, a w BodyProject.app zapiszemy Twoje postępy."
  ]
];

export const about = {
  label: "O mnie",
  name: ["Cześć,", "jestem Kacper."],
  lead: "Trenuję siłowo od 9 lat. Jako zawodnik startuję w zawodach w kategorii **Classic Physique**. Na co dzień prowadzę treningi personalne w **FitLife w Zamościu** i pracuję z podopiecznymi online.",
  caption: "European Festival of Bodybuilding / IFBB Pro League",
  paragraphs: [
    "Przygotowania do zawodów nauczyły mnie cierpliwości. Z własnego doświadczenia wiem, jak łatwo ocenić cały tydzień po jednym ważeniu albo słabszym treningu. Dlatego z podopiecznymi patrzę też na obwody, wyniki na siłowni i samopoczucie.",
    "Zanim ułożę Ci plan, pytam, jak pracujesz, ile masz czasu na treningi i co lubisz jeść. Chcę też wiedzieć, co sprawiało Ci do tej pory największą trudność.",
    "Zależy mi na tym, żeby z czasem samodzielny trening był dla Ciebie czymś naturalnym. Dlatego tłumaczę, po co wykonujemy dane ćwiczenie, jak dobrać ciężar i kiedy go zwiększyć.",
    "Stworzyłem też aplikację BodyProject. Dzięki niej moi podopieczni mają pod ręką plan treningowy, jadłospis i historię pomiarów.",
  ],
  credentials: [
    { title: "9 lat", sub: "Własnego treningu siłowego" },
    { title: "Classic Physique", sub: "Moja kategoria startowa" },
    { title: "NPC Worldwide", sub: "Starty w zawodach sylwetkowych" },
    { title: "BodyProject", sub: "Twórca aplikacji dietetyczno-treningowej" },
  ],
};

/**
 * METAMORFOZY
 * Publikuj wyłącznie materiały, na które podopieczni wyrazili zgodę.
 * transformations – pary zdjęć do suwaka przed/po (oba zdjęcia w tym samym kadrze).
 *   name / result / duration / description są opcjonalne – puste pola się nie wyświetlają.
 *   ratio = szerokość / wysokość zdjęcia.
 * gallery – gotowe kolaże przed/po, pokazywane w galerii z powiększaniem.
 * results – wybrane, potwierdzone wyniki (tekst).
 */
export type Transformation = {
  name?: string;
  result?: string;
  resultDetail?: string;
  duration?: string;
  description?: string;
  before: Img;
  after: Img;
  ratio: number;
  published: boolean;
};

export const transformations: Transformation[] = [
  {
    name: "Weronika",
    result: "−7 kg",
    resultDetail: "i −14 cm w pasie",
    description: "Weronika schudła 7 kg, a w pasie straciła 14 cm. Treningi i posiłki zaplanowaliśmy tak, żeby mogła pogodzić je z codziennymi obowiązkami.",
    before: { src: "/images/metamorfozy/weronika-przed.jpg?v=2", alt: "Weronika przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/weronika-po.jpg?v=2", alt: "Weronika po współpracy: −7 kg i −14 cm w pasie" },
    ratio: 603 / 962,
    published: true,
  },
  {
    name: "Patrycja",
    result: "−10 kg",
    description: "Patrycja trenowała w domu. Ułożyłem jej treningi z wykorzystaniem sprzętu, który już miała. W trakcie współpracy schudła 10 kg.",
    before: { src: "/images/metamorfozy/m1-przed.jpg?v=2", alt: "Patrycja przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m1-po.jpg?v=2", alt: "Patrycja po współpracy: −10 kg" },
    ratio: 694 / 1400,
    published: true,
  },
  {
    name: "Paulina",
    result: "−7 kg",
    duration: "16 tygodni",
    description: "Przez 16 tygodni Paulina regularnie trenowała i realizowała ustalony plan żywieniowy. W tym czasie schudła 7 kg.",
    before: { src: "/images/metamorfozy/m2-przed.jpg?v=2", alt: "Paulina przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m2-po.jpg?v=2", alt: "Paulina po 16 tygodniach współpracy: −7 kg" },
    ratio: 642 / 1400,
    published: true,
  },
  {
    name: "Kamil",
    result: "−8 kg",
    resultDetail: "i −12 cm w pasie",
    duration: "10 tygodni",
    description: "Zdjęcia pokazują pierwsze 10 tygodni naszej współpracy. Kamil schudł w tym czasie 8 kg, a obwód pasa zmniejszył się o 12 cm.",
    before: { src: "/images/metamorfozy/kamil-przed.jpg?v=2", alt: "Kamil przed rozpoczęciem współpracy, widok z tyłu" },
    after: { src: "/images/metamorfozy/kamil-po.jpg?v=2", alt: "Kamil po 10 tygodniach: −8 kg i −12 cm w pasie" },
    ratio: 593 / 1347,
    published: true,
  },
  {
    name: "Darek",
    result: "Rekompozycja",
    description: "Z Darkiem pracowaliśmy nad proporcjami sylwetki. Naszym celem było zmniejszenie ilości tkanki tłuszczowej i rozbudowanie mięśni.",
    before: { src: "/images/metamorfozy/m3-przed.jpg?v=2", alt: "Darek przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m3-po.jpg?v=2", alt: "Darek po rekompozycji sylwetki" },
    ratio: 1076 / 1800,
    published: true,
  },
  {
    before: { src: "/images/metamorfozy/m4-przed.jpg?v=2", alt: "Podopieczny przed redukcją" },
    after: { src: "/images/metamorfozy/m4-po.jpg?v=2", alt: "Podopieczny po redukcji – widoczne mięśnie brzucha" },
    ratio: 679 / 1400,
    published: true,
  },
];

export const results = [
  { name: "Weronika", value: "−7 kg", detail: "i −14 cm w pasie" },
  { name: "Patrycja", value: "−10 kg", detail: "" },
  { name: "Paulina", value: "−7 kg", detail: "w 16 tygodni" },
  { name: "Kamil", value: "−8 kg", detail: "−12 cm w pasie, 10 tygodni" },
  { name: "Fabianini", value: "−42 kg", detail: "125 → 83 kg w 2 lata" },
];

/** Galeria – zawsze „przed” po lewej, „po” po prawej. ratio = szerokość / wysokość jednego zdjęcia. */
export type GalleryItem = { before: Img; after: Img; ratio: number; caption?: string };
const g = (n: string, ratio: number, caption?: string): GalleryItem => ({
  before: { src: `/images/metamorfozy/para-${n}-przed.jpg?v=2`, alt: `${caption ?? "Podopieczny"} – zdjęcie przed rozpoczęciem współpracy` },
  after: { src: `/images/metamorfozy/para-${n}-po.jpg?v=2`, alt: `${caption ?? "Podopieczny"} – zdjęcie po współpracy` },
  ratio,
  caption,
});
export const gallery: GalleryItem[] = [
  g("01", 888 / 1800, "Marek · 9 miesięcy"),
  g("02", 887 / 1800),
  g("03", 888 / 1800),
  g("04", 699 / 1400),
  g("05", 658 / 1331),
  g("06", 996 / 1800, "Darek · rekompozycja"),
  g("07", 359 / 1400),
  g("09", 658 / 1331),
  g("10", 1446 / 1400),
  g("11", 746 / 1386),
  g("12", 1351 / 1400),
];

/**
 * OFERTA – ceny uzupełnisz tutaj.
 * price: null  → wyświetla się priceNote (np. „Cena po konsultacji”)
 * price: "od 120 zł" → wyświetla się cena + priceUnit
 */
export type Plan = {
  id: "personalne" | "pakiet" | "online";
  number: string;
  title: string;
  tagline: [string, string];
  icon: "dumbbell" | "devices" | "phone";
  location?: string;
  vertical?: string;
  subtitle: string;
  features: string[];
  price: string | null;
  priceUnit?: string;
  priceNote: string;
  cta: string;
  href?: string; // zewnętrzny link – jeśli brak, przycisk przewija do formularza
  formValue: string;
  /** Wyróżniona karta (niebieska) */
  featured?: boolean;
  /** Krótki dopisek nad ceną, np. oszczędność */
  badge?: string;
};

export const plans: Plan[] = [
  {
    id: "personalne",
    number: "01",
    title: "Pojedynczy trening",
    subtitle: "Pojedynczy trening",
    tagline: ["Chcesz zacząć ćwiczyć lub sprawdzić technikę?", "Umówmy się na jedno spotkanie."],
    icon: "dumbbell",
    location: "FitLife Zamość, Revia Park",
    features: [
      "Trening 1:1, 60 minut",
      "Nauka techniki od podstaw",
      "Dobór ćwiczeń i ciężarów",
      "Omówienie ćwiczeń z Twojego planu",
    ],
    price: "150 zł",
    priceUnit: "/ trening (60 min)",
    priceNote: "",
    cta: "Umów pierwszy trening",
    formValue: "Trening personalny (pojedynczy)",
  },
  {
    id: "pakiet",
    number: "02",
    title: "Regularne treningi",
    subtitle: "Treningi personalne",
    tagline: ["W pakiecie lub przy stałej współpracy", "każdy trening kosztuje 120 zł."],
    icon: "dumbbell",
    location: "FitLife Zamość, Revia Park",
    badge: "Oszczędzasz 30 zł na treningu",
    featured: true,
    features: [
      "Trening 1:1, 60 minut",
      "Regularne treningi w ustalonych terminach",
      "Indywidualny plan treningowy",
      "Bieżąca korekta techniki ćwiczeń",
      "Zapisujemy ciężary i postępy",
      "Kontakt ze mną między treningami",
    ],
    price: "120 zł",
    priceUnit: "/ trening (60 min)",
    priceNote: "",
    cta: "Zapytaj o wolne terminy",
    formValue: "Treningi personalne – stała współpraca",
  },
  {
    id: "online",
    number: "03",
    title: "Prowadzenie online",
    subtitle: "W aplikacji BodyProject",
    tagline: ["Trenujesz w domu lub na swojej siłowni.", "Co tydzień omawiamy Twoje postępy."],
    icon: "devices",
    vertical: "Z całej Polski",
    features: [
      "Plan dopasowany do dostępnego sprzętu",
      "Jadłospis z zamiennikami",
      "Dostęp do aplikacji BodyProject",
      "Cotygodniowa analiza raportów",
      "Korekty treningu i jadłospisu",
      "Kontakt bezpośrednio ze mną",
    ],
    price: "349 zł",
    priceUnit: "/ miesiąc",
    priceNote: "",
    cta: "Zapytaj o prowadzenie online",
    formValue: "Prowadzenie online",
  },
];

export const steps = [
  { number: "01", title: "Napisz do mnie", text: "Powiedz mi, co chcesz osiągnąć i jak teraz trenujesz. Możesz skorzystać z formularza, zadzwonić lub napisać na Instagramie." },
  { number: "02", title: "Poznajmy się", text: "Porozmawiamy o Twoich obowiązkach, odżywianiu i ewentualnych ograniczeniach zdrowotnych. Razem wybierzemy formę współpracy." },
  { number: "03", title: "Pierwszy trening", text: "Na siłowni sprawdzimy, jak wykonujesz ćwiczenia i dobierzemy ciężary. Jeśli wybierzesz prowadzenie online, otrzymasz dostęp do BodyProject i przygotuję Twój plan." },
  { number: "04", title: "Dalsza praca", text: "Przy regularnej współpracy sprawdzamy, jak zmieniają się Twoja siła, sylwetka i samopoczucie. Na tej podstawie ustalamy, co warto zmienić." },
];

export const offerIntro = ["Spotykamy się w FitLife w Zamościu.", "Jeśli wolisz trenować samodzielnie, mogę prowadzić Cię online."];

export const bodyproject = {
  title: ["Twój trening", "i dieta w jednej", "aplikacji"],
  note: "Z BodyProject możesz korzystać samodzielnie lub w ramach indywidualnej współpracy ze mną.",
  text: "Stworzyłem BodyProject z myślą o swoich podopiecznych. W sklepie sprawdzisz, co kupić na cały tydzień, a na siłowni od razu zobaczysz, z jakim ciężarem udało Ci się wykonać ostatnią serię.",
  features: [
    ["Jadłospis", "Wybierasz zamienniki posiłków i korzystasz z gotowej listy zakupów."],
    ["Trening", "Sprawdzasz plan, zapisujesz ciężary i liczbę powtórzeń."],
    ["Pomiary", "Porównujesz wagę, obwody i zdjęcia sylwetki z kolejnych tygodni."],
    ["Kontakt ze mną", "W ramach prowadzenia online przesyłasz mi raporty i omawiamy zmiany w planie."],
  ],
};

/**
 * OPINIE – prawdziwe opinie z wizytówki Google (5,0 ★, 25 opinii, grudzień 2026).
 * Drobne literówki poprawione, długie opinie lekko skrócone – sens bez zmian.
 */
export type Testimonial = { name: string; text: string; detail?: string; photo?: Img; source?: "Google" | "Facebook" | "Instagram" };

export const testimonials: Testimonial[] = [
  { name: "Weronika Jaworska", detail: "Treningi personalne", text: "Polecam bardzo serdecznie każdemu, kto chce zacząć przygodę z siłownią, a jeśli zaczął i chce zasięgnąć fachowej wiedzy lub poćwiczyć pod okiem profesjonalisty, to właściwą osobą jest Kacper. Ogromna wiedza, indywidualne podejście i świetna atmosfera na treningach. Zawsze dba o technikę, motywuje i potrafi dostosować plan do aktualnej formy. Dzięki niemu treningi są skuteczne i przyjemne.", source: "Google" },
  { name: "Weronika Nowosad", detail: "", text: "Osoba, która zna się na rzeczy, robi to z pasji, a treningi przynoszą widoczne efekty. Czuć, że to nie jest ‘kolejny trener z siłowni’, tylko ktoś, kto naprawdę ogarnia. Polecam z czystym sumieniem i obolałymi mięśniami 💪🏻", source: "Google" },
  { name: "marek gt540", detail: "Efekt po 10 tygodniach", text: "Do Kacpra trafiłem dzięki poleceniom ludzi z siłowni, których wygląd był najlepszym dowodem na to, że ten trener wie, co robi. Nie zawiodłem się i dzisiaj wiem, że to była najlepsza decyzja. Dobrze, że zrobiłem to na samym początku przygody z siłownią, bo nie straciłem ani dnia na zgadywanki odnośnie planu treningowego czy diety. U Kacpra dostałem kompleksowy plan treningowy oraz wspólne ćwiczenia, które wpłynęły na jakość i zachowanie techniki. Pełną sprawdzoną dietę, suplementację, dawkę motywacji oraz zmniejszenie oczekiwań. Pokaże Ci, jak cieszyć się z małych sukcesów i dostrzegać kroki, które udało Ci się już przejść. Dzięki, Kacper!", source: "Google" },
  { name: "Fabianini", detail: "−42 kg w 2 lata", text: "Dwa lata pracy z Kacprem i udało się z 125 kg zejść do 83 kg. Pełna profesja, wsparcie, pomoc, motywacja. Polecam jak najbardziej 💪", source: "Google" },
  { name: "Magdalena Łysakowska", detail: "", text: "Profesjonalne podejście do klienta, duża wiedza, dobór różnorodnych ćwiczeń, dzięki czemu treningi nie są monotonne i powtarzalne. Trener dba o poprawne wykonanie każdego ćwiczenia i na bieżąco koryguje błędy. Polecam, jeśli chcesz szybkich i widocznych rezultatów!", source: "Google" },
  { name: "Anna Anna", detail: "Trening i dieta", text: "Treningi z Kacprem są dopasowane do Twoich możliwości i celów, dzięki czemu każda sesja jest efektywna i motywująca. Dbałość o poprawną technikę ćwiczeń minimalizuje ryzyko kontuzji. Jego podejście do diety nie opiera się na restrykcjach, ale na zdrowych i smacznych posiłkach, które można łatwo wprowadzić w codzienne życie. Dzięki temu osiągnięte rezultaty są trwałe, bez efektu jojo.", source: "Google" },
  { name: "Agata Stempel", detail: "", text: "Profesjonalizm na najwyższym poziomie. Trening dostosowany do możliwości klienta. Bez zbędnego nacisku i poganiania. Trener Kacper jest osobą bardzo kontaktową i merytoryczną, dzięki czemu czas pomiędzy seriami upływa na wymianie doświadczeń, bez zbędnego pustego gadania i przerośniętego ego 😏. Szczerze polecam 🙂", source: "Google" },
  { name: "Patrycja Marzec", detail: "", text: "Gorąco polecam współpracę z Kacprem! Jeżeli stosuje się do zaleceń, to efekty są dość szybko zauważalne. Kontakt też jak najbardziej na plus, odpowiada cierpliwie na wszystkie wątpliwości i pytania 😀. Dieta trochę monotonna, dlatego polecam osobom, które są naprawdę zdecydowane osiągnąć konkretny cel. Treningi rozpisane idealnie pod Ciebie i sprzęt, który posiadasz. Nie ma problemu ze zmianą ćwiczeń, wystarczy dać znać.", source: "Google" },
  { name: "Amanda Kwiatkowska", detail: "Współpraca długoterminowa", text: "Współpracuję z Kacprem już długi czas i wiem, że to nie koniec! Świetny trener, który zna się na swoim fachu, wspiera i motywuje do działania swojego podopiecznego. Ma dużą wiedzę w temacie sylwetki, dzięki czemu można obrać wspólnie cel, a Kacper pomoże go osiągnąć! Polecam!!", source: "Google" },
  { name: "Zuzanna Adamczuk", detail: "", text: "Profesjonalny trener z ogromną wiedzą, bezlitosny, ale skuteczny. Każdy trening jest przemyślany i dopasowany do mojego celu. Polecam z całego serca – atmosfera jak u ziomka, trening jak u zawodowca 💪🏽", source: "Google" },
  { name: "Rafał Kurowski", detail: "", text: "Indywidualne podejście do klienta. Pracuje z pasją, co widać w efektach jego podopiecznych. To profesjonalista, który potrafi świetnie motywować i dostosowywać trening do potrzeb każdej osoby. Idealny wybór dla każdego, kto chce być w formie i zdrowiu! Polecam.", source: "Google" },
  { name: "Paulina Sierpińska", detail: "", text: "Pełen profesjonalizm, świetna atmosfera i konkretne efekty. Kacper to odpowiednia osoba na odpowiednim miejscu. Polecam z całego serca! 💪", source: "Google" },
  { name: "Klaudia Michalczuk", detail: "", text: "Polecam w 100%. Mega podejście i zaangażowanie, dieta i treningi dopasowane naprawdę super!", source: "Google" },
  { name: "Ewa Sz.", detail: "", text: "Polecam trenera Kacpra – świetne podejście, zaangażowanie i przede wszystkim treningi, które po prostu przynoszą efekty.", source: "Google" },
  { name: "Wiktoria Jędruszczak", detail: "", text: "Polecam! Motywuje tak skutecznie, że nawet moje lenistwo zaczęło się stresować 🦍💪🏻", source: "Google" },
];

export const testimonialsEmpty = {
  quote: "Najważniejsza jest dla mnie perspektywa osób, z którymi pracuję.",
  note: "W tym miejscu pojawią się zatwierdzone opinie podopiecznych. Bez wymyślonych rekomendacji.",
};

export const faq = [
  {
    "q": "Czy mogę zacząć bez doświadczenia na siłowni?",
    "a": "Oczywiście. Pokażę Ci, jak korzystać ze sprzętu, wykonywać ćwiczenia i dobierać ciężar. Na początku przećwiczymy każdy ruch w spokojnym tempie."
  },
  {
    "q": "Jak wygląda pierwszy trening personalny?",
    "a": "Najpierw porozmawiamy o Twoim celu, doświadczeniu i ewentualnych dolegliwościach. Później przejdziemy do ćwiczeń. Sprawdzę Twoją technikę i dobierzemy obciążenia."
  },
  {
    "q": "Czy mogę trenować po kontuzji lub przy bólu odcinka lędźwiowego?",
    "a": "To zależy od przyczyny bólu i etapu powrotu do sprawności. Jeśli uraz jest świeży, ból się nasila albo nie wiesz, czy możesz już ćwiczyć, najpierw skonsultuj się z lekarzem lub fizjoterapeutą. Gdy możesz wrócić do treningu, uwzględnię zalecenia specjalisty. Zaczniemy od ruchów, które dobrze tolerujesz, i stopniowo zwiększymy obciążenie. Przy przewlekłym bólu dolnej części pleców odpowiednio dobrane ćwiczenia mogą pomóc zmniejszyć dolegliwości i ułatwić codzienne czynności."
  },
  {
    "q": "Czy prowadzisz również kobiety?",
    "a": "Tak, pracuję z kobietami i mężczyznami. W metamorfozach możesz zobaczyć między innymi efekty Weroniki, Patrycji i Pauliny."
  },
  {
    "q": "Ile razy w tygodniu trzeba trenować?",
    "a": "Często na początek wystarczą dwa lub trzy treningi w tygodniu. Ustalimy to razem, biorąc pod uwagę Twój cel, doświadczenie i czas na regenerację."
  },
  {
    "q": "Czy muszę rezygnować z ulubionych produktów?",
    "a": "Nie. Porozmawiamy o tym, co lubisz jeść i jak uwzględnić te produkty w jadłospisie. W BodyProject możesz też wymieniać posiłki."
  },
  {
    "q": "Czy mogę trenować w domu?",
    "a": "Tak. Przy prowadzeniu online przygotuję plan na podstawie sprzętu, który masz w domu. W ten sposób trenowała Patrycja, która w trakcie naszej współpracy schudła 10 kg."
  },
  {
    "q": "Jak wygląda prowadzenie online?",
    "a": "Wypełniasz ankietę w BodyProject. Aplikacja przygotowuje jadłospis na podstawie Twoich odpowiedzi, a ja układam plan treningowy. Co tydzień analizuję Twój raport, odpowiadam na pytania i w razie potrzeby wprowadzam zmiany."
  },
  {
    "q": "Gdzie odbywają się treningi personalne?",
    "a": "Spotykamy się w siłowni FitLife w Revia Park w Zamościu, przy ul. Lubelskiej 40."
  },
  {
    "q": "Ile kosztuje współpraca?",
    "a": "Pojedynczy trening personalny kosztuje 150 zł. W pakiecie lub przy stałej współpracy płacisz 120 zł za trening. Każde spotkanie trwa 60 minut. Prowadzenie online kosztuje 349 zł miesięcznie."
  },
  {
    "q": "Czy mogę przełożyć lub odwołać trening?",
    "a": "Tak. Co najmniej 24 godziny przed treningiem możesz bezpłatnie zmienić termin lub odwołać spotkanie. Jeśli do treningu zostało mniej niż 24 godziny, możesz go bezpłatnie przełożyć wyłącznie na następny dzień kalendarzowy po pierwotnym terminie, o ile są wolne miejsca i zapisy są otwarte. Późne odwołanie, inna zmiana lub nieobecność oznacza pełną opłatę albo odliczenie treningu z pakietu. Poważne sytuacje losowe rozpatruję indywidualnie."
  }
];

export const contactOptions = {
  goals: [
    "Redukcja tkanki tłuszczowej",
    "Budowanie masy mięśniowej",
    "Poprawa sylwetki",
    "Nauka techniki ćwiczeń",
    "Inny cel",
  ],
  forms: ["Trening personalny (pojedynczy)", "Treningi personalne – stała współpraca", "Prowadzenie online", "Jeszcze nie wiem"],
};

/** Podgląd szkieletu sekcji bez danych (tylko w wersji demonstracyjnej) */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_SITE_PREVIEW === "1";

/** Link do sekcji strony głównej – działa także z podstron (np. polityki prywatności) */
export const sectionHref = (hash: string) => (IS_PREVIEW ? hash : `/${hash}`);
