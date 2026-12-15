export type Guide = {
  slug: string; title: string; label: string; description: string; lead: string;
  blocks: string[][]; related: number[]; image: "hero" | "contact" | "aboutMain" | "aboutSecond";
};

export const guides: Guide[] = [
  {
    "slug": "trener-personalny-zamosc",
    "title": "Trener personalny w Zamościu",
    "label": "Gdzie trenujemy",
    "description": "Treningi z Kacprem Chołodowskim w FitLife w Revia Park. Sprawdź adres, przygotowanie do spotkania i sposób umawiania pierwszego treningu.",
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
    "description": "Trening i odżywianie podczas redukcji. Zobacz, jak Kacper Chołodowski planuje tydzień, korzysta z BodyProject i ocenia postępy podopiecznych.",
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
    "lead": "Zebrałem tu pytania, które warto sobie zadać przed pierwszą wizytą na siłowni albo zmianą sposobu trenowania.",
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
    "description": "Co zabrać do FitLife w Zamościu, o czym powiedzieć trenerowi i co zapisać po pierwszej godzinie na siłowni.",
    "lead": "„Czy przed spotkaniem muszę już umieć ćwiczyć?” Możesz przyjść na pierwszy trening bez znajomości nazw ćwiczeń. Przyda mi się za to informacja, kiedy masz czas i czego chcesz się nauczyć.",
    "blocks": [
      [
        "Przed wyjściem z domu",
        "Przygotuj wygodny strój, buty na zmianę i wodę. Jeśli masz już plan, zrób mu zdjęcie. Możesz też zapisać w telefonie jedno pytanie, na którym szczególnie Ci zależy. Na przykład jak ustawić suwnicę, żeby następnym razem skorzystać z niej bez pomocy."
      ],
      [
        "Pierwsze minuty w FitLife",
        "Rozmawiamy o tym, co robisz w ciągu dnia, czy masz za sobą jakieś treningi i ile czasu możesz przeznaczyć na kolejne. Powiedz mi też o ograniczeniach, które powinniśmy uwzględnić. Jeśli pracujesz na zmiany, możemy porównać dwa różne tygodnie Twojego grafiku."
      ],
      [
        "Czego uczymy się przy maszynie?",
        "Weźmy wiosłowanie na maszynie. Najpierw pokażę Ci regulację siedziska i ustawienie uchwytów. Potem wykonasz próbę z lekkim obciążeniem. Sprawdzimy, jak wygląda ruch w kolejnych powtórzeniach. Na koniec poproszę Cię o samodzielne ustawienie stanowiska. To często moment, w którym pojawiają się najlepsze pytania."
      ],
      [
        "Co zapisać po treningu?",
        "Zanotuj nazwę ćwiczenia, ustawienie maszyny, ciężar i liczbę powtórzeń. Dodaj jedno zdanie o tym, co pomogło Ci wykonać ruch. Po tygodniu taka wskazówka bywa równie przydatna jak sama liczba kilogramów."
      ],
      [
        "Jak umówić spotkanie?",
        "Pierwszy trening w FitLife w Zamościu trwa godzinę i kosztuje 150 zł. W wiadomości wystarczą dwa pasujące Ci terminy i krótka informacja o tym, co chcesz przećwiczyć."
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
    "description": "Jedno spotkanie, stałe treningi w Zamościu czy prowadzenie online? Porównaj trzy sytuacje i koszty przed podjęciem decyzji.",
    "lead": "Wybierając formę współpracy, zacznij od jednego pytania. W którym momencie najczęściej potrzebujesz pomocy? Inaczej pracuję z osobą, która chce sprawdzić jedno ćwiczenie, a inaczej z kimś, kto co tydzień układa trening od początku.",
    "blocks": [
      [
        "Masz plan i wątpliwości przy jednym ćwiczeniu",
        "Jeśli regularnie chodzisz na siłownię, zapisujesz wyniki i wiesz, co robić w kolejnych tygodniach, możliwe, że wystarczy jedno spotkanie. Przynieś swój plan. Powiedz, w którym momencie tracisz pewność ruchu. Podczas godziny pracy możemy przećwiczyć ten fragment i omówić, na co zwracać uwagę później."
      ],
      [
        "Potrzebujesz kogoś obok podczas serii",
        "Kiedy uczysz się obsługi kilku maszyn, każda kolejna regulacja może być zagadką. Przy regularnych spotkaniach obserwuję, jak radzisz sobie z ustawieniem stanowiska, doborem obciążenia i techniką. Z czasem coraz więcej decyzji podejmujesz samodzielnie."
      ],
      [
        "Na sali radzisz sobie dobrze, ale brakuje Ci planu na tydzień",
        "Jeżeli ćwiczysz na własnej siłowni i zależy Ci na regularnej informacji zwrotnej, rozważ prowadzenie online. Zapisujesz treningi i wysyłasz raport. Omawiamy, które ćwiczenia udało się wykonać, co wypadło z grafiku i jak zaplanować kolejny tydzień."
      ],
      [
        "Porównaj koszty i zakres pomocy",
        "Jedna konsultacja treningowa kosztuje 150 zł. Cztery spotkania przy stałej współpracy to 480 zł. Miesiąc prowadzenia online kosztuje 349 zł i obejmuje pracę nad treningiem i jadłospisem. Przy wyborze zdecyduj, czy najbardziej przyda Ci się pomoc na sali, czy omówienie całego tygodnia."
      ],
      [
        "Kiedy zostać przy samodzielnym treningu?",
        "Jeśli potrafisz ułożyć tydzień, znasz ćwiczenia i widzisz postępy, możesz dalej ćwiczyć samodzielnie. Wróć do tego pytania, gdy pojawi się konkretna trudność. Wtedy łatwiej ocenisz, za jaką pomoc warto zapłacić."
      ]
    ],
    "related": [
      1,
      6,
      4
    ],
    "image": "hero"
  }
];
