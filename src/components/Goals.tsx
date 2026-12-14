import { goals } from "@/content/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function Goals() {
  return (
    <section id="dla-kogo" aria-labelledby="goals-title" className="bg-ink py-24 text-bone sm:py-32">
      <div className="container-x">
        <SectionHeading id="goals-title" index="01" label="Dla kogo" lines={["W czym mogę", "Ci pomóc?"]} accentFrom={1} size="lg" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {goals.map(([title, description], i) => (
            <Reveal key={title} delay={i * 0.06} className="rounded-lg border border-bone/10 bg-graphite p-7 sm:p-9">
              <h3 className="font-display text-lg font-bold tracking-tight"><span className="mr-3 text-sm text-sage" aria-hidden>0{i+1}</span>{title}</h3>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </div>
        <a className="btn btn-sage mt-9" href="#kontakt">Porozmawiajmy o Twoim celu <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
      </div>
    </section>
  );
}
