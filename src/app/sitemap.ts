import { guides } from "@/content/guides";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/polityka-prywatnosci/` },
    { url: `${site.url}/regulamin/` },
    ...guides.map(g => ({ url: site.url + "/" + g.slug + "/" })),
  ];
}
