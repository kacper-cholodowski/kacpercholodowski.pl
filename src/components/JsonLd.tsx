import { faq, plans, site } from "@/content/site";

export default function JsonLd() {
  const personId = `${site.url}/#kacper`;
  const businessId = `${site.url}/#business`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.title,
        inLanguage: "pl-PL",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        jobTitle: "Trener personalny",
        description: "Trener personalny i zawodnik Classic Physique z Zamościa. Twórca aplikacji BodyProject.",
        url: site.url,
        image: `${site.url}${site.ogImage}`,
        knowsAbout: ["trening siłowy", "redukcja tkanki tłuszczowej", "budowanie masy mięśniowej", "Classic Physique", "dieta"],
        sameAs: [site.social.instagram, site.social.facebook, site.social.bodyproject],
        worksFor: { "@id": businessId },
      },
      {
        "@type": ["LocalBusiness", "SportsActivityLocation"],
        "@id": businessId,
        name: "Kacper Chołodowski – Trener personalny",
        url: site.url,
        image: `${site.url}${site.ogImage}`,
        description: site.description,
        founder: { "@id": personId },
        ...(site.phone ? { telephone: site.phoneIntl } : {}),
        ...(site.email ? { email: site.email } : {}),
        address: {
          "@type": "PostalAddress",
          ...(site.streetAddress ? { streetAddress: `${site.gym}, ${site.gymPlace}, ${site.streetAddress}` } : {}),
          ...(site.postalCode ? { postalCode: site.postalCode } : {}),
          addressLocality: site.city,
          addressRegion: site.region,
          addressCountry: "PL",
        },
        areaServed: [
          { "@type": "City", name: "Zamość" },
          { "@type": "Country", name: "Polska" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Formy współpracy",
          itemListElement: plans.map((p) => ({
            "@type": "Offer",
            ...(p.price ? { price: p.price.split(" ")[0], priceCurrency: "PLN" } : {}),
            itemOffered: { "@type": "Service", name: p.title, description: [...p.tagline, ...p.features].join(" ") },
          })),
        },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "5", bestRating: "5", reviewCount: site.google.count },
        sameAs: [site.social.instagram, site.social.facebook],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
