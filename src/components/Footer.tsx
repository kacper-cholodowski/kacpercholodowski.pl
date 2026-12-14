import { guides } from "@/content/guides";
import { ArrowUpRight } from "lucide-react";
import { nav, site, sectionHref } from "@/content/site";
import Brand from "./Brand";

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [
    ...nav.map((l) => ({ ...l, href: sectionHref(l.href), ext: false })),
    { href: site.booking, label: "Rezerwacja dla podopiecznych", ext: false },
    { href: site.social.instagram, label: "Instagram", ext: true },
    { href: site.social.facebook, label: "Facebook", ext: true },
    { href: site.social.bodyproject, label: "BodyProject.app", ext: true },
  ];
  return (
    <footer className="border-t border-bone/[0.08] bg-ink pb-24 pt-8 lg:pt-16 text-bone lg:pb-10">
      <div className="container-x">
        <div className="flex flex-col gap-4 lg:gap-10 sm:flex-row sm:items-center sm:justify-between">
          <a href={sectionHref("#top")} aria-label="Kacper Chołodowski – na górę strony"><Brand /></a>
          <p className="text-[0.78rem] leading-relaxed text-muted">Trener personalny w Zamościu<br />{site.gym} · {site.gymPlace}, ul. {site.streetAddress}</p>
          <a href={sectionHref("#top")} className="eyebrow group flex items-center gap-3 !text-[0.6rem] hover:text-sage">
            Wróć na górę <ArrowUpRight className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.8} />
          </a>
        </div>

        <address className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-base not-italic text-sage">
          <a href={`tel:${site.phoneIntl}`}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Jak dojechać do FitLife?</a>
        </address>
        <nav aria-label="Usługi i poradnik" className="mt-5 grid grid-cols-2 gap-3 border-y border-bone/10 py-4 lg:mt-10 lg:gap-4 lg:py-8 text-bone md:grid-cols-3">
          {guides.filter(g=>!g.slug.includes("/")).map(g=><a key={g.slug} href={"/"+g.slug+"/"} className="hover:text-sage">{g.label}</a>)}
        </nav>
        <nav aria-label="Nawigacja w stopce" className="mt-6 lg:mt-12">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[0.78rem] text-muted">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="transition-colors hover:text-sage">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 flex flex-col gap-4 border-t border-bone/[0.08] pt-7 text-[0.68rem] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Kacper Chołodowski. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="/polityka-prywatnosci/" className="hover:text-bone">Polityka prywatności</a>
            <a href="/regulamin/" className="hover:text-bone">Regulamin</a>
          </div>
          <p className="eyebrow !text-[0.55rem]">FitLife · Revia Park, Zamość</p>
        </div>
      </div>
    </footer>
  );
}
