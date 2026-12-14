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
    "lead": "Spotykamy się w FitLife w Revia Park przy ul. Lubelskiej 40 w Zamościu. O pierwszym terminie porozmawiajmy bezpośrednio. Wystarczy, że podasz mi dwa dni i godziny, które Ci odpowiadają.",
    "blocks": [
      [
        "Pierwsza wizyta w FitLife",
        "Jeśli nigdy wcześniej nie było Ci po drodze na siłownię, powiedz mi o tym przy zapisie. Ustalimy, gdzie się spotkamy. Na miejscu pokażę Ci, gdzie są potrzebne nam maszyny i jak je ustawić. Weź strój sportowy, obuwie na zmianę i wodę."
      ],
      [
        "Jak wybrać godzinę?",
        "Sprawdź, kiedy możesz spokojnie przeznaczyć godzinę na ćwiczenia. Do tego dolicz czas na dojazd i przebranie się. Jeśli pracujesz na zmiany, wyślij mi przykładowy grafik. Sprawdzę, które godziny mamy wspólne."
      ],
      [
        "Masz już termin?",
        "Na kolejne spotkania zapisz się w kalendarzu dla podopiecznych. Jeśli interesuje Cię pojedyncza konsultacja techniki, przy pierwszym kontakcie podaj też nazwy ćwiczeń, które chcesz omówić."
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
    "lead": "Możesz przyjść do mnie z gotowym planem i konkretnym pytaniem. Możemy też zacząć od podstaw i spotykać się regularnie. Każdy trening personalny trwa 60 minut.",
    "blocks": [
      [
        "Jedno spotkanie z konkretnym celem",
        "Jeśli chcesz sprawdzić przysiad, zacznijmy od pokazania mi, jak zwykle go wykonujesz. Obejrzymy ustawienie stóp, przebieg ruchu i sposób, w jaki dobierasz ciężar. Po każdej zmianie zrobimy kolejną próbę, żeby sprawdzić, co Ci pomaga."
      ],
      [
        "Kiedy warto spotykać się regularnie?",
        "Jeżeli trudno Ci samodzielnie ocenić, kiedy dołożyć ciężar, przydadzą się kolejne spotkania. Zapisujemy obciążenia i powtórzenia. Na kolejnym treningu wracamy do tych liczb i sprawdzamy, czy technika nadal jest powtarzalna."
      ],
      [
        "Co zabrać na konsultację?",
        "Jeżeli trenujesz samodzielnie, przyda się zapis ostatnich kilku treningów. Nawet prosta notatka w telefonie z nazwami ćwiczeń, seriami i ciężarami ułatwi nam pracę."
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
    "title": "Odchudzanie w Zamościu",
    "label": "Redukcja",
    "description": "Trening i odżywianie podczas redukcji. Zobacz, jak Kacper Chołodowski planuje tydzień, korzysta z BodyProject i ocenia postępy podopiecznych.",
    "lead": "Zanim ustalimy, co zmienić, opowiedz mi o zwykłym dniu pracy. O której jesz pierwszy posiłek? Kiedy najczęściej brakuje Ci czasu na gotowanie? Od tego zaczynam planowanie redukcji.",
    "blocks": [
      [
        "Posiłki na pracujący tydzień",
        "Jeśli obiad jesz w pracy, przy wyborze posiłków uwzględnimy, czy możesz go podgrzać i ile masz czasu na przerwę. W BodyProject możesz zamienić danie i sprawdzić listę produktów przed wyjściem do sklepu."
      ],
      [
        "Co warto zapisywać?",
        "Podczas prowadzenia online w raporcie omawiamy pomiary, treningi i samopoczucie. Napisz też, które elementy planu były trudne do wykonania. Jeśli regularnie wypada Ci trening w piątek, sprawdźmy najpierw, czy inny termin będzie wygodniejszy."
      ],
      [
        "Dwa przykłady z mojej pracy",
        "Weronika schudła 7 kg i zmniejszyła obwód pasa o 14 cm. Patrycja schudła 10 kg, trenując w domu. To indywidualne wyniki. Na pierwszej rozmowie ustalimy, po czym Ty poznasz, że robisz postępy."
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
    "lead": "Chciałabyś ćwiczyć samodzielnie, ale na siłowni wybierasz ciągle te same dwie maszyny? Na wspólnym treningu możemy przejść przez cały zestaw ćwiczeń, który później powtórzysz sama.",
    "blocks": [
      [
        "Kiedy maszyna jest zajęta",
        "Pokażę Ci, jak ustawić sprzęt i co możesz zrobić, gdy akurat ktoś z niego korzysta. Przy każdym ćwiczeniu warto zapisać ustawienia i ciężar, żeby za tydzień łatwiej było zacząć."
      ],
      [
        "Twój cel decyduje o planie",
        "Jeśli zależy Ci na wzmocnieniu pośladków, przyjrzymy się między innymi temu, jak wykonujesz wyprost biodra. Jeśli marzy Ci się pierwsze samodzielne podciągnięcie, zaplanujemy, jak stopniowo zmniejszać potrzebną pomoc."
      ],
      [
        "Po dłuższej przerwie",
        "Możesz zabrać stary plan i powiedzieć mi, które ćwiczenia lubiłaś. Ustalimy, od czego chcesz zacząć teraz i które dni w tygodniu możesz przeznaczyć na siłownię."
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
    "lead": "Pojedynczy trening i spotkanie w pakiecie trwają po 60 minut. Przy stałej współpracy lub w pakiecie oszczędzasz 30 zł na każdym treningu.",
    "blocks": [
      [
        "Ile zapłacisz za miesiąc?",
        "Przy czterech spotkaniach w ramach stałej współpracy koszt treningów wyniesie 480 zł, a przy ośmiu 960 zł. To przykładowe wyliczenia. Liczbę spotkań ustalamy wspólnie."
      ],
      [
        "Opieka online",
        "W cenie prowadzenia online otrzymujesz dostęp do BodyProject, plan treningowy, jadłospis i moją cotygodniową analizę raportu. Samodzielne korzystanie z aplikacji ma osobny cennik na BodyProject.app."
      ],
      [
        "Zanim zarezerwujesz",
        "Przy pierwszym kontakcie ustalimy liczbę spotkań, terminy i sposób płatności. Przed zmianą lub odwołaniem treningu sprawdź aktualne zasady w regulaminie."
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
    "lead": "Zobacz, jak zmieniały się sylwetki moich podopiecznych. Każda osoba zaczynała w innym miejscu. Podane wyniki dotyczą wyłącznie pokazanych osób.",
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
    "title": "Prowadzenie online z Kacprem",
    "label": "Prowadzenie online",
    "description": "Indywidualny plan treningowy, jadłospis w BodyProject i cotygodniowy kontakt z Kacprem Chołodowskim. Sprawdź, jak wygląda prowadzenie online.",
    "lead": "Trenujesz w domu albo na swojej siłowni. Ja układam plan i co tydzień sprawdzam Twój raport. Wszystko, czego potrzebujemy do współpracy, znajdziesz w BodyProject.",
    "blocks": [
      [
        "Od czego zaczynamy?",
        "W ankiecie podajesz cel, dostępny sprzęt i czas na trening. Jeśli masz w domu tylko hantle, napisz mi, ile ważą i czy możesz regulować obciążenie. Dzięki temu dobiorę ćwiczenia, które rzeczywiście wykonasz."
      ],
      [
        "Jak wygląda zwykły dzień?",
        "W aplikacji sprawdzasz jadłospis, wymieniasz posiłki i korzystasz z listy zakupów. Przed kolejną serią możesz podejrzeć wynik z poprzedniego treningu. Po ćwiczeniu zapisujesz obciążenie i powtórzenia."
      ],
      [
        "Co robię po otrzymaniu raportu?",
        "Porównuję Twoje pomiary, wyniki na treningach i to, jak udało Ci się zrealizować plan. W odpowiedzi wyjaśniam, co zostawiamy i dlaczego warto coś zmienić. Jeśli coś jest niejasne, piszesz do mnie w aplikacji."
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
    "lead": "Trenuję siłowo od 9 lat. Startuję w kategorii Classic Physique, a na co dzień prowadzę podopiecznych w FitLife w Zamościu i online.",
    "blocks": [
      [
        "Co zabieram ze sceny na siłownię?",
        "Przygotowania do zawodów nauczyły mnie cierpliwości. Wiem, jak łatwo ocenić kilka tygodni pracy po jednym słabszym treningu. Dlatego zanim wprowadzę zmianę, zaglądam do wcześniejszych zapisów."
      ],
      [
        "Co chcę Ci przekazać?",
        "Zależy mi, żeby po wspólnych treningach było Ci łatwiej ćwiczyć samodzielnie. Tłumaczę, dlaczego wybieramy dane ćwiczenie, po czym poznać dobrze dobrany ciężar i kiedy warto go zwiększyć."
      ],
      [
        "Po co stworzyłem BodyProject?",
        "Chciałem, żeby podopieczni mogli otworzyć telefon przy maszynie i od razu sprawdzić wynik z poprzedniego tygodnia. Dziś w tej samej aplikacji znajdą też jadłospis i pomiary."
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
