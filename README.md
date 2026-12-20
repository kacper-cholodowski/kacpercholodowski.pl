# Kacper Chołodowski – strona trenera personalnego

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Lucide · PHP (SMTP) · hosting Hostido

## Uruchomienie lokalnie

```bash
npm install
cp .env.example .env.local   # uzupełnij wartości
npm run dev                  # http://localhost:3000
```

## Gdzie co podmienić

Wszystkie treści, zdjęcia, ceny, metamorfozy i opinie są w **jednym pliku: `src/content/site.ts`**.

| Co | Gdzie w `site.ts` | Pliki |
|---|---|---|
| Zdjęcie główne, O mnie, Kontakt | `images` | `public/images/trener/` |
| Wiersze karty BodyProject | `bodyproject.rows` | – |
| Metamorfozy – suwak przed/po (imię, wynik, czas, opis opcjonalnie) | `transformations` | `public/images/metamorfozy/m*-przed/po.jpg` |
| Metamorfozy – galeria par przed/po | `gallery` | `public/images/metamorfozy/para-XX-przed/po.jpg` |
| Wybrane wyniki (Weronika, Patrycja, Paulina) | `results` | – |
| Pas zdjęć z treningów | `images.band` | `public/images/trener/` |
| Opinie (sekcja pojawi się sama po dodaniu pierwszej) | `testimonials` | `public/images/opinie/` |
| Ceny treningów i prowadzenia online | `plans[].price` (np. `"od 120 zł"`) | – |
| Adres profilu na Facebooku | `site.social.facebook` | – |
| E-mail / telefon widoczny na stronie | `site.email`, `site.phone` | – |
| Dane do polityki prywatności i regulaminu | `site.legal` | – |
| Obrazek do udostępnień (1200×630) | `site.ogImage` | `public/og.jpg` |

Zdjęcia możesz wrzucać jako JPG/PNG. Przy każdym buildzie skrypt `scripts/optimize-images.mjs` robi z nich lżejsze pliki WebP w kilku szerokościach (folder `public/img/`, nie trafia do repozytorium), a przeglądarka pobiera rozmiar dopasowany do ekranu. Pusta ścieżka (`src: ""`) pokazuje placeholder z opisem, co ma się tam znaleźć.

**Zalecane proporcje:** hero – pionowe, min. 1600 px wysokości; O mnie – 4:5 i 3:4; metamorfozy – oba zdjęcia w tych samych proporcjach i kadrze (najlepiej 4:5); ekrany aplikacji – zrzuty z telefonu.

Metamorfozy i opinie publikuj tylko za zgodą podopiecznych. `published: false` ukrywa metamorfozę.

## Animacje

- Hero: zdjęcie odsłaniane od prawej, powolny zoom, paralaksa i wygaszanie tekstu przy przewijaniu, nazwisko wjeżdża linia po linii
- Nagłówki sekcji: odsłanianie linia po linii, numerowane etykiety
- O mnie: zdjęcie odsłaniane „kurtyną”, paralaksa, licznik 0 → 8 lat
- Oferta: karty wjeżdżają kolejno, unoszą się po najechaniu, ikony się obracają
- Jak zaczynamy: oś czasu rysuje się podczas przewijania
- BodyProject: karta 3D reagująca na kursor, delikatnie „pływa”, obracający się okrąg
- Przyciski: wypełnienie od dołu i obrót strzałki; menu chowa się przy przewijaniu w dół
- Wszystko wyłącza się automatycznie, gdy ktoś ma w systemie włączone „ogranicz ruch”

## Hosting: Hostido (strona statyczna + PHP)

Strona budowana jest do zwykłych plików HTML (`npm run build` tworzy folder `out/`).
Na serwer trafia tylko zawartość `out/`. Formularz obsługuje `public/kontakt.php`.

### Jednorazowa konfiguracja

1. **Skrzynka do formularza** – w panelu Hostido (DirectAdmin → E-mail) załóż np. `formularz@kacpercholodowski.pl`.
2. **Plik z hasłem skrzynki** – w menedżerze plików wejdź do `domains/kacpercholodowski.pl/`
   (poziom NAD `public_html`), utwórz plik `kontakt-config.php` i wklej treść z `kontakt-config.example.php`,
   uzupełniając serwer poczty, skrzynkę i hasło. Tego pliku nie ma i nie może być w repozytorium.
3. **Konto FTP** – DirectAdmin → Zarządzanie FTP → nowe konto z katalogiem
   `domains/kacpercholodowski.pl/public_html`.
4. **GitHub** – utwórz prywatne repozytorium, wrzuć projekt, a w Settings → Secrets and variables → Actions
   dodaj trzy sekrety: `FTP_SERVER` (adres serwera z panelu Hostido), `FTP_USERNAME`, `FTP_PASSWORD`.
5. Pierwsza publikacja: Actions → „Publikacja na Hostido” → Run workflow.

### Zmiany na stronie

Każda zmiana zapisana w gałęzi `main` (np. edycja `src/content/site.ts` na GitHubie) sama buduje
stronę i wysyła ją na Hostido w 2–3 minuty. Poprzednie wersje zostają w historii repozytorium.

### Formularz – zabezpieczenia

Walidacja w przeglądarce i na serwerze, ukryte pole na boty, minimalny czas wypełnienia, limit 5 wiadomości / 10 min
z jednego IP, sprawdzanie domeny źródłowej, wysyłka przez uwierzytelniony SMTP (SSL, port 465).
„Odpowiedz” w poczcie trafia od razu do osoby, która napisała.

## SEO

- Meta title i description, Open Graph, Twitter Card, kanoniczny adres
- Dane strukturalne Schema.org: Person, LocalBusiness, oferta usług, FAQPage
- `sitemap.xml` i `robots.txt` generowane automatycznie
- Semantyczny HTML, jeden H1, poprawna hierarchia nagłówków
- Frazy lokalne wplecione w treść naturalnie (Zamość, online, redukcja, masa mięśniowa)
- H1 strony głównej zawiera frazę „Trener personalny Zamość” (wygląd bez zmian)
- Nazwa firmy w danych strukturalnych = nazwa Profilu Firmy w Google („Kacper Chołodowski - Trener Personalny”)
- Daty zmian w `sitemap.xml` (`UPDATED` w `src/app/sitemap.ts`, `date` przy wpisach bloga)
- Karuzela opinii włącza przyciąganie kart (scroll-snap) dopiero po dotknięciu – włączone od razu psuło pomiar LCP w Google PageSpeed
- Stary adres `/trener-personalny-zamosc/` przekierowuje (301) na `/fitlife-zamosc/`

### Nowy wpis na blogu

Dopisz obiekt na końcu `src/content/guides.ts` (ze `slug: "blog/..."` i `date`) i dodaj plik
`src/app/blog/<slug>/page.tsx` jak przy innych wpisach. Lista na `/blog/` i sitemap zaktualizują się same.

Po publikacji: dodaj stronę do Google Search Console (prześlij sitemapę) i podlinkuj ją w profilu Google Firmy, na Instagramie i Facebooku – to dla lokalnego SEO daje najwięcej.

## Do uzupełnienia przed startem

- [x] Zdjęcia trenera i metamorfoz (w `public/images/`; `trener/martwy-ciag.jpg` to zapasowe zdjęcie, nieużywane)
- [ ] Zgoda podopiecznych na publikację każdej metamorfozy (szczególnie zdjęć z widoczną twarzą)
- [ ] Opis przebiegu i czas współpracy przy metamorfozach (opcjonalnie)
- [x] Opinie z Google (15 wybranych, 5,0 ★ z 25)
- [x] Cena treningu personalnego: 120 zł / 60 min (z obecnej strony) – prowadzenie online „po rozmowie”
- [ ] Link do Facebooka
- [ ] Dane firmy w polityce prywatności i regulaminie (to wzory – warto dać je do sprawdzenia prawnikowi)
- [ ] Zmienne środowiskowe PHP (SMTP) i adres domeny
