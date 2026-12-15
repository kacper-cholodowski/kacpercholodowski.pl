import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Informacje o przetwarzaniu danych osobowych na stronie Kacpra Chołodowskiego, formularzu kontaktowym, plikach cookies i prawach użytkowników.",
  openGraph: { title: "Polityka prywatności | Kacper Chołodowski", description: "Informacje o przetwarzaniu danych osobowych na stronie Kacpra Chołodowskiego, formularzu kontaktowym, plikach cookies i prawach użytkowników.", url: "/polityka-prywatnosci/", locale: "pl_PL", type: "website" },
  twitter: { card: "summary", title: "Polityka prywatności | Kacper Chołodowski", description: "Informacje o przetwarzaniu danych osobowych na stronie Kacpra Chołodowskiego, formularzu kontaktowym, plikach cookies i prawach użytkowników." },
  alternates: { canonical: "/polityka-prywatnosci/" },
  robots: { index: true, follow: true },
};

export default function Page() {
  const l = site.legal;
  return (
    <LegalPage title="Polityka prywatności">
      <section>
        <h2>1. Administrator danych</h2>
        <p>
          Administratorem Twoich danych osobowych jest {l.companyName}, {l.companyAddress}, NIP {l.nip}, REGON {l.regon}. W sprawach danych
          osobowych możesz pisać na adres: {l.contactEmail}.
        </p>
      </section>
      <section>
        <h2>2. Jakie dane i w jakim celu</h2>
        <p>Przez formularz kontaktowy przetwarzam dane, które podajesz w wiadomości: imię, adres e-mail, numer telefonu (opcjonalnie), cel i preferowaną formę współpracy oraz treść wiadomości. Wykorzystuję je wyłącznie po to, żeby odpowiedzieć na Twoją wiadomość i przygotować propozycję współpracy.</p>
      </section>
      <section>
        <h2>3. Podstawa prawna</h2>
        <ul>
          <li>art. 6 ust. 1 lit. a RODO – Twoja zgoda wyrażona w formularzu,</li>
          <li>art. 6 ust. 1 lit. b RODO – działania przed zawarciem umowy, o które prosisz,</li>
          <li>art. 6 ust. 1 lit. f RODO – prowadzenie korespondencji i ewentualne dochodzenie roszczeń.</li>
        </ul>
      </section>
      <section>
        <h2>4. Odbiorcy danych</h2>
        <p>Dane mogą być powierzane dostawcy hostingu strony i poczty e-mail (Hostido), który przechowuje je na serwerach w Polsce. Wiadomości z formularza trafiają na moją skrzynkę e-mail.</p>
      </section>
      <section>
        <h2>5. Okres przechowywania</h2>
        <p>Wiadomości przechowuję przez czas potrzebny do prowadzenia korespondencji, a następnie nie dłużej niż 12 miesięcy, chyba że rozpoczniemy współpracę.</p>
      </section>
      <section>
        <h2>6. Twoje prawa</h2>
        <p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, wniesienia sprzeciwu oraz cofnięcia zgody w dowolnym momencie. Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.</p>
      </section>
      <section>
        <h2>7. Pliki cookies</h2>
        <p>Strona nie używa plików cookies analitycznych ani marketingowych. Jeśli zostaną dodane, ta polityka zostanie zaktualizowana.</p>
      </section>
    </LegalPage>
  );
}
