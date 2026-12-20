"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from "lucide-react";
import { site, testimonials, testimonialsEmpty, type Testimonial } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function GoogleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1.1 2.6-2.2 3.4v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z" />
      <path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.4-.4-2.1s.1-1.5.4-2.1V6.9H2C1.3 8.4.9 10.1.9 11.9s.4 3.5 1.1 5l3.7-2.9z" />
      <path fill="#EA4335" d="M12 5.3c1.6 0 3.1.6 4.3 1.7l3.2-3.2C17.5 1.9 15 .9 12 .9 7.6.9 3.8 3.4 2 7l3.7 2.9C6.6 7.3 9.1 5.3 12 5.3z" />
    </svg>
  );
}

function Stars({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <span role="img" className="flex gap-0.5 text-[#f4b740]" aria-label="5 na 5 gwiazdek">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${className} fill-current`} strokeWidth={0} aria-hidden />
      ))}
    </span>
  );
}

function Card({ t }: { t: Testimonial }) {
  const [open, setOpen] = useState(false);
  const long = t.text.length > 240;
  const initials = t.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <figure className="flex h-full flex-col rounded-lg border border-bone/10 bg-graphite p-7 transition-colors duration-500 hover:border-bone/25 sm:p-8">
      <div className="flex items-center justify-between">
        <Stars />
        <Quote className="h-5 w-5 text-sage/70" strokeWidth={1.3} aria-hidden />
      </div>
      <blockquote className={`mt-6 flex-1 text-[0.95rem] leading-[1.75] text-bone/85 ${long && !open ? "line-clamp-6" : ""}`}>{t.text}</blockquote>
      {long && (
        <button type="button" onClick={() => setOpen((v) => !v)} className="mt-3 self-start text-[0.78rem] font-semibold text-sage hover:underline">
          {open ? "Zwiń" : "Czytaj całość"}
        </button>
      )}
      <figcaption className="mt-8 flex items-center gap-3 border-t border-bone/10 pt-5">
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-display text-[0.7rem] font-bold text-sage">{initials}</span>
        <span className="flex-1">
          <span className="block text-[0.9rem] font-semibold">{t.name}</span>
          {t.detail && <span className="block text-[0.75rem] text-muted">{t.detail}</span>}
        </span>
        {t.source === "Google" && (
          <span className="flex items-center gap-1.5 text-[0.65rem] text-muted">
            <GoogleMark className="h-3.5 w-3.5" /> Google
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  // Przyciąganie kart (scroll-snap) włączamy dopiero po pierwszym dotyku/przewinięciu.
  // Włączone od razu sprawia, że Chrome uznaje stronę za przewiniętą i Google nie mierzy LCP.
  const [snap, setSnap] = useState(false);
  const enableSnap = () => setSnap(true);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (testimonials.length === 0) {
    return (
      <section id="opinie" aria-labelledby="t-title" className="grain relative bg-ink py-24 text-bone sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading id="t-title" index="07" label="Opinie" lines={["Co mówią moi", "podopieczni?"]} />
          <Reveal delay={0.2} className="lg:pl-10">
            <Quote className="h-8 w-8 text-sage" strokeWidth={1.2} aria-hidden />
            <p className="mt-5 max-w-md text-[1.35rem] font-medium leading-[1.45] tracking-[-0.02em]">{testimonialsEmpty.quote}</p>
            <p className="mt-5 max-w-sm text-[0.75rem] leading-relaxed text-muted">{testimonialsEmpty.note}</p>
          </Reveal>
        </div>
      </section>
    );
  }

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    setSnap(true);
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: "smooth" });
  };

  return (
    <section id="opinie" aria-labelledby="t-title" className="grain relative overflow-hidden bg-ink py-24 text-bone sm:py-32 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="t-title" index="07" label="Opinie" lines={["Co mówią moi", "podopieczni?"]} accentFrom={1} size="lg" />

          <Reveal delay={0.2}>
            <a href={site.google.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 rounded-lg border border-bone/10 bg-graphite px-6 py-5 transition-colors hover:border-sage/50">
              <GoogleMark className="h-8 w-8" />
              <span>
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.05em]">{site.google.rating}</span>
                  <Stars className="h-4 w-4" />
                </span>
                <span className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-muted group-hover:text-sage">
                  Zobacz opinie w Google ({site.google.count}) <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1}>
        <ul
          ref={track}
          aria-label="Opinie podopiecznych"
          onPointerDown={enableSnap}
          onTouchStart={enableSnap}
          onWheel={enableSnap}
          onFocus={enableSnap}
          className={`no-scrollbar mt-14 flex ${snap ? "snap-x snap-mandatory" : ""} gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:px-8 lg:px-[max(3rem,calc((100vw_-_84rem)/2_+_3rem))]`}
        >
          {testimonials.map((t) => (
            <li key={t.name} className="w-[86%] shrink-0 snap-start sm:w-[24rem]">
              <Card t={t} />
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="container-x mt-8 flex items-center justify-between gap-6">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {Array.from({ length: pages }).map((_, i) => (
            <span key={i} className={`h-[3px] flex-1 max-w-10 rounded-full transition-colors duration-500 ${i === page ? "bg-sage" : "bg-bone/15"}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Poprzednie opinie" className="grid h-12 w-12 place-items-center rounded-[5px] border border-bone/20 transition-colors hover:border-sage hover:bg-sage hover:text-ink">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Następne opinie" className="grid h-12 w-12 place-items-center rounded-[5px] border border-bone/20 transition-colors hover:border-sage hover:bg-sage hover:text-ink">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
