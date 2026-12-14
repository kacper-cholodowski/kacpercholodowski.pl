<?php
/**
 * WZÓR. Skopiuj ten plik w menedżerze plików Hostido jako:
 *   domains/kacpercholodowski.pl/kontakt-config.php
 * czyli JEDEN POZIOM NAD folderem public_html (nie do public_html!).
 * Uzupełnij hasło skrzynki. Tego pliku nie wrzucaj na GitHuba.
 */
return [
    'host'     => 'hostXXXXXX.hostido.net.pl',     // serwer poczty – znajdziesz w panelu Hostido / mailu powitalnym
    'port'     => 465,
    'user'     => 'formularz@kacpercholodowski.pl', // skrzynka, z której wysyłane są wiadomości
    'pass'     => 'HASLO_DO_SKRZYNKI',
    'from'     => 'formularz@kacpercholodowski.pl',
    'fromName' => 'Strona kacpercholodowski.pl',
    'to'       => 'trenercholodowski@gmail.com',    // gdzie mają przychodzić zgłoszenia
];
