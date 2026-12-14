"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { faq } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-bone py-24 text-ink sm:py-28 lg:py-32">
      <div className="container-x grid gap-5 lg:gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="faq-title" index="08" label="FAQ" lines={["Najczęstsze", "pytania"]} accentFrom={1} tone="light" />
            <Reveal delay={0.2}>
              <p className="mt-3 lg:mt-7 text-[0.9rem] leading-relaxed text-ink/55">Nie ma tu Twojego pytania?<br />Napisz albo zadzwoń.</p>
              <a href="#kontakt" className="text-link diag mt-3 lg:mt-8">
                Zapytaj mnie bezpośrednio <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="border-t border-ink/12 lg:col-span-7">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b border-ink/12">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-3 min-h-12 py-3 lg:gap-6 lg:py-5 text-left text-[0.92rem] font-semibold transition-colors hover:text-forest"
                  >
                    <span className="transition-transform duration-500 group-hover:translate-x-1">{item.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-500 ${isOpen ? "rotate-180 text-forest" : ""}`} strokeWidth={1.8} aria-hidden />
                  </button>
                </h3>
                {/* Płynne rozwijanie (grid 0fr → 1fr) */}
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[38rem] pb-4 pr-3 lg:pb-6 lg:pr-10 text-[0.88rem] leading-[1.85] text-ink/65">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
