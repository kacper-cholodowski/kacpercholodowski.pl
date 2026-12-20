"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { hero, images } from "@/content/site";
import Photo from "./Photo";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section || (CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: exit-crossing 0% exit-crossing 100%"))) return;

    // Fallback for browsers without scroll-driven CSS animations.
    const portrait = section.querySelector<HTMLElement>(".kc-portrait")!;
    const copy = section.querySelector<HTMLElement>(".kc-copy")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let height = section.offsetHeight;
    let last = -1;
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / (height || 1)));
      if (last === progress) return;
      last = progress;
      portrait.style.transform = "translate3d(0," + progress * 12 + "%,0)";
      copy.style.transform = "translate3d(0," + progress * -7 + "%,0)";
    };
    const schedule = () => {
      if (!frame && !reduce.matches) frame = requestAnimationFrame(update);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = -1;
      portrait.style.removeProperty("transform");
      copy.style.removeProperty("transform");
      schedule();
    };
    const observer = new ResizeObserver(() => {
      height = section.offsetHeight;
      schedule();
    });
    observer.observe(section);
    window.addEventListener("scroll", schedule, { passive: true });
    reduce.addEventListener("change", reset);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      reduce.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="kc-hero relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone"
    >
      <div className="kc-portrait absolute inset-0 -z-10 lg:left-auto lg:w-[58%]">
        <Photo
          image={images.hero}
          label="Zdjęcie główne: Kacper na siłowni / sesja sylwetkowa"
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="h-full w-full"
          imgClassName="object-[50%_29%]"
        />
      </div>
      {/* Wtopienie zdjęcia w tło */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0A0E1C_10%,rgba(10,14,28,0.86)_45%,rgba(10,14,28,0.2)_100%)] lg:bg-[linear-gradient(to_right,#0A0E1C_42%,rgba(10,14,28,0.5)_58%,rgba(10,14,28,0)_78%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <div className="kc-copy container-x flex flex-1 flex-col justify-end pb-32 pt-32 lg:justify-center lg:pb-28 lg:pt-44">
        {/* H1 zawiera frazę „Trener personalny Zamość” (dla Google) – wygląd bez zmian */}
        <h1 id="hero-title" className="font-normal">
          <span className="kc-eyebrow eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 !text-[0.62rem] text-sage">
            <span aria-hidden className="relative mr-1 flex h-1.5 w-1.5">
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
            </span>
            {hero.eyebrow.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="text-bone/35">/ </span>}
                {item}{" "}
              </span>
            ))}
          </span>{" "}
          <span className="kc-name mt-7 block font-display font-normal uppercase leading-[1.02] tracking-[0.015em]">
            <span className="sr-only">– </span>
            {["Kacper", "Chołodowski"].map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.04em]">
                <span
                  className="kc-word block text-[clamp(2.9rem,15.5vw,5.6rem)] sm:text-[clamp(5rem,12vw,6.6rem)] lg:text-[clamp(5.5rem,8.8vw,8.5rem)]"
                >
                  {word}{" "}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div
          className="kc-details max-w-[29rem]"
        >
          <p className="mt-8 text-[1.3rem] font-medium tracking-[-0.02em] sm:text-[1.4rem]">{hero.subtitle}</p>
          <p className="mt-4 text-[0.95rem] leading-[1.85] text-muted">{hero.text}</p>

          <div className="mt-9 flex flex-col items-start gap-6">
            <a href="#kontakt" className="btn btn-sage w-full sm:w-auto sm:min-w-[15rem]">
              Zapytaj o współpracę <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a href="#metamorfozy" className="text-link">
              Zobacz efekty podopiecznych <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      {/* Pasek na dole */}
      <div
          className="container-x absolute inset-x-0 bottom-6 hidden items-center justify-between sm:flex"
      >
        <a href="#dla-kogo" className="group flex items-center gap-4 text-bone/70 transition-colors hover:text-sage">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-bone/25 transition-colors group-hover:border-sage">
            <span className="kc-cue">
              <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
            </span>
          </span>
          <span className="eyebrow !text-[0.58rem]">Dla kogo</span>
        </a>
        <p className="eyebrow hidden !text-[0.56rem] text-bone/45 lg:block">{hero.caption}</p>
        <p className="eyebrow !text-[0.58rem] text-bone/50">01 — KC</p>
      </div>
    </section>
  );
}
