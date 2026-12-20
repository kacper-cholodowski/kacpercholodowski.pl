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
      "description": "Postanowienie noworoczne i pierwsze tygodnie na siłowni w Zamościu. Jak zacząć, żeby nie odpuścić w lutym – praktyczne wskazówki trenera.",
      "lead": "W styczniu na siłownię przychodzi najwięcej nowych osób. Większość z nich rezygnuje już w lutym. Zwykle nie brakuje im chęci. Zaczynają za mocno, bez planu i liczą na efekty po dwóch tygodniach. Poniżej piszę, jak zacząć, żeby w marcu nadal chciało Ci się trenować.",
      "blocks": [
        [
          "Najpierw kalendarz, potem karnet",
          "Zanim kupisz karnet, wpisz treningi do kalendarza. Konkretne dni i godziny, tak jak wizytę u lekarza. Na początek wystarczą dwa lub trzy treningi w tygodniu. Jeśli pracujesz na zmiany, planuj treningi od razu, gdy dostaniesz grafik."
        ],
        [
          "Pierwsze dwa tygodnie: technika, nie ciężar",
          "Na początku nie chodzi o to, żeby się zmęczyć. Najpierw naucz się kilku podstawowych ćwiczeń: przysiadu, martwego ciągu na prostych nogach, wyciskania, wiosłowania i noszenia hantli. Dobierz taki ciężar, żeby po serii czuć, że dałbyś radę zrobić jeszcze 2–3 powtórzenia. Zakwasy przez cały tydzień nie znaczą, że trening był dobry."
        ],
        [
          "Prosty plan na start",
          "Najlepiej zacząć od treningu całego ciała 2–3 razy w tygodniu: 5–6 ćwiczeń, każde po 2–3 serie. Taki trening jest krótki i łatwo go zapamiętać, a każda partia mięśni pracuje kilka razy w tygodniu. Podział na „dzień klatki” i „dzień nóg” przyda się później."
        ],
        [
          "Zapisuj każdy trening",
          "Zapisuj ćwiczenie, ciężar i liczbę powtórzeń – w zeszycie albo w aplikacji. Po miesiącu zobaczysz, że podnosisz więcej niż na początku, nawet jeśli w lustrze jeszcze tego nie widać. Nic tak nie motywuje jak takie zapiski."
        ],
        [
          "Kiedy warto iść do trenera?",
          "Jeśli nigdy nie ćwiczyłeś na siłowni, nie wiesz, jak ustawić maszyny, albo masz za sobą kontuzję, zacznij od jednego lub kilku treningów z trenerem. Zaoszczędzisz tygodnie zgadywania. W FitLife w Revia Park pokażę Ci, jak poprawnie robić podstawowe ćwiczenia, i ułożę plan, który potem zrobisz sam."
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
      "description": "Dwa, trzy czy pięć treningów w tygodniu? Ile razy ćwiczyć na siłowni, żeby schudnąć albo zbudować mięśnie – i dlaczego regularność jest ważniejsza niż intensywność.",
      "lead": "To pytanie słyszę na prawie każdej pierwszej rozmowie. Krótka odpowiedź: tyle, ile dasz radę utrzymać przez kolejne miesiące. Dokładna liczba zależy od Twojego celu, doświadczenia i tego, ile masz czasu w tygodniu.",
      "blocks": [
        [
          "Początkujący: 2–3 treningi",
          "Jeśli dopiero zaczynasz, dwa lub trzy treningi całego ciała w tygodniu w zupełności wystarczą, żeby siła i sylwetka szły do przodu. Między treningami zrób co najmniej dzień przerwy – mięśnie odpoczywają i rosną właśnie wtedy, a nie na siłowni."
        ],
        [
          "Średniozaawansowani: 3–4 treningi",
          "Kiedy znasz już technikę, a ciężary rosną, możesz trenować 3–4 razy w tygodniu, np. osobno górę i dół ciała. Zrobisz wtedy więcej serii na każdą partię, a trening nie będzie trwał dwóch godzin."
        ],
        [
          "Ile trenować, gdy chcesz schudnąć",
          "Przy odchudzaniu najważniejsze jest jedzenie. Trening siłowy pomaga zachować mięśnie i sprawia, że sylwetka wygląda lepiej. Do tego dochodzi ruch w ciągu dnia: spacery, schody zamiast windy, kroki. Pięć ciężkich treningów przy byle jakim jedzeniu da mniej niż trzy dobre treningi i poukładana dieta."
        ],
        [
          "Lepiej mniej, ale regularnie",
          "Trzy treningi w tygodniu przez pół roku dadzą Ci dużo więcej niż sześć treningów przez trzy tygodnie, a potem miesiąc przerwy. Jeśli masz gorszy tydzień, zrób chociaż jeden krótszy trening. Nie odpuszczaj całkiem – ciągłość jest ważniejsza niż idealny plan."
        ],
        [
          "Jak dobrać plan do siebie",
          "Na pierwszym spotkaniu w FitLife w Zamościu sprawdzamy, ile dni w tygodniu naprawdę możesz trenować. Pod to układam plan, a nie odwrotnie. Jeśli mieszkasz poza Zamościem, prowadzę Cię tak samo online, w aplikacji BodyProject."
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
      "description": "Kilka dni świątecznego jedzenia i przerwa od treningów. Jak wrócić do formy po świętach bez głodówek i „detoksów” – wskazówki trenera personalnego z Zamościa.",
      "lead": "Po świętach waga często pokazuje 1–2 kg więcej, a trening idzie ciężej niż przed przerwą. To normalne. W dużej części to woda i jedzenie, które jeszcze masz w brzuchu, a nie tłuszcz. Najgorsze, co możesz teraz zrobić, to głodówka i trening codziennie. Lepiej wrócić do formy spokojnie.",
      "blocks": [
        [
          "Nie panikuj, gdy stajesz na wagę",
          "Wyższa waga zaraz po świętach to głównie efekt soli, słodyczy i większych porcji. Gdy wrócisz do normalnego jedzenia, większość tej różnicy zniknie sama w ciągu kilku dni do dwóch tygodni. Waż się rano, po toalecie, i patrz na średnią z całego tygodnia, a nie na jeden pomiar."
        ],
        [
          "Wróć do normalnego jedzenia",
          "Zamiast „detoksów” i soków wróć do regularnych posiłków: białko, warzywa i tyle węglowodanów, ile potrzebujesz przy swoim ruchu. Pij więcej wody. Słodycze, które zostały po świętach, najlepiej schowaj albo oddaj."
        ],
        [
          "Pierwszy tydzień trenuj lżej",
          "Po przerwie weź ciężary o 10–20% mniejsze niż przed świętami i zrób trochę mniej serii. Po tygodniu lub dwóch wrócisz do swoich wyników. Unikniesz też mocnych zakwasów, które zniechęcają na starcie."
        ],
        [
          "Więcej ruchu poza siłownią",
          "Codzienny spacer to najprostszy sposób, żeby spalać więcej bez dokładania treningów. Ustal sobie liczbę kroków na dzień, którą dasz radę robić, i trzymaj się jej przez cały styczeń. Często daje to więcej niż dodatkowy trening."
        ],
        [
          "Plan na nowy rok",
          "Jeśli chcesz, żeby to nie był tylko dwutygodniowy zryw, umów się na trening w FitLife w Zamościu albo wybierz prowadzenie online. Ustalimy cel na najbliższe miesiące i plan, który zmieści się w Twoim grafiku."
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
      "description": "Przykładowy plan na siłownię dla początkujących: trening całego ciała 3 razy w tygodniu. Ćwiczenia, serie i jak zwiększać ciężar przez pierwszy miesiąc.",
      "lead": "Poniżej znajdziesz prosty plan, od którego możesz zacząć sam. Są w nim dwa treningi całego ciała – A i B. Robisz je na zmianę trzy razy w tygodniu, np. w poniedziałek, środę i piątek. To plan ogólny. Jeśli masz kontuzję, problemy zdrowotne albo nie jesteś pewny techniki, pokaż go najpierw trenerowi.",
      "blocks": [
        [
          "Trening A",
          "Przysiad z hantlą trzymaną przy klatce, wyciskanie hantli na ławce, wiosłowanie na maszynie albo hantlą, wypychanie nóg na suwnicy i plank. Każde ćwiczenie: 3 serie po 8–12 powtórzeń. Plank: 3 razy po 20–30 sekund. Przerwy między seriami: około 1,5–2 minuty."
        ],
        [
          "Trening B",
          "Martwy ciąg na prostych nogach z hantlami, ściąganie drążka do klatki na wyciągu, wyciskanie hantli nad głowę na siedząco, wykroki w miejscu i spacer z hantlami (spacer farmera). Serie i powtórzenia jak w treningu A. Spacer farmera rób na odcinku około 20–30 metrów."
        ],
        [
          "Jak to rozpisać na tydzień",
          "W pierwszym tygodniu robisz A, B, A. W drugim B, A, B – i tak dalej. Każda partia mięśni pracuje kilka razy w tygodniu, a jeden trening z rozgrzewką trwa około 45–60 minut."
        ],
        [
          "Jak zwiększać ciężar",
          "Gdy w danym ćwiczeniu zrobisz 12 powtórzeń we wszystkich seriach i technika jest dobra, na następnym treningu weź trochę większy ciężar. W tygodniach 1–2 skup się na technice, w tygodniach 3–4 stopniowo dokładaj ciężaru. Zapisuj każdy trening."
        ],
        [
          "Rozgrzewka i bezpieczeństwo",
          "Przed treningiem zrób 5–10 minut lekkiego cardio, potem 1–2 lekkie serie pierwszego ćwiczenia. Jeśli jakieś ćwiczenie boli (chodzi o ból, a nie zmęczenie mięśni), przerwij je i sprawdź technikę. Chcesz, żebym zobaczył, jak ćwiczysz? Wystarczy jeden trening personalny w FitLife w Zamościu."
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
