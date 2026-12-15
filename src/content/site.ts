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
  email: "trener@kacpercholodowski.pl",
  phone: "535 396 806",
  get phoneIntl() { return `+48${this.phone.replace(/\s/g, "")}`; },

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
    contactEmail: "trener@kacpercholodowski.pl",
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
  eyebrow: ["Trener personalny", "Zamość"],
  caption: "FitLife · Revia Park, Zamość",
  subtitle: "Skuteczna redukcja masy ciała, budowa sylwetki oraz ustrukturyzowany plan treningowy bez działania na wyczucie.",
  text: "Prowadzę treningi personalne w Zamościu (FitLife, Revia Park) oraz współpracę online. Jeżeli rozpoczynasz przygodę z siłownią – nauczę Cię poprawnej techniki od podstaw. Jeżeli trenujesz od dłuższego czasu, lecz Twoje postępy uległy zatrzymaniu – przeanalizujemy dotychczasowy plan oraz żywienie, aby wyeliminować błędy blokujące progres.",
};

export const goals = [
  [
    "Redukcja tkanki tłuszczowej",
    "Połączymy trening siłowy z przejrzystym planem żywieniowym w aplikacji BodyProject.app. Otrzymujesz konkretne przepisy, automatyczną listę zakupów oraz jasne wytyczne – redukujesz wagę bez restrykcyjnych głodówek i codziennego zastanawiania się nad wyborem posiłków."
  ],
  [
    "Budowa sylwetki i siły",
    "Trenujesz od miesięcy, ale w lustrze niewiele się zmienia? Sprawdzimy Twoją technikę i dobór ćwiczeń, a w aplikacji dopniemy kalorie oraz makroskładniki. Wszystkie ciężary i postępy zapisujesz w telefonie, dzięki czemu dokładnie widzisz, czy idziesz do przodu."
  ],
  [
    "Pierwsze kroki na siłowni",
    "Nie wiesz, od czego rozpocząć trening na sali? Przeprowadzę Cię przez cały proces od podstaw – od regulacji sprzętu i bezpiecznej techniki bazowych ćwiczeń, po proste nawyki żywieniowe. Nauczysz się trenować świadomie oraz oceniać, kiedy należy zwiększyć obciążenie."
  ],
  [
    "Powrót po przerwie lub kontuzji",
    "Wracasz do aktywności po urazie, dłuższej przerwie lub zmagasz się z dolegliwościami odcinka lędźwiowego? Dobierzemy ćwiczenia i obciążenia bezpieczne dla Twojego aktualnego stanu zdrowia, stopniowo odbudowując sprawność."
  ]
];

export const about = {
  label: "O mnie",
  name: ["Cześć,", "jestem Kacper."],
  lead: "Posiadam 9-letnie doświadczenie oraz startuję w zawodach sylwetkowych w kategorii **Classic Physique**. Na co dzień prowadzę treningi personalne w klubie **FitLife w Zamościu** oraz współpracuję z podopiecznymi online.",
  caption: "European Festival of Bodybuilding / IFBB Pro League",
  paragraphs: [
    "Przygotowania startowe nauczyły mnie cierpliwości – wiem, że formy nie ocenia się po jednym słabszym dniu czy skoku wagi. Dlatego zanim rozpiszę plan, pytam o Twoją pracę, czas, ulubione jedzenie i dotychczasowe przeszkody, a postępy oceniam całościowo: po obwodach, sile i samopoczuciu.",
    "Nie daję gotowych szablonów bez słowa wyjaśnienia. Tłumaczę, po co robimy dane ćwiczenie i jak dobierać ciężary, żebyś z czasem trenował w pełni samodzielnie. Cały plan, jadłospis i pomiary masz w mojej autorskiej aplikacji BodyProject.",
  ],
  credentials: [
    { title: "9 lat", sub: "doświadczenia" },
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
    description: "Głównym ograniczeniem był napięty grafik zawodowy. Wdrożyliśmy przemyślane jednostki treningowe oraz uproszczony model żywieniowy dopasowany do codziennych obowiązków, bez konieczności spędzania wielu godzin w kuchni.",
    before: { src: "/images/metamorfozy/weronika-przed.jpg?v=2", alt: "Weronika przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/weronika-po.jpg?v=2", alt: "Weronika po współpracy: −7 kg i −14 cm w pasie" },
    ratio: 603 / 962,
    published: true,
  },
  {
    name: "Patrycja",
    result: "−10 kg",
    description: "Cały proces redukcji został zrealizowany w warunkach domowych. Plan treningowy przygotowałem w oparciu o podstawowy sprzęt, którym Patrycja dysponowała w domu.",
    before: { src: "/images/metamorfozy/m1-przed.jpg?v=2", alt: "Patrycja przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m1-po.jpg?v=2", alt: "Patrycja po współpracy: −10 kg" },
    ratio: 694 / 1400,
    published: true,
  },
  {
    name: "Paulina",
    result: "−7 kg",
    duration: "16 tygodni",
    description: "W ciągu 16 tygodni Paulina zredukowała masę ciała o 7 kg. Podstawą rezultatu była systematyczność treningowa oraz konsekwentna realizacja prostych założeń żywieniowych.",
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
    description: "Zestawienie prezentuje efekty pierwszych 10 tygodni współpracy. Ustrukturyzowany plan treningowy oraz kontrola bilansu energetycznego przełożyły się na wyraźną redukcję obwodów przy zachowaniu parametrów siłowych.",
    before: { src: "/images/metamorfozy/kamil-przed.jpg?v=2", alt: "Kamil przed rozpoczęciem współpracy, widok z tyłu" },
    after: { src: "/images/metamorfozy/kamil-po.jpg?v=2", alt: "Kamil po 10 tygodniach: −8 kg i −12 cm w pasie" },
    ratio: 593 / 1347,
    published: true,
  },
  {
    name: "Darek",
    result: "Rekompozycja sylwetki",
    description: "Głównym założeniem była poprawa proporcji sylwetki. Równolegle zredukowaliśmy poziom tkanki tłuszczowej oraz rozbudowaliśmy masę mięśniową.",
    before: { src: "/images/metamorfozy/m3-przed.jpg?v=2", alt: "Darek przed rozpoczęciem współpracy" },
    after: { src: "/images/metamorfozy/m3-po.jpg?v=2", alt: "Darek po rekompozycji sylwetki" },
    ratio: 1076 / 1800,
    published: true,
  },
];

export const results = [
  { name: "Weronika", value: "−7 kg", detail: "i −14 cm w pasie" },
  { name: "Patrycja", value: "−10 kg", detail: "" },
  { name: "Paulina", value: "−7 kg", detail: "w 16 tygodni" },
  { name: "Kamil", value: "−8 kg", detail: "−12 cm w pasie, 10 tygodni" },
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
  {
    before: { src: "/images/metamorfozy/m4-przed.jpg?v=2", alt: "Podopieczny przed redukcją" },
    after: { src: "/images/metamorfozy/m4-po.jpg?v=2", alt: "Podopieczny po redukcji – widoczne mięśnie brzucha" },
    ratio: 679 / 1400,
    caption: "",
  },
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
    tagline: ["Chcesz sprawdzić, jak wygląda współpraca, nauczyć się podstaw lub skonsultować swój obecny plan?", "Umówmy się na jedno spotkanie."],
    icon: "dumbbell",
    location: "FitLife Zamość, Revia Park",
    badge: "Bez zobowiązań",
    features: [
      "60 minut treningu 1:1 pod moim okiem",
      "Nauka poprawnej i bezpiecznej techniki od zera",
      "Dobór ćwiczeń i obciążeń pod Twoje możliwości",
      "Konkretne wskazówki, co poprawić w Twoim treningu",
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
    tagline: ["Najlepsze efekty daje regularność.", "W pakiecie lub przy stałej współpracy każde spotkanie kosztuje 120 zł."],
    icon: "dumbbell",
    location: "FitLife Zamość, Revia Park",
    badge: "Oszczędzasz 30 zł na treningu",
    featured: true,
    features: [
      "Regularne treningi 1:1 (60 min) w stałych terminach",
      "Plan ułożony pod Twój cel, czas i ewentualne kontuzje",
      "Stała kontrola techniki i progresu siłowego na sali",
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
    tagline: ["Trenujesz na swojej siłowni lub w domu, a ja prowadzę Cię krok po kroku.", "Żadnych gotowców z szuflady – pełna kontrola w aplikacji."],
    icon: "devices",
    vertical: "Z całej Polski",
    features: [
      "Plan treningowy pod sprzęt, którym dysponujesz",
      "Jadłospis z listą zakupów i wymianą posiłków jednym kliknięciem",
      "Pełny dostęp do aplikacji BodyProject",
      "Cotygodniowa analiza raportów, zdjęć i obwodów",
      "Bieżące korekty planu i kalorii",
      "Stały kontakt ze mną",
    ],
    price: "349 zł",
    priceUnit: "/ miesiąc",
    priceNote: "",
    cta: "Zapytaj o prowadzenie online",
    formValue: "Prowadzenie online",
  },
];

export const steps = [
  {
    "number": "01",
    "title": "Napisz do mnie",
    "text": "Daj znać, jaki masz cel i czy miałeś już styczność z treningiem. Możesz wypełnić formularz poniżej, zadzwonić albo napisać wiadomość na Instagramie."
  },
  {
    "number": "02",
    "title": "Krótka rozmowa na start",
    "text": "Omawiamy Twój grafik, obecny sposób jedzenia oraz ewentualne kontuzje czy ograniczenia zdrowotne. Na tej podstawie wybieramy najlepszy model działania."
  },
  {
    "number": "03",
    "title": "Pierwszy trening i start planu",
    "text": "Na sali sprawdzamy Twoją mobilność, technikę i dobieramy bezpieczne ciężary. Jeśli wybierasz opcję online – dostajesz dostęp do aplikacji BodyProject, w której czeka na Ciebie gotowy plan."
  },
  {
    "number": "04",
    "title": "Kontrola efektów i korekty",
    "text": "W trakcie współpracy na bieżąco monitorujemy Twoją siłę, obwody i samopoczucie. Gdy ciało adaptuje się do wysiłku, wprowadzamy zmiany, żeby progres nie stawał w miejscu."
  }
];

export const offerIntro = [
  "Masz dwie opcje:",
  "trenujemy razem 1:1 albo działamy online, jeśli wolisz ćwiczyć samodzielnie według mojego planu w aplikacji."
];

export const bodyproject = {
  title: ["Twój trening,", "dieta i postępy", "w jednym miejscu"],
  note: "Z aplikacji możesz korzystać samodzielnie lub w ramach pełnego prowadzenia ze mną.",
  text: "Stworzyłem BodyProject specjalnie dla moich podopiecznych, żeby zastąpić niewygodne tabelki w Excelu i pliki PDF. Na zakupach w minutę sprawdzisz, co wrzucić do koszyka na cały tydzień, a na siłowni od razu widzisz, jakim ciężarem pracowałeś na ostatnim treningu.",
  features: [
    ["Jadłospis", "Wymieniasz posiłki jednym kliknięciem na inne z podobną kalorycznością i korzystasz z automatycznej listy zakupów."],
    ["Trening", "Masz pod ręką cały plan, odhaczasz serie, zapisujesz ciężary oraz liczbę powtórzeń."],
    ["Pomiary", "Śledzisz na wykresach wagę, obwody i porównujesz zdjęcia sylwetki z kolejnych tygodni."],
    ["Kontakt ze mną", "Wysyłasz cotygodniowe raporty bezpośrednio w aplikacji, a ja na ich podstawie koryguję Twój plan."],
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
    "a": "Oczywiście. Większość moich podopiecznych zaczynała od zera. Pokażę Ci, jak bezpiecznie wykonywać ćwiczenia i dobierać ciężar. Na początku wszystko robimy w spokojnym tempie, bez żadnej presji."
  },
  {
    "q": "Jak wygląda pierwszy trening personalny?",
    "a": "Zaczynamy od krótkiej rozmowy o Twoim celu, dotychczasowej aktywności i ewentualnych kontuzjach. Potem przechodzimy na salę – sprawdzam Twoją mobilność, technikę podstawowych ruchów i dobieram odpowiednie obciążenia."
  },
  {
    "q": "Czy mogę trenować po kontuzji lub przy bólu odcinka lędźwiowego?",
    "a": "To zależy od przyczyny dolegliwości. Jeśli uraz jest świeży, ból jest ostry lub nie masz diagnozy, najpierw skonsultuj się z lekarzem albo fizjoterapeutą. Gdy dostaniesz zielone światło na trening, dobiorę ćwiczenia pod zalecenia specjalisty – zaczniemy od bezpiecznych ruchów i stopniowo wzmocnimy gorset mięśniowy. W przypadku przewlekłych przeciążeń odpowiedni trening zazwyczaj wyraźnie zmniejsza ból na co dzień."
  },
  {
    "q": "Czy prowadzisz również kobiety?",
    "a": "Tak, pracuję zarówno z kobietami, jak i z mężczyznami. W sekcji metamorfoz możesz zobaczyć m.in. efekty Weroniki, Patrycji i Pauliny."
  },
  {
    "q": "Ile razy w tygodniu trzeba trenować?",
    "a": "Na start w zupełności wystarczą 2 lub 3 treningi w tygodniu. Dopasujemy częstotliwość do Twojego celu, aktualnej kondycji oraz czasu, jaki realnie masz na trening i regenerację."
  },
  {
    "q": "Czy muszę rezygnować z ulubionych produktów?",
    "a": "Nie. Nie stosuję restrykcyjnych diet opartych na samym kurczaku i ryżu. Ustalamy, co lubisz jeść, i wplatamy te produkty w Twój bilans kaloryczny. Dodatkowo w aplikacji BodyProject możesz wymieniać posiłki jednym kliknięciem."
  },
  {
    "q": "Czy mogę trenować w domu?",
    "a": "Tak. W ramach współpracy online układam plan pod sprzęt, który masz w domu – nawet jeśli to tylko mata i para hantli. W ten sposób trenowała Patrycja, która schudła u mnie 10 kg."
  },
  {
    "q": "Jak wygląda prowadzenie online?",
    "a": "Na start wypełniasz ankietę w aplikacji BodyProject. Na jej podstawie powstaje jadłospis dopasowany do Ciebie, a ja układam indywidualny plan treningowy. Co tydzień analizuję Twój raport, odpowiadam na pytania i na bieżąco koryguję plan oraz kalorie."
  },
  {
    "q": "Gdzie odbywają się treningi personalne?",
    "a": "Spotykamy się w siłowni FitLife w Zamościu (Revia Park, ul. Lubelska 40)."
  },
  {
    "q": "Ile kosztuje współpraca?",
    "a": "Pojedynczy trening personalny kosztuje 150 zł. Przy stałej współpracy lub w pakiecie cena spada do 120 zł za spotkanie. Każdy trening trwa 60 minut. Prowadzenie online to koszt 349 zł miesięcznie."
  },
  {
    "q": "Czy mogę przełożyć lub odwołać trening?",
    "a": "Tak. Jeśli zgłosisz to co najmniej 24 godziny przed treningiem, bezpłatnie zmienimy termin lub odwołamy spotkanie. Poniżej 24 godzin trening można bezpłatnie przełożyć wyłącznie na kolejny dzień kalendarzowy (w miarę wolnych miejsc w grafiku). Późniejsze odwołanie, przełożenie na inny termin lub nieobecność traktuję jako zrealizowany trening (pełna opłata lub odpis z pakietu). Poważne sytuacje losowe zawsze rozpatruję indywidualnie."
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
