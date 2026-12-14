# Styl strony kacpercholodowski.pl – wytyczne do przeniesienia na kalendarz

Ten plik opisuje wygląd strony trenera, żeby kalendarz (moj-kalendarz) i strona rezerwacji
wyglądały tak samo. Pełny kod strony jest w tym archiwum (Next.js + Tailwind CSS 4).
Najważniejsze pliki: `src/app/globals.css` (kolory, przyciski, pola formularzy)
i `src/components/*` (wygląd sekcji).

## Kolory

| Nazwa | Kolor | Do czego |
|---|---|---|
| ink | `#0a0e1c` | tło strony (prawie czarny granat) |
| graphite | `#111833` | tło kart i paneli |
| graphite-2 | `#18214a` | tło kart przy najechaniu, obramowania jaśniejsze |
| navy | `#121c5c` | ciemny niebieski akcent tła |
| forest | `#2d4fd1` | główny niebieski (wyróżniona karta, przyciski) |
| przycisk główny | `#3d5ef0` | przycisk „Wyślij”, „Rozpocznij współpracę” |
| sage | `#a9beff` | jasny błękitny akcent: zaznaczenia, aktywne elementy, wyróżnione słowa w nagłówkach |
| bone | `#f3f5fb` | tekst główny na ciemnym tle |
| muted | `#a3afd6` | tekst pomocniczy |
| stone | `#8a93b0` | tekst najmniej ważny |

Obramowania: biały/bone z przezroczystością 8–15% (`rgba(243,245,251,0.1)`).
Błędy w formularzach: `#e6a796`.

## Czcionki (Google Fonts, z polskimi znakami – latin-ext)

- **Unbounded** (500–800) – nagłówki, liczby, ceny. Ciasne odstępy liter: `letter-spacing: -0.035em`.
- **Manrope** (400–700) – cały pozostały tekst.
- Etykiety nad nagłówkami („02 / WSPÓŁPRACA”): Manrope 700, ok. 11 px, WIELKIE LITERY, `letter-spacing: 0.28em`, kolor sage.

## Przyciski

- Wysokość ok. 56 px (mniejsze 40–44 px), zaokrąglenie **5 px** (prawie kanciaste), pogrubiony tekst 14–15 px.
- Ikona strzałki ↗ po prawej, przy najechaniu obraca się o 45°.
- Przy najechaniu tło „wypełnia się” od dołu (animacja 0,55 s).
- Główny: tło `#3d5ef0`, biały tekst, niebieska poświata (`box-shadow: 0 12px 30px -12px rgba(61,94,240,.7)`).
- Drugorzędny: przezroczysty, obramowanie 1 px jasne 30%, przy najechaniu wypełnia się kolorem sage.

## Karty i panele

- Tło graphite `#111833`, obramowanie 1 px jasne 10%, zaokrąglenie 8 px, padding 28–32 px.
- Wyróżniona karta: tło forest `#2d4fd1`, biały tekst.
- Przy najechaniu karta unosi się o 6 px.

## Pola formularzy

- Prostokątne pola z obramowaniem 1 px (jasne 15%), tło jasne 3%, zaokrąglenie 5 px, wysokość ok. 56 px.
- Fokus: obramowanie sage `#a9beff`.
- Wybór opcji (np. godziny) jako „chipy”: małe prostokąty, zaznaczony ma tło sage i ciemny tekst.

## Charakter

- Ciemny granat, dużo powietrza, duże pogrubione nagłówki z ostatnim słowem w kolorze sage.
- Mało zaokrągleń, żadnych gradientów tęczowych ani emoji w interfejsie.
- Animacje spokojne: wejście od dołu z wygaszeniem (0,6–1 s, krzywa `cubic-bezier(0.22,1,0.36,1)`),
  wyłączane przy systemowym „ogranicz ruch”.
- Język prosty, w pierwszej osobie trenera, bez marketingowych haseł.

## Ważne dla kalendarza

- Zachować działanie: logowanie, rezerwacje przez indywidualne linki (`/r#kod`), zasady
  odwoływania (bezpłatnie do 20:00 dnia poprzedniego), polityka bezpieczeństwa (CSP w `public/_headers`).
- Jeśli kalendarz ma ładować czcionki z Google Fonts, trzeba dopisać `https://fonts.googleapis.com`
  i `https://fonts.gstatic.com` do CSP – albo (lepiej) wgrać pliki czcionek do folderu `public`.
