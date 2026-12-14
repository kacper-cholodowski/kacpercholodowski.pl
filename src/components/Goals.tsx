import { goals } from "@/content/site";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function Goals() {
  return (
    <section id="dla-kogo" aria-labelledby="goals-title" className="bg-ink py-10 text-bone lg:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.26em] text-muted [font-family:var(--font-condensed)]">
            <span className="h-px w-9 bg-sage" aria-hidden />Dla kogo
          </p>
          <h2 id="goals-title" className="mt-4 text-balance text-[clamp(2.7rem,7vw,5rem)] leading-[1.05] tracking-[0.025em] [font-family:var(--font-bebas)]">
            W czym mogę Ci pomóc<span className="text-sage">?</span>
          </h2>
        </Reveal>
        <div className="mt-4 lg:mt-8 grid gap-px border border-sage/20 bg-sage/20 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {goals.map(([title, description], i) => (
            <Reveal key={title} delay={i * 0.06} className="group min-w-0 bg-graphite px-4 py-3 lg:px-6 lg:py-7 transition-colors duration-300 hover:bg-graphite-2 sm:py-9 lg:px-5 xl:px-7">
              <span aria-hidden className="hidden lg:block text-[2.75rem] leading-none tracking-wide text-sage/60 transition-colors group-hover:text-sage [font-family:var(--font-bebas)]">0{i + 1}</span>
              <h3 className="mt-0 lg:mt-3 text-[1.35rem] lg:text-[1.75rem] leading-[1.08] tracking-[0.035em] [font-family:var(--font-bebas)] text-balance sm:min-h-[2.16em]">{title}</h3>
              <p className="mt-3 text-base leading-[1.65] text-muted">{description}</p>
            </Reveal>
          ))}
        </div>
        <a className="text-link mt-9 text-sage" href="#kontakt">Porozmawiajmy o Twoim celu <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
      </div>
    </section>
  );
}
