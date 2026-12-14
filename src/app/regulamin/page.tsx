import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Regulamin",
  alternates: { canonical: "/regulamin" },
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
        <p>Zakres współpracy, cenę i formę płatności ustalamy przed jej rozpoczęciem i potwierdzamy wiadomością e-mail, SMS lub na komunikatorze. Ceny podane na stronie: pojedynczy trening personalny (60 minut) – 149 zł, trening personalny przy stałej współpracy – 120 zł, prowadzenie online w aplikacji BodyProject – 349 zł miesięcznie.</p>
      </section>
      <section>
        <h2>4. Odwoływanie treningów</h2>
        <ul>
          <li>Zapisy na trening są możliwe przed godz. 20:00 dnia poprzedniego.</li>
          <li>Trening można bezpłatnie odwołać przed godz. 20:00 dnia poprzedniego.</li>
          <li>Odwołanie od godz. 20:00 dnia poprzedniego lub nieobecność oznacza, że trening jest płatny w całości: z pakietu odliczany jest jeden trening, a przy płatności po treningu naliczana jest ustalona stawka.</li>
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
