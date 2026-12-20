import { guides } from "@/content/guides";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** Data ostatniej większej zmiany treści strony – zmień przy aktualizacji tekstów */
const UPDATED = "2026-12-20";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: UPDATED },
    { url: `${site.url}/polityka-prywatnosci/`, lastModified: "2026-12-14" },
    { url: `${site.url}/regulamin/`, lastModified: "2026-12-14" },
    ...guides.map((g) => ({ url: site.url + "/" + g.slug + "/", lastModified: g.date ?? UPDATED })),
  ];
}
