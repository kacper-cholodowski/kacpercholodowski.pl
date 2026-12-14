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
  title: "Kacper Chołodowski | Trener personalny Zamość i online",
  description:
    "Trener personalny w Zamościu (FitLife, Revia Park) i prowadzenie online. Trening, dieta i cotygodniowa kontrola postępów. Trening 1:1 – 120 zł.",
  ogImage: "/og.jpg",

  city: "Zamość",
  region: "lubelskie",
  gym: "FitLife",
  gymPlace: "Galeria Revia",
  /** Adres siłowni (Revia Park) – do danych dla Google */
  streetAddress: "Lubelska 40",
  postalCode: "22-400",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=FitLife+Galeria+Revia+Zamo%C5%9B%C4%87",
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
  { href: "#wspolpraca", label: "Współpraca" },
  { href: "#metamorfozy", label: "Metamorfozy" },
  { href: "#bodyproject", label: "BodyProject" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export const images = {
  hero: { src: "/images/trener/hero.jpg", alt: "Kacper Chołodowski – trener personalny w Zamościu, zawodnik Classic Physique" } as Img,
  aboutMain: { src: "/images/trener/zawody-classic-physique.jpg", alt: "Kacper Chołodowski z medalami po zawodach IFBB Pro League / NPC Worldwide – European Festival of Bodybuilding & Fitness" } as Img,
  /** Mniejsze zdjęcie w sekcji O mnie – puste = brak */
  aboutSecond: { src: "/images/trener/trening-z-podopieczna.jpg", alt: "Kacper Chołodowski koryguje technikę ćwiczenia podczas treningu personalnego" } as Img,
  /** Zdjęcie przy formularzu – puste = sekcja bez zdjęcia */
  contact: { src: "/images/trener/kontakt.jpg", alt: "Kacper Chołodowski z hantlami na siłowni" } as Img,
  /** Pas zdjęć z treningów pod sekcją O mnie */
  band: [
    { src: "/images/trener/uginanie-hantla-2.jpg", alt: "Kacper Chołodowski podczas treningu bicepsa z hantlem w FitLife" },
    { src: "/images/trener/lustro.jpg", alt: "Kacper Chołodowski przed lustrem na siłowni" },
  ] as Img[],  /** Rząd pionowych zdjęć sylwetki pod pasem – puste = brak */
  form: [
    { src: "/images/trener/forma-przod.jpg", alt: "Kacper Chołodowski – sylwetka z przodu, poza front lat spread" },
    { src: "/images/trener/forma-bok.jpg", alt: "Kacper Chołodowski – poza side chest" },
    { src: "/images/trener/forma-medale.jpg", alt: "Kacper Chołodowski z medalami IFBB Pro League" },
  ] as Img[],
};

export const hero = {
  eyebrow: ["Trener personalny", "Zamość + online"],
  caption: "FitLife · Revia Park, Zamość",
  subtitle: "Trenuję ludzi w Zamościu i online.",
  text: "Najczęściej pomagam schudnąć albo zbudować mięśnie. Rozpisuję trening i jedzenie pod Twój grafik, uczę techniki na siłowni, a co tydzień sprawdzamy wyniki i poprawiamy plan.",
};

export const about = {
  label: "Kim jestem",
  name: ["Kacper", "Chołodowski"],
  /** Wstęp – fragmenty w ** ** są pogrubione */
  lead: "Od 9 lat trenuję i **startuję w Classic Physique**. Redukcję, budowanie masy i przygotowanie sylwetki znam z własnej skóry, a teraz prowadzę w tym innych – **w FitLife w Zamościu i online**.",
  caption: "European Festival of Bodybuilding / IFBB Pro League",
  /** Rozwijane po kliknięciu „Czytaj więcej” */
  paragraphs: [
    "Trenuję głównie osoby, które chcą zrzucić kilka albo kilkadziesiąt kilogramów, zbudować mięśnie albo wrócić do formy po przerwie. Są wśród nich zupełni początkujący i ludzie, którzy ćwiczą od lat.",
    "Zanim cokolwiek rozpiszę, pytam o pracę, sen, kontuzje i to, co lubisz jeść. Plan ma pasować do Twojego dnia, a nie odwrotnie.",
    "Z osobami spoza Zamościa pracuję online. Zrobiłem do tego aplikację BodyProject, w której podopieczni mają jadłospis, plan treningowy i pomiary.",
  ],
  /** Siatka osiągnięć – tytuł + krótki podpis. Wpisuj tylko potwierdzone informacje. */
  credentials: [
    { title: "Zawodnik Classic Physique", sub: "Sporty sylwetkowe" },
    { title: "European Festival of Bodybuilding", sub: "IFBB Pro League / NPC Worldwide Poland" },
    { title: "9 lat doświadczenia", sub: "Trening i dieta na co dzień" },
    { title: "FitLife, Revia Park", sub: "Treningi 1:1 w Zamościu" },
    { title: "Prowadzenie online", sub: "Plan, dieta i kontakt w aplikacji" },
    { title: "Twórca BodyProject", sub: "Aplikacja dla podopiecznych" },
  ],
  highlights: [
    { value: "9 lat", label: "doświadczenia" },
    { value: "Classic Physique", label: "zawodnik sportów sylwetkowych" },
    { value: "Zamość + online", label: "treningi stacjonarne i online" },
    { value: "BodyProject", label: "twórca aplikacji" },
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
    description: "Redukcja z planem treningowym i jadłospisem ułożonym pod jej grafik.",
    before: { src: "/images/metamorfozy/weronika-przed.jpg", alt: "Weronika przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/weronika-po.jpg", alt: "Weronika po współpracy: −7 kg i −14 cm w pasie" },
    ratio: 603 / 962,
    published: true,
  },
  {
    name: "Patrycja",
    result: "−10 kg",
    description: "Trenowała w domu, na sprzęcie, który miała pod ręką. Bez głodówek.",
    before: { src: "/images/metamorfozy/m1-przed.jpg", alt: "Patrycja przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m1-po.jpg", alt: "Patrycja po współpracy: −10 kg" },
    ratio: 694 / 1400,
    published: true,
  },
  {
    name: "Paulina",
    result: "−7 kg",
    duration: "16 tygodni",
    description: "16 tygodni regularnych treningów i diety, której dało się trzymać na co dzień.",
    before: { src: "/images/metamorfozy/m2-przed.jpg", alt: "Paulina przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m2-po.jpg", alt: "Paulina po 16 tygodniach współpracy: −7 kg" },
    ratio: 642 / 1400,
    published: true,
  },
  {
    name: "Kamil",
    result: "−8 kg",
    resultDetail: "i −12 cm w pasie",
    duration: "10 tygodni",
    description: "Pierwsze 10 tygodni redukcji. Kamil redukuje dalej.",
    before: { src: "/images/metamorfozy/kamil-przed.jpg", alt: "Kamil przed rozpoczęciem współpracy, widok z tyłu" },
    after: { src: "/images/metamorfozy/kamil-po.jpg", alt: "Kamil po 10 tygodniach: −8 kg i −12 cm w pasie" },
    ratio: 593 / 1347,
    published: true,
  },
  {
    name: "Darek",
    result: "Rekompozycja",
    description: "Mniej tkanki tłuszczowej, więcej mięśni. Zmieniły się proporcje całej sylwetki.",
    before: { src: "/images/metamorfozy/m3-przed.jpg", alt: "Darek przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m3-po.jpg", alt: "Darek po rekompozycji sylwetki" },
    ratio: 1076 / 1800,
    published: true,
  },
  {
    before: { src: "/images/metamorfozy/m4-przed.jpg", alt: "Podopieczny przed redukcją" },
    after: { src: "/images/metamorfozy/m4-po.jpg", alt: "Podopieczny po redukcji – widoczne mięśnie brzucha" },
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
  before: { src: `/images/metamorfozy/para-${n}-przed.jpg`, alt: `${caption ?? "Podopieczny"} – zdjęcie przed rozpoczęciem współpracy` },
  after: { src: `/images/metamorfozy/para-${n}-po.jpg`, alt: `${caption ?? "Podopieczny"} – zdjęcie po współpracy` },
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
    title: "Trening personalny",
    subtitle: "Pojedynczy trening",
    tagline: ["Umawiamy się na jeden trening,", "bez stałego grafiku."],
    icon: "dumbbell",
    location: "FitLife Zamość, Galeria Revia",
    features: [
      "Trening 1:1, 60 minut",
      "Nauka techniki od podstaw",
      "Dobór ćwiczeń i ciężarów",
      "Dobry na start albo od czasu do czasu",
    ],
    price: "149 zł",
    priceUnit: "/ trening 60 min",
    priceNote: "",
    cta: "Umów trening",
    formValue: "Trening personalny (pojedynczy)",
  },
  {
    id: "pakiet",
    number: "02",
    title: "Stała współpraca",
    subtitle: "Treningi personalne",
    tagline: ["Trenujemy regularnie,", "a każdy trening kosztuje mniej."],
    icon: "dumbbell",
    location: "FitLife Zamość, Galeria Revia",
    badge: "Taniej o 29 zł za trening",
    featured: true,
    features: [
      "Trening 1:1, 60 minut",
      "Regularne treningi w ustalonych terminach",
      "Plan pod Twój cel i poziom",
      "Zapisujemy ciężary i postępy",
      "Kontakt ze mną między treningami",
    ],
    price: "120 zł",
    priceUnit: "/ trening 60 min",
    priceNote: "",
    cta: "Zacznij stałą współpracę",
    formValue: "Treningi personalne – stała współpraca",
  },
  {
    id: "online",
    number: "03",
    title: "Prowadzenie online",
    subtitle: "W aplikacji BodyProject",
    tagline: ["Plan i kontakt ze mną masz", "w aplikacji BodyProject."],
    icon: "devices",
    vertical: "Z całej Polski",
    features: [
      "Plan treningowy pod Twój sprzęt",
      "Jadłospis z zamiennikami",
      "Raport co tydzień i moja odpowiedź",
      "Zmiany w planie, gdy coś nie działa",
      "Kontakt bezpośrednio ze mną",
    ],
    price: "349 zł",
    priceUnit: "/ miesiąc",
    priceNote: "",
    cta: "Rozpocznij prowadzenie",
    formValue: "Prowadzenie online",
  },
];

export const steps = [
  { number: "01", title: "Kontakt", text: "Wypełniasz formularz, dzwonisz albo piszesz na Instagramie." },
  { number: "02", title: "Rozmowa", text: "Pytam o cel, doświadczenie, kontuzje, pracę i to, jak teraz jesz." },
  { number: "03", title: "Plan", text: "Rozpisuję trening i jedzenie na najbliższe tygodnie." },
  { number: "04", title: "Kontrola", text: "Co tydzień sprawdzamy wagę, obwody i samopoczucie. Jeśli coś nie działa, zmieniam plan." },
];

export const offerIntro = ["Treningi na siłowni w Zamościu", "albo prowadzenie online w aplikacji."];

export const bodyproject = {
  title: ["Jadłospis,", "trening i pomiary", "w telefonie."],
  note: "Prowadzenie online – 349 zł miesięcznie.",
  rows: [
    { title: "Jadłospis", text: "z zamiennikami i listą zakupów", icon: "food" },
    { title: "Trening", text: "plan i dziennik ćwiczeń", icon: "dumbbell" },
    { title: "Pomiary", text: "waga, obwody i zdjęcia", icon: "chart" },
  ] as const,
  text: "BodyProject to moja aplikacja. Masz w niej jadłospis z zamiennikami i listą zakupów, plan treningowy z dziennikiem oraz pomiary. W niej prowadzę wszystkich podopiecznych online: tu dostajesz plan, wysyłasz raporty i piszesz do mnie.",
  features: ["Jadłospis i zamienniki", "Lista zakupów", "Dziennik treningowy", "Pomiary i postępy"],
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
    q: "Czy mogę zacząć bez doświadczenia na siłowni?",
    a: "Tak. Zaczynamy od podstaw: techniki, ustawienia ciała i doboru ciężaru. Tempo dopasowuję do Ciebie, a trudniejsze ćwiczenia wprowadzamy dopiero wtedy, gdy dobrze opanujesz podstawowe ruchy.",
  },
  {
    q: "Gdzie odbywają się treningi personalne?",
    a: "W siłowni FitLife w Revia Park w Zamościu (ul. Lubelska 40). Jeśli mieszkasz dalej albo wolisz trenować sam, możemy współpracować online.",
  },
  {
    q: "Jak wygląda pierwsze spotkanie?",
    a: "Najpierw rozmawiamy o Twoim celu, doświadczeniu, ewentualnych kontuzjach i planie dnia. Potem sprawdzam, jak się poruszasz, i robimy pierwszy trening w spokojnym tempie. Wychodzisz z jasnym obrazem tego, jak będzie wyglądała dalsza praca.",
  },
  {
    q: "Czy prowadzisz również kobiety?",
    a: "Tak. Pracuję zarówno z kobietami, jak i z mężczyznami. Efekty kilku moich podopiecznych zobaczysz w sekcji Metamorfozy.",
  },
  {
    q: "Czy muszę stosować restrykcyjną dietę?",
    a: "Nie. Plan żywienia układam pod Twoje zapotrzebowanie i produkty, które lubisz. Sposób jedzenia ma dać się utrzymać na co dzień, a nie tylko przez kilka tygodni. Posiłki możesz wymieniać na zamienniki.",
  },
  {
    q: "Czy mogę współpracować z Tobą online?",
    a: "Tak. Dostajesz plan treningowy i żywieniowy, co tydzień wysyłasz raport, a ja analizuję postępy i wprowadzam korekty. Kontaktujesz się bezpośrednio ze mną, a cały plan masz w aplikacji BodyProject.",
  },
  {
    q: "Ile treningów tygodniowo potrzebuję?",
    a: "To zależy od celu i czasu, jakim dysponujesz. Dla większości osób dobrym startem są 2–4 treningi siłowe w tygodniu. Ważniejsza od liczby jest regularność, dlatego plan układam tak, żeby dało się go realnie wykonać.",
  },
  {
    q: "Jak wygląda prowadzenie w aplikacji BodyProject?",
    a: "Wypełniasz ankietę, a aplikacja przygotowuje jadłospis pod Twój cel. Plan treningowy i zmiany w planie robię ja. W aplikacji wymieniasz posiłki, robisz listę zakupów, zapisujesz treningi, wysyłasz cotygodniowy raport i piszesz do mnie.",
  },
  {
    q: "Jaki jest koszt współpracy?",
    a: "Pojedynczy trening personalny (60 minut) kosztuje 149 zł. Przy stałej współpracy trening kosztuje 120 zł. Prowadzenie online w aplikacji BodyProject to 349 zł miesięcznie.",
  },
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
