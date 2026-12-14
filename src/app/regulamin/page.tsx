import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Regulamin",
  alternates: { canonical: "/regulamin" },
};

// WZÓR – przed publikacją uzupełnij i skonsultuj treść z prawnikiem.
export default function Page() {
  const l = site.legal;
  return (
    <LegalPage title="Regulamin">
      <section>
        <h2>1. Postanowienia ogólne</h2>
        <p>Regulamin określa zasady korzystania ze strony internetowej oraz świadczenia usług treningu personalnego i prowadzenia online przez {l.companyName}, {l.companyAddress}, NIP {l.nip}.</p>
      </section>
      <section>
        <h2>2. Usługi</h2>
        <ul>
          <li>Treningi personalne prowadzone stacjonarnie w siłowni {site.gym}, {site.gymPlace}, {site.city}.</li>
          <li>Prowadzenie online obejmujące plan treningowy, plan żywieniowy i analizę raportów.</li>
          <li>Dostęp do aplikacji BodyProject – na zasadach opisanych w regulaminie serwisu bodyproject.app.</li>
        </ul>
      </section>
      <section>
        <h2>3. Zawarcie umowy i płatności</h2>
        <p>[uzupełnij: sposób zawarcia umowy, ceny, formy płatności, pakiety treningów, terminy ważności pakietów].</p>
      </section>
      <section>
        <h2>4. Odwoływanie treningów</h2>
        <p>[uzupełnij: ile godzin wcześniej można odwołać trening bez utraty jednostki treningowej].</p>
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
