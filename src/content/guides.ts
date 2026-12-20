export type Guide = {
  slug: string; title: string; label: string; description: string; lead: string;
  blocks: string[][]; related: number[]; image: "hero" | "contact" | "aboutMain" | "aboutSecond";
  /** Data publikacji artykułu (RRRR-MM-DD) */
  date?: string;
};

export const guides: Guide[] = [
  {
    "slug": "trener-personalny-zamosc",
    "title": "Trener personalny w Zamościu",
    "label": "Gdzie trenujemy",
    "description": "FitLife, Revia Park, ul. Lubelska 40 w Zamościu. Sprawdź dojazd do klubu, przygotowanie do pierwszego treningu i zasady rezerwacji kolejnych spotkań.",
    "lead": "Treningi stacjonarne prowadzę w klubie FitLife w Revia Park przy ul. Lubelskiej 40 w Zamościu. Termin pierwszego spotkania ustalamy bezpośrednio – wystarczy, że w wiadomości wskażesz dni oraz przedziały godzinowe, które najlepiej pasują do Twojego harmonogramu.",
    "blocks": [
      [
        "Pierwsza wizyta w FitLife",
        "Jeżeli nie miałeś wcześniej styczności z siłownią, poinformuj mnie o tym przy zapisie. Na trening należy zabrać strój sportowy, obuwie na zmianę oraz wodę."
      ],
      [
        "Jak zaplanować dogodną godzinę?",
        "Wybierz porę dnia, w której możesz przeznaczyć pełną godzinę na jednostkę treningową, doliczając około 15–20 minut na dojazd i przygotowanie w szatni. W przypadku pracy zmianowej prześlij swój przykładowy grafik – dopasujemy terminy do Twojej dyspozycyjności."
      ],
      [
        "Rezerwacja kolejnych spotkań",
        "Na następne jednostki treningowe zapisujesz się samodzielnie za pośrednictwem kalendarza online dla podopiecznych. Jeżeli umawiasz się na pojedynczą konsultację techniczną, podaj w pierwszej wiadomości nazwy konkretnych ćwiczeń, które chcesz poddać analizie."
      ]
    ],
    "related": [
      1,
      4,
      9
    ],
    "image": "aboutSecond"
  },
  {
    "slug": "treningi-personalne",
    "title": "Treningi personalne w Zamościu",
    "label": "Treningi 1 na 1",
    "description": "Jak wygląda 60 minut z trenerem w FitLife? Poznaj różnice między konsultacją techniki a regularnymi treningami personalnymi w Zamościu.",
    "lead": "Możesz zgłosić się z gotowym planem i konkretnym zagadnieniem technicznym albo rozpocząć treningi od podstaw w ramach regularnej współpracy. Każda jednostka treningowa trwa 60 minut.",
    "blocks": [
      [
        "Konsultacja techniczna (pojedyncze spotkanie)",
        "Jeśli chcesz zweryfikować technikę konkretnego ćwiczenia, na przykład przysiadu, rozpoczynamy od oceny Twojego obecnego wzorca ruchowego. Analizuję ustawienie stóp, tor ruchu oraz dobór obciążenia. Po wprowadzeniu korekt wykonujemy kolejne serie próbne, aby utrwalić prawidłowy ruch."
      ],
      [
        "Regularna współpraca 1:1",
        "Jeżeli zależy Ci na systematycznym progresie i stałej kontroli techniki, rekomenduję regularne treningi. Dokumentuję Twoje obciążenia i liczbę powtórzeń, a na kolejnych spotkaniach weryfikujemy postępy oraz decydujemy o zwiększeniu bodźca treningowego."
      ],
      [
        "Jak przygotować się do konsultacji?",
        "Jeśli trenujesz samodzielnie, zabierz ze sobą zapis ostatnich jednostek treningowych. Wystarczy notatka z nazwami ćwiczeń, liczbą serii oraz stosowanymi ciężarami – pozwoli to sprawnie ocenić dotychczasową pracę."
      ]
    ],
    "related": [
      4,
      9,
      10
    ],
    "image": "aboutSecond"
  },
  {
    "slug": "odchudzanie-zamosc",
    "title": "Redukcja tkanki tłuszczowej w Zamościu",
    "label": "Redukcja",
    "description": "Redukcja tkanki tłuszczowej w Zamościu. Zobacz, jak łączę trening siłowy i jadłospis w BodyProject z pracą zmianową i jak mierzymy efekty współpracy.",
    "lead": "Planowanie redukcji rozpoczynam od analizy Twojego trybu dnia. Ustalamy, o której godzinie spożywasz pierwszy posiłek, jak wygląda Twój grafik pracy oraz ile czasu możesz przeznaczyć na przygotowanie jedzenia. Skuteczny plan żywieniowy musi być dopasowany do Twoich realnych możliwości.",
    "blocks": [
      [
        "Żywienie dopasowane do rytmu pracy",
        "Jeżeli jesz w miejscu pracy, dobieramy posiłki odpowiednie do warunków, którymi dysponujesz (np. brak możliwości podgrzania dania lub krótka przerwa). W aplikacji BodyProject masz możliwość wymiany posiłku na inny o zbliżonej wartości odżywczej oraz dostęp do automatycznej listy zakupów."
      ],
      [
        "Monitorowanie postępów",
        "Podczas współpracy analizujemy pomiary obwodów, masę ciała, wyniki siłowe oraz regenerację. Równie istotna jest informacja zwrotna dotycząca realizacji założeń – jeśli konkretny dzień treningowy regularnie koliduje z Twoimi obowiązkami, modyfikujemy harmonogram."
      ],
      [
        "Przykłady z praktyki trenerskiej",
        "Weronika zredukowała masę ciała o 7 kg oraz zmniejszyła obwód pasa o 14 cm przy intensywnym trybie pracy. Patrycja osiągnęła spadek masy ciała o 10 kg, trenując wyłącznie w warunkach domowych. Tempo zmian jest kwestią indywidualną – na pierwszej konsultacji określamy mierzalne wskaźniki Twoich postępów."
      ]
    ],
    "related": [
      5,
      6,
      4
    ],
    "image": "contact"
  },
  {
    "slug": "trening-dla-kobiet",
    "title": "Trening dla kobiet w Zamościu",
    "label": "Trening dla kobiet",
    "description": "Pierwsze treningi siłowe w FitLife w Zamościu, nauka techniki i powrót po przerwie. Zobacz, jak możesz przygotować się do zajęć.",
    "lead": "Jeśli chcesz trenować samodzielnie, ale brakuje Ci pewności w obsłudze sprzętu i doborze ćwiczeń, podczas wspólnych treningów wypracujemy kompletny plan, który następnie zrealizujesz bez pomocy trenera.",
    "blocks": [
      [
        "Swoboda na sali treningowej",
        "Podczas zajęć omawiamy prawidłową regulację maszyn oraz dobór alternatywnych ćwiczeń na wypadek, gdy dane stanowisko jest zajęte. Zapisujemy ustawienia sprzętu oraz obciążenia robocze, dzięki czemu każda kolejna sesja przebiega sprawnie."
      ],
      [
        "Plan dopasowany do celu sylwetkowego",
        "W zależności od Twoich priorytetów dobieramy odpowiednie narzędzia treningowe. Jeśli celem jest rozwój mięśni pośladkowych, koncentrujemy się na prawidłowej mechanice wyprostu biodra i stopniowej progresji obciążenia. Jeżeli pracujemy nad pierwszym samodzielnym podciągnięciem, wdrażamy plan oparty na kontrolowanym zmniejszaniu asysty."
      ],
      [
        "Powrót do aktywności po przerwie",
        "Jeśli wracasz do treningów po dłuższej nieobecności, analizujemy Twoje wcześniejsze doświadczenia oraz aktualne możliwości organizmu, aby bezpiecznie odbudować sprawność i siłę."
      ]
    ],
    "related": [
      9,
      1,
      5
    ],
    "image": "aboutSecond"
  },
  {
    "slug": "cennik",
    "title": "Cennik treningów personalnych w Zamościu",
    "label": "Cennik",
    "description": "Trening personalny w Zamościu kosztuje 150 zł za 60 minut. W pakiecie lub przy stałej współpracy 120 zł za spotkanie. Online 349 zł miesięcznie.",
    "lead": "Zarówno pojedyncza konsultacja, jak i treningi w pakiecie trwają 60 minut. Przy stałej współpracy lub zakupie pakietu koszt jednej jednostki jest niższy o 30 zł.",
    "blocks": [
      [
        "Przykładowy koszt miesięczny",
        "Przy jednym treningu w tygodniu (4 spotkania w miesiącu) koszt opieki trenerskiej wynosi 480 zł. Przy dwóch treningach w tygodniu (8 spotkań) – 960 zł. Częstotliwość spotkań ustalamy indywidualnie. Cena obejmuje usługę trenerską; wstęp do klubu FitLife wymaga posiadania własnego karnetu lub karty sportowej."
      ],
      [
        "Zakres prowadzenia online",
        "W ramach opłaty miesięcznej (349 zł) otrzymujesz indywidualny plan treningowy, plan żywieniowy w aplikacji BodyProject oraz moją cotygodniową analizę raportów. Samodzielny dostęp do aplikacji bez opieki trenerskiej rozliczany jest według osobnego cennika na stronie BodyProject.app."
      ],
      [
        "Warunki organizacyjne",
        "Przed rozpoczęciem współpracy ustalamy liczbę spotkań, stałe terminy oraz formę płatności. Zasady odwoływania i przekładania treningów określa regulamin."
      ]
    ],
    "related": [
      0,
      6,
      1
    ],
    "image": "contact"
  },
  {
    "slug": "metamorfozy",
    "title": "Metamorfozy podopiecznych",
    "label": "Metamorfozy",
    "description": "Zdjęcia przed i po oraz wyniki podopiecznych Kacpra Chołodowskiego. Treningi w Zamościu i współpraca online.",
    "lead": "Poniżej znajdują się rezultaty osób, z którymi współpracowałem. Każdy z podopiecznych rozpoczynał z innym poziomem wytrenowania, trybem pracy i celem sylwetkowym. Przedstawione efekty dotyczą wyłącznie zaprezentowanych osób i są wynikiem indywidualnej pracy.",
    "blocks": [],
    "related": [
      2,
      3,
      6
    ],
    "image": "hero"
  },
  {
    "slug": "prowadzenie-online",
    "title": "Prowadzenie online",
    "label": "Prowadzenie online",
    "description": "Indywidualny plan treningowy, jadłospis w BodyProject i cotygodniowy kontakt z Kacprem Chołodowskim. Sprawdź, jak wygląda prowadzenie online.",
    "lead": "Trenujesz w domu lub na wybranej siłowni według mojego planu, a co tydzień poddajemy analizie Twoje raporty. Cały proces współpracy prowadzony jest w aplikacji BodyProject.",
    "blocks": [
      [
        "Rozpoczęcie współpracy",
        "Na wstępie wypełniasz szczegółową ankietę dotyczącą celu, dyspozycyjności oraz dostępnego sprzętu. Jeśli trenujesz w domu i dysponujesz wyłącznie hantlami, określasz ich wagę oraz możliwość regulacji – na tej podstawie dobieram odpowiednie warianty ćwiczeń."
      ],
      [
        "Przebieg tygodnia treningowego",
        "W aplikacji masz dostęp do planu żywieniowego z funkcją wymiany posiłków oraz automatycznej listy zakupów. Przed każdą serią możesz sprawdzić swoje wyniki z poprzedniej jednostki, a po jej zakończeniu zapisujesz aktualny ciężar i liczbę powtórzeń."
      ],
      [
        "Analiza cotygodniowych raportów",
        "Raz w tygodniu weryfikuję Twoje pomiary antropometryczne, zdjęcia sylwetki, progres siłowy oraz stopień realizacji planu. W odpowiedzi otrzymujesz podsumowanie oraz ewentualne korekty treningu i podaży kalorycznej. W razie pytań pozostajemy w stałym kontakcie przez aplikację."
      ]
    ],
    "related": [
      4,
      10,
      5
    ],
    "image": "contact"
  },
  {
    "slug": "o-mnie",
    "title": "Kacper Chołodowski",
    "label": "O mnie",
    "description": "Poznaj Kacpra Chołodowskiego, trenera z FitLife w Zamościu, zawodnika Classic Physique i twórcę aplikacji BodyProject.",
    "lead": "Posiadam 9-letnie doświadczenie, jestem czynnym zawodnikiem w kategorii Classic Physique. Na co dzień prowadzę treningi personalne w klubie FitLife w Zamościu oraz współpracuję z podopiecznymi online.",
    "blocks": [
      [
        "Doświadczenie startowe w pracy z podopiecznymi",
        "Przygotowania do zawodów nauczyły mnie konsekwencji oraz analitycznego podejścia do oceny postępów. Pojedyncze wahanie masy ciała czy słabsza dyspozycja dnia nie są podstawą do pochopnych zmian. Każda decyzja dotycząca modyfikacji planu wynika z analizy wyników z dłuższego okresu."
      ],
      [
        "Edukacja i samodzielność podopiecznego",
        "Moim celem jest przekazanie Ci wiedzy, która pozwoli na świadomy i samodzielny trening. Wyjaśniam celowość poszczególnych ćwiczeń, zasady doboru obciążenia oraz kryteria jego zwiększania."
      ],
      [
        "Aplikacja BodyProject",
        "Stworzyłem BodyProject, aby uporządkować proces treningowy i żywieniowy moich podopiecznych. W jednym narzędziu znajdują się plan treningowy z historią wyników, jadłospis oraz dziennik pomiarów."
      ]
    ],
    "related": [
      5,
      0,
      6
    ],
    "image": "aboutMain"
  },
  {
    "slug": "blog",
    "title": "Poradnik treningowy",
    "label": "Poradnik",
    "description": "Kacper Chołodowski odpowiada na pytania o pierwszy trening w Zamościu, współpracę z trenerem i samodzielne ćwiczenia.",
    "lead": "Zebrałem tutaj odpowiedzi na najczęstsze pytania osób przygotowujących się do pierwszego treningu personalnego lub planujących zmianę dotychczasowego systemu pracy na siłowni.",
    "blocks": [],
    "related": [
      9,
      10,
      4
    ],
    "image": "aboutSecond"
  },
  {
    "slug": "blog/pierwszy-trening-personalny",
    "title": "Jak wygląda pierwszy trening personalny?",
    "label": "Pierwszy trening",
    "description": "Co zabrać do klubu FitLife w Zamościu, jakie informacje przekazać trenerowi przed rozpoczęciem współpracy oraz co warto zanotować po pierwszej jednostce treningowej.",
    "lead": "„Czy przed pierwszym spotkaniem muszę posiadać podstawową wiedzę treningową?” Nie ma takiej potrzeby. Możesz rozpocząć współpracę bez znajomości nazw ćwiczeń czy obsługi maszyn. Na start potrzebuję jedynie informacji o Twojej dyspozycyjności czasowej oraz celu, jaki chcesz osiągnąć.",
    "blocks": [
      [
        "Przygotowanie do wizyty",
        "Zabierz ze sobą wygodny strój sportowy, czyste obuwie na zmianę oraz wodę. Jeżeli korzystasz obecnie z planu treningowego, warto mieć go zapisanego w telefonie. Możesz również przygotować jedno konkretne zagadnienie techniczne, które chcesz omówić w pierwszej kolejności – na przykład prawidłowe ustawienie suwnicy lub tor ruchu w wyciskaniu."
      ],
      [
        "Wywiad wstępny w FitLife",
        "Spotkanie rozpoczynamy od krótkiej rozmowy dotyczącej Twojego trybu dnia, dotychczasowej aktywności fizycznej oraz ewentualnych przebytych urazów. Na tej podstawie określamy bezpieczny punkt wyjścia. Jeżeli pracujesz w systemie zmianowym, analizujemy Twój grafik, aby zaplanować realną częstotliwość treningów."
      ],
      [
        "Praca przy stanowisku treningowym",
        "Na przykładzie konkretnego ćwiczenia, takiego jak wiosłowanie na maszynie, omawiamy prawidłową regulację siedziska oraz ustawienie uchwytów. Następnie wykonujesz serię próbną z niewielkim obciążeniem, podczas której weryfikuję tor ruchu i pracę stawów. Na zakończenie samodzielnie konfigurujesz stanowisko, aby utrwalić zdobyte wskazówki."
      ],
      [
        "Dokumentacja po treningu",
        "Po zakończonej jednostce warto zapisać nazwę ćwiczenia, ustawienia maszyny, zastosowane obciążenie oraz liczbę powtórzeń, dodając krótką uwagę techniczną. Tego typu notatki pozwalają zachować ciągłość progresji w kolejnych tygodniach."
      ],
      [
        "Rezerwacja terminu",
        "Pierwszy trening personalny w FitLife w Zamościu trwa 60 minut i kosztuje 150 zł. W celu umówienia spotkania wystarczy przesłać dwa dogodne terminy oraz krótki opis swojego celu."
      ]
    ],
    "related": [
      0,
      4,
      10
    ],
    "image": "aboutSecond"
  },
  {
    "slug": "blog/trener-czy-samodzielnie",
    "title": "Trening z trenerem czy samodzielnie?",
    "label": "Jak wybrać współpracę",
    "description": "Pojedyncza konsultacja, regularne treningi w Zamościu czy prowadzenie online? Porównanie trzech modeli współpracy oraz ich kosztów przed podjęciem decyzji.",
    "lead": "Wybór odpowiedniej formy współpracy warto rozpocząć od określenia momentu, w którym potrzebujesz merytorycznego wsparcia. Innego zakresu pomocy wymaga osoba chcąca zweryfikować technikę jednego ćwiczenia, a innego ktoś, kto potrzebuje kompleksowego zaplanowania całego tygodnia treningowego i żywieniowego.",
    "blocks": [
      [
        "Posiadasz plan, ale masz wątpliwości techniczne",
        "Jeżeli trenujesz regularnie, dokumentujesz swoje wyniki i potrafisz planować kolejne tygodnie, wystarczająca może okazać się pojedyncza konsultacja. Przynieś swój obecny plan i wskaż ćwiczenie, w którym brakuje Ci pewności ruchu. W trakcie 60-minutowego spotkania przeanalizujemy technikę, wprowadzimy korekty i sprawdzimy ich wpływ na pracę mięśni."
      ],
      [
        "Potrzebujesz nadzoru na sali treningowej",
        "Podczas nauki obsługi wielu maszyn i wolnych ciężarów prawidłowa konfiguracja stanowiska oraz dobór obciążeń bywają wyzwaniem. W ramach regularnych spotkań 1:1 na bieżąco kontroluję technikę, rejestruję postępy i decyduję o zwiększeniu obciążenia, stopniowo przygotowując Cię do samodzielnej pracy."
      ],
      [
        "Radzisz sobie na siłowni, ale brakuje Ci struktury i kontroli efektów",
        "Jeśli wykonujesz treningi poprawnie technicznie, lecz potrzebujesz spójnego planu oraz regularnej analizy postępów, optymalnym rozwiązaniem jest prowadzenie online. Swoje treningi i pomiary rejestrujesz w aplikacji BodyProject, a na podstawie cotygodniowych raportów wspólnie korygujemy plan oraz podaż kaloryczną."
      ],
      [
        "Porównanie kosztów i zakresu opieki",
        "Pojedyncza konsultacja treningowa kosztuje 150 zł. Pakiet czterech spotkań w ramach stałej współpracy to wydatek 480 zł (120 zł za jednostkę). Miesięczne prowadzenie online kosztuje 349 zł i obejmuje zarówno plan treningowy, jak i żywieniowy wraz z cotygodniową analizą raportów. Decyzja zależy od tego, czy potrzebujesz bezpośredniej korekty na sali, czy kompleksowego nadzoru nad całym procesem."
      ],
      [
        "Kiedy pozostać przy samodzielnym treningu?",
        "Jeżeli potrafisz samodzielnie zaplanować mikrocykl treningowy, znasz poprawną technikę wykonywanych ćwiczeń i notujesz systematyczny progres, możesz z powodzeniem kontynuować pracę bez wsparcia trenera. Konsultacja będzie zasadna w momencie pojawienia się stagnacji lub nowych celów sylwetkowych."
      ]
    ],
    "related": [
      1,
      6,
      4
    ],
    "image": "hero"
  },
{
    "slug": "blog/jak-zaczac-chodzic-na-silownie",
    "title": "Jak zacząć chodzić na siłownię od stycznia?",
    "label": "Start na siłowni",
    "description": "Noworoczne postanowienie i pierwsze wejście na siłownię w Zamościu. Jak zaplanować pierwsze tygodnie, żeby nie skończyć w lutym – praktyczne wskazówki trenera.",
    "lead": "Styczeń to miesiąc, w którym na siłowniach w Zamościu pojawia się najwięcej nowych osób – i ten, po którym najwięcej z nich rezygnuje. Zwykle nie z braku chęci, tylko dlatego, że zaczynają za mocno, bez planu i z oczekiwaniem efektów po dwóch tygodniach. Poniżej opisuję, jak wejść w trening tak, żeby w marcu dalej Ci się chciało.",
    "blocks": [
      [
        "Zacznij od kalendarza, nie od karnetu",
        "Zanim kupisz karnet, wpisz do kalendarza konkretne dni i godziny treningów – tak samo jak wizytę u lekarza czy spotkanie w pracy. Na początek wystarczą dwa lub trzy stałe terminy w tygodniu. Jeśli pracujesz na zmiany, zaplanuj treningi tydzień do przodu, od razu po otrzymaniu grafiku."
      ],
      [
        "Pierwsze dwa tygodnie: technika zamiast ciężaru",
        "Na starcie Twoim celem nie jest zmęczenie się do upadku, tylko nauczenie się kilku podstawowych ruchów: przysiadu, zawiasu biodrowego, wyciskania, przyciągania i noszenia ciężaru. Wybierz obciążenie, z którym spokojnie zrobisz o 2–3 powtórzenia więcej, niż masz w planie. Zakwasy przez cały tydzień nie są miarą dobrego treningu."
      ],
      [
        "Prosty plan na początek",
        "Najlepiej sprawdza się trening całego ciała 2–3 razy w tygodniu: 5–6 ćwiczeń, po 2–3 serie każde. Taki układ jest krótki, łatwy do zapamiętania i pozwala ćwiczyć każdą partię kilka razy w tygodniu. Dzielenie treningu na „dzień klatki” i „dzień nóg” zostaw na później."
      ],
      [
        "Notuj każdy trening",
        "Zapisuj ćwiczenie, obciążenie i liczbę powtórzeń – w notatniku albo w aplikacji. Po miesiącu zobaczysz czarno na białym, że podnosisz więcej niż na początku, nawet jeśli w lustrze zmiany są jeszcze niewielkie. To właśnie te zapiski najbardziej motywują do dalszej pracy."
      ],
      [
        "Kiedy warto skorzystać z trenera?",
        "Jeśli nigdy nie ćwiczyłeś na siłowni, nie wiesz, jak ustawić maszyny, albo masz za sobą kontuzję, jeden lub kilka treningów personalnych na starcie oszczędzi Ci tygodni zgadywania. W FitLife w Revia Park pokażę Ci technikę podstawowych ćwiczeń i ułożę plan, który będziesz w stanie realizować samodzielnie."
      ]
    ],
    "related": [
      14,
      12,
      1
    ],
    "image": "hero",
    "date": "2026-12-20"
  },
  {
    "slug": "blog/ile-razy-w-tygodniu-trenowac",
    "title": "Ile razy w tygodniu trenować, żeby widzieć efekty?",
    "label": "Częstotliwość treningów",
    "description": "Dwa, trzy czy pięć treningów tygodniowo? Ile razy w tygodniu ćwiczyć na siłowni, żeby schudnąć lub zbudować mięśnie – i dlaczego regularność wygrywa z intensywnością.",
    "lead": "To jedno z pytań, które słyszę najczęściej przy pierwszej rozmowie. Krótka odpowiedź brzmi: tyle, ile jesteś w stanie utrzymać przez kolejne miesiące. Dłuższa zależy od Twojego celu, doświadczenia i tego, ile czasu realnie masz w tygodniu.",
    "blocks": [
      [
        "Dla początkujących: 2–3 treningi",
        "Jeśli dopiero zaczynasz, dwa lub trzy treningi całego ciała w tygodniu w zupełności wystarczą, żeby zobaczyć poprawę siły i sylwetki. Między treningami zostaw przynajmniej jeden dzień przerwy – mięśnie rosną i regenerują się właśnie wtedy, a nie w trakcie ćwiczeń."
      ],
      [
        "Dla średniozaawansowanych: 3–4 treningi",
        "Gdy technika jest już opanowana, a ciężary rosną, możesz przejść na 3–4 jednostki w tygodniu, np. w podziale na górę i dół ciała. Pozwala to wykonać więcej serii na daną partię mięśniową bez wydłużania pojedynczego treningu do dwóch godzin."
      ],
      [
        "Redukcja a liczba treningów",
        "Przy odchudzaniu o efekcie decyduje przede wszystkim sposób odżywiania, a trening siłowy pomaga zachować mięśnie i poprawia wygląd sylwetki. Do tego codzienna aktywność – spacery, schody zamiast windy, liczba kroków. Pięć ciężkich treningów przy chaotycznym jedzeniu da mniej niż trzy dobre treningi i uporządkowana dieta."
      ],
      [
        "Lepiej mniej, ale regularnie",
        "Trzy treningi w tygodniu przez pół roku dadzą Ci znacznie więcej niż sześć treningów przez trzy tygodnie i miesiąc przerwy. Jeśli masz gorszy tydzień, zrób chociaż jeden krótszy trening zamiast odpuszczać całkowicie – ciągłość jest ważniejsza niż idealny plan."
      ],
      [
        "Jak dopasować plan do siebie?",
        "Na pierwszym spotkaniu w FitLife w Zamościu ustalamy, ile dni w tygodniu realnie możesz poświęcić na trening, i do tego dobieram plan – a nie odwrotnie. Jeśli trenujesz poza Zamościem, ten sam proces prowadzę online w aplikacji BodyProject."
      ]
    ],
    "related": [
      11,
      10,
      6
    ],
    "image": "aboutMain",
    "date": "2026-12-20"
  },
  {
    "slug": "blog/powrot-do-formy-po-swietach",
    "title": "Powrót do formy po świętach – od czego zacząć?",
    "label": "Po świętach",
    "description": "Kilka dni świątecznego jedzenia i przerwa od treningów. Jak bez głodówek i „detoksów” wrócić do formy po świętach – wskazówki trenera personalnego z Zamościa.",
    "lead": "Po świętach waga często pokazuje 1–2 kg więcej, a trening idzie ciężej niż przed przerwą. To normalne i w dużej części jest to woda oraz zawartość przewodu pokarmowego, a nie tkanka tłuszczowa. Najgorsze, co możesz zrobić, to rzucić się na głodówkę i codzienne treningi. Oto spokojniejszy i skuteczniejszy plan.",
    "blocks": [
      [
        "Nie panikuj na wadze",
        "Wyższy wynik zaraz po świętach to głównie efekt większej ilości soli, węglowodanów i jedzenia w żołądku. Jeśli od razu wrócisz do normalnego jedzenia, większa część tej różnicy zniknie sama w ciągu kilku do kilkunastu dni. Waż się rano, po toalecie, i patrz na średnią z tygodnia, a nie na pojedynczy pomiar."
      ],
      [
        "Wróć do zwykłego jedzenia, nie do diety-cud",
        "Zamiast „detoksów” i soków wróć do regularnych posiłków z dobrym źródłem białka, warzywami i węglowodanami dopasowanymi do aktywności. Pij więcej wody i ogranicz słodycze, które zostały po świętach – najlepiej po prostu nie trzymaj ich na widoku."
      ],
      [
        "Pierwszy tydzień treningów lżej",
        "Po przerwie zacznij od obciążeń o około 10–20% mniejszych niż przed świętami i zrób trochę mniej serii. Już po tygodniu–dwóch wrócisz do swoich wyników, a unikniesz przeciążenia i bolesnych zakwasów, które zniechęcają na starcie."
      ],
      [
        "Ruch poza siłownią",
        "Codzienne spacery to najprostszy sposób, żeby zwiększyć wydatek energetyczny bez obciążania organizmu. Postaw sobie realny cel kroków na dzień i trzymaj się go przez cały styczeń – to często daje więcej niż dodatkowy trening."
      ],
      [
        "Plan na nowy rok",
        "Jeśli chcesz, żeby powrót do formy był czymś więcej niż zrywem na dwa tygodnie, umów się na trening w FitLife w Zamościu albo wybierz prowadzenie online. Ustalimy cel na najbliższe miesiące i plan, który zmieści się w Twoim grafiku."
      ]
    ],
    "related": [
      11,
      2,
      6
    ],
    "image": "contact",
    "date": "2026-12-20"
  },
  {
    "slug": "blog/plan-treningowy-dla-poczatkujacych",
    "title": "Plan treningowy dla początkujących – pierwsze 4 tygodnie",
    "label": "Plan na start",
    "description": "Przykładowy plan treningowy na siłownię dla początkujących: trening całego ciała 3 razy w tygodniu, ćwiczenia, serie i progresja na pierwszy miesiąc.",
    "lead": "Poniżej znajdziesz prosty plan, od którego możesz zacząć samodzielnie. To dwa treningi całego ciała – A i B – wykonywane na zmianę trzy razy w tygodniu, np. w poniedziałek, środę i piątek. Plan jest ogólny: jeśli masz kontuzje, choroby lub nie jesteś pewny techniki, skonsultuj go wcześniej z trenerem.",
    "blocks": [
      [
        "Trening A",
        "Przysiad z hantlą przy klatce (goblet), wyciskanie hantli na ławce, wiosłowanie na maszynie lub hantlą, wypychanie nóg na suwnicy, plank. Każde ćwiczenie wykonaj w 3 seriach po 8–12 powtórzeń, a plank w 3 seriach po 20–30 sekund. Przerwy między seriami: około 1,5–2 minuty."
      ],
      [
        "Trening B",
        "Martwy ciąg rumuński z hantlami, ściąganie drążka wyciągu górnego, wyciskanie hantli nad głowę na siedząco, wykroki w miejscu, noszenie hantli (spacer farmera). Serie i powtórzenia jak w treningu A; spacer farmera wykonuj na odcinku około 20–30 metrów."
      ],
      [
        "Jak rozpisać tydzień?",
        "W pierwszym tygodniu robisz A–B–A, w drugim B–A–B i tak dalej. Dzięki temu każdą partię mięśni ćwiczysz kilka razy w tygodniu, a pojedynczy trening trwa około 45–60 minut razem z rozgrzewką."
      ],
      [
        "Progresja przez 4 tygodnie",
        "Gdy w danym ćwiczeniu zrobisz we wszystkich seriach górną granicę powtórzeń (12) z dobrą techniką, na kolejnym treningu zwiększ ciężar o najmniejszy możliwy krok. W tygodniach 1–2 skup się na technice, w tygodniach 3–4 na stopniowym dokładaniu obciążenia. Każdy trening zapisuj."
      ],
      [
        "Rozgrzewka i bezpieczeństwo",
        "Przed treningiem zrób 5–10 minut lekkiego cardio, a potem 1–2 lekkie serie pierwszego ćwiczenia. Jeśli któryś ruch powoduje ból (a nie zwykłe zmęczenie mięśni), przerwij go i skonsultuj technikę. Jeżeli chcesz, żebym sprawdził Twoje wykonanie, wystarczy jeden trening personalny w FitLife w Zamościu."
      ]
    ],
    "related": [
      11,
      9,
      1
    ],
    "image": "aboutSecond",
    "date": "2026-12-20"
  }
];
