import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Regulamin",
  description: "Zasady współpracy z Kacprem Chołodowskim, rezerwacji treningów personalnych, zmiany terminów, odwoływania spotkań i rozliczeń.",
  openGraph: { title: "Regulamin | Kacper Chołodowski", description: "Zasady współpracy z Kacprem Chołodowskim, rezerwacji treningów personalnych, zmiany terminów, odwoływania spotkań i rozliczeń.", url: "/regulamin/", locale: "pl_PL", type: "website" },
  twitter: { card: "summary", title: "Regulamin | Kacper Chołodowski", description: "Zasady współpracy z Kacprem Chołodowskim, rezerwacji treningów personalnych, zmiany terminów, odwoływania spotkań i rozliczeń." },
  alternates: { canonical: "/regulamin/" },
};

export default function Page() {
  const l = site.legal;
  return (
    <LegalPage title="Regulamin">
      <section>
        <h2>1. Postanowienia ogólne</h2>
        <p>Regulamin określa zasady korzystania ze strony internetowej oraz świadczenia usług treningu personalnego i prowadzenia online przez {l.companyName}, {l.companyAddress}, NIP {l.nip}, REGON {l.regon}.</p>
      </section>
      <section>
        <h2>2. Usługi</h2>
        <ul>
          <li>Treningi personalne prowadzone stacjonarnie w siłowni {site.gym}, {site.gymPlace}, {site.city}.</li>
          <li>Prowadzenie online obejmujące plan treningowy, plan żywieniowy i analizę raportów.</li>
          <li>Prowadzenie online odbywa się w aplikacji BodyProject, na zasadach opisanych w regulaminie serwisu bodyproject.app.</li>
        </ul>
      </section>
      <section>
        <h2>3. Zawarcie umowy i płatności</h2>
        <p>Zakres współpracy, cenę i formę płatności ustalamy przed jej rozpoczęciem i potwierdzamy wiadomością e-mail, SMS lub na komunikatorze. Ceny podane na stronie: pojedynczy trening personalny (60 minut) – 150 zł, trening personalny (60 minut) w pakiecie lub przy stałej współpracy – 120 zł za spotkanie, prowadzenie online w aplikacji BodyProject – 349 zł miesięcznie.</p>
      </section>
      <section>
        <h2>4. Rezerwacja, zmiana terminu i odwoływanie treningów</h2>
        <ul>
          <li>Na trening możesz zapisać się najpóźniej do godz. 20:00 dnia poprzedniego.</li>
          <li>Trening możesz bezpłatnie odwołać lub przełożyć najpóźniej <strong>24 godziny przed jego rozpoczęciem</strong>.</li>
          <li>Jeśli do treningu zostało mniej niż 24 godziny, możesz go bezpłatnie przełożyć wyłącznie na następny dzień kalendarzowy po pierwotnym terminie, o ile są wolne miejsca i zapisy są otwarte.</li>
          <li>Przy odwołaniu lub innej zmianie terminu na mniej niż 24 godziny przed treningiem oraz w przypadku nieobecności obowiązuje pełna opłata za trening lub odliczenie go z pakietu.</li>
          <li>Wyjątek mogą stanowić wyłącznie poważne i uzasadnione sytuacje losowe, takie jak nagła choroba, wypadek lub inne niezależne od Ciebie zdarzenia uniemożliwiające udział w treningu. Każdą taką sytuację rozpatruję indywidualnie.</li>
          <li>Jeżeli trening odwoła trener, klient nie ponosi kosztów.</li>
        </ul>
      </section>
      <section>
        <h2>5. Zdrowie i bezpieczeństwo</h2>
        <p>Przed rozpoczęciem treningów klient informuje trenera o stanie zdrowia, przebytych urazach i przeciwwskazaniach. W razie wątpliwości zalecana jest konsultacja z lekarzem.</p>
      </section>
      <section>
        <h2>6. Reklamacje</h2>
        <p>Reklamacje można zgłaszać na adres {l.contactEmail}. Odpowiedź udzielana jest w ciągu 14 dni.</p>
      </section>
      <section>
        <h2>7. Postanowienia końcowe</h2>
        <p>W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego, w szczególności Kodeksu cywilnego i ustawy o prawach konsumenta.</p>
      </section>
    </LegalPage>
  );
}
