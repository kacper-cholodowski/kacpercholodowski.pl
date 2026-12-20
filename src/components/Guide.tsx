import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { images, site, plans, transformations } from "@/content/site";
import { guides } from "@/content/guides";
import Gallery from "./Gallery";

export function guideMetadata(i: number): Metadata {
  const g = guides[i];
  const titles: Record<string, string> = {
    "trener-personalny-zamosc": "FitLife Zamość – dojazd i zapisy na trening",
    "prowadzenie-online": "Prowadzenie online – trening i żywienie",
    "o-mnie": "O mnie – trener personalny w Zamościu",
    "blog": "Poradnik treningowy – trening siłowy i technika",
  };
  const title = (titles[g.slug] ?? g.title) + " | " + site.name;
  const url = site.url + "/" + g.slug + "/";
  const picture = site.url + images[g.image].src;
  return { title: { absolute: title }, description: g.description, alternates: { canonical: url },
    openGraph: { type: g.slug.startsWith("blog/") ? "article" : "website", locale: "pl_PL", siteName: site.name, url, title, description: g.description, images: [picture] },
    twitter: { card: "summary_large_image", title, description: g.description, images: [picture] } };
}

const MONTHS = ["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
const plDate = (d: string) => { const [y, m, day] = d.split("-").map(Number); return `${day} ${MONTHS[m - 1]} ${y}`; };

export default function Guide({ index }: { index: number }) {
  const g = guides[index], photo = images[g.image];
  const date = g.date ?? "2026-12-14";
  const articles = guides.filter(x => x.slug.startsWith("blog/")).sort((a, b) => (b.date ?? "2026-12-14").localeCompare(a.date ?? "2026-12-14"));
  const url = site.url + "/" + g.slug + "/";
  const article = g.slug.startsWith("blog/");
  const trail = [{ name: site.name, item: site.url + "/" }, ...(article ? [{ name: "Poradnik", item: site.url + "/blog/" }] : []), { name: g.title, item: url }];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: trail.map((e,i) => ({ "@type":"ListItem", position:i+1, ...e })) },
    { "@type": article ? "BlogPosting" : "WebPage", "@id":url+"#page", isPartOf:{"@id":site.url+"/#website"}, url, name:g.title, description:g.description, inLanguage:"pl-PL", image:site.url+photo.src,
      ...(article ? { headline:g.title, datePublished:date, author:{"@type":"Person", "@id":site.url+"/#kacper", name:site.name, url:site.url+"/o-mnie/"} } : {}) }
  ] };
  return <main id="main" className="bg-ink text-bone">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <article id="top">
      <header className="container-x grid gap-10 pb-16 pt-32 sm:pt-40 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <div className="mb-7 flex flex-wrap gap-3 text-sm text-sage"><a href="/">Strona główna</a><span>/</span>{article ? <a href="/blog/">Poradnik</a> : <span>{g.label}</span>}</div>
          <h1 className="text-balance text-[clamp(2.5rem,7vw,5.75rem)] leading-[1.03] tracking-[.018em] [font-family:var(--font-bebas)]">{g.title}</h1>
          {article && <p className="mt-5 text-sm text-sage"><a href="/o-mnie/">{site.name}</a> · {plDate(date)}</p>}
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone/85">{g.lead}</p>
          {!article && g.slug !== "blog" && <a className="btn btn-sage mt-8" href="/#kontakt">Zapytaj o współpracę <ArrowUpRight size={18}/></a>}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[5/4]">
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[50%_30%]" />
        </div>
      </header>
      {g.slug === "metamorfozy" && <div className="container-x pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{transformations.filter(t=>t.published && t.name).map(t=>
          <figure key={t.name}><div className="flex gap-1">{[t.before,t.after].map(img=><div key={img.src} className="relative w-1/2" style={{aspectRatio:t.ratio}}><Image src={img.src} alt={img.alt} fill className="object-contain" sizes="(min-width:1024px) 16vw, 46vw"/></div>)}</div>
            <figcaption className="mt-4"><h2 className="h-section !text-3xl">{t.name} / {t.result}{t.resultDetail && ` ${t.resultDetail}`}{t.duration && ` (${t.duration})`}</h2><p className="mt-2 leading-relaxed text-muted">{t.description}</p></figcaption>
          </figure>)}</div><Gallery /></div>}
      {g.blocks.length > 0 && <div className="bg-bone py-14 text-ink sm:py-20">
        <div className="container-x"><div className="mx-auto max-w-3xl">
          {g.slug==="cennik" && <dl className="mb-12 divide-y divide-sage/25 rounded-lg bg-graphite px-6 text-bone">{plans.map(p=>
            <div className="flex flex-wrap items-baseline justify-between gap-3 py-5" key={p.id}><dt className="font-semibold">{p.id === "personalne" ? "Pojedynczy trening personalny" : p.id === "pakiet" ? "Pakiet lub stała współpraca" : p.title}</dt><dd><strong className="text-2xl text-sage">{p.price}</strong> {p.id === "online" ? p.priceUnit : "/ 60 min"}</dd></div>)}</dl>}
          {g.blocks.map(([heading,body])=><section key={heading} className="mb-10">
            <h2 className="h-section !text-[clamp(1.9rem,4vw,2.7rem)]">{heading}</h2>
            <p className="mt-3 text-lg leading-[1.75]">{body}</p>
          </section>)}
          <div className="flex flex-wrap gap-6 font-semibold text-forest underline underline-offset-4">
            {g.slug==="trener-personalny-zamosc" && <><a href={site.mapsUrl}>Wyznacz trasę do FitLife</a><a href={site.booking}>Kalendarz podopiecznych</a></>}
            {g.slug==="cennik" && <a href="/regulamin/">Zasady rezerwacji i odwołań</a>}
            {["prowadzenie-online","cennik","o-mnie","odchudzanie-zamosc"].includes(g.slug) && <a href={site.social.bodyproject}>Zobacz BodyProject.app</a>}
            <a href={"tel:"+site.phoneIntl}>Zadzwoń · {site.phone}</a>
          </div>
        </div></div>
      </div>}
    </article>
    <section className="container-x py-16">
      <h2 className="eyebrow mb-7 text-sage">{g.slug==="blog"?"Artykuły":"Zobacz również"}</h2>
      <div className={"grid gap-px border border-sage/20 bg-sage/20 "+(g.slug==="blog"?"md:grid-cols-2":"md:grid-cols-3")}>{(g.slug==="blog"?articles:g.related.map(n=>guides[n])).map(p=>
        <a href={"/"+p.slug+"/"} key={p.slug} className="block bg-graphite p-7 transition-colors hover:bg-graphite-2">
          <ArrowUpRight className="mb-6 text-sage"/><h3 className="text-3xl leading-tight [font-family:var(--font-bebas)]">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
        </a>)}</div>
      <a href="/#kontakt" className="btn btn-sage mt-9">Napisz do mnie <ArrowUpRight size={18}/></a>
    </section>
  </main>;
}
