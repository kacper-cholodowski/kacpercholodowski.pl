"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { gallery, results, transformations } from "@/content/site";
import BeforeAfter from "./BeforeAfter";
import Gallery from "./Gallery";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const items = transformations.filter((t) => t.published);
// Wyniki bez zdjęć w suwaku (np. z opinii) – pokazywane pod opisem
const extra = results.filter((r) => !items.some((t) => t.name === r.name));
const ease = [0.22, 1, 0.36, 1] as const;
const nr = (i: number) => String(i + 1).padStart(2, "0");

export default function Results() {
  const [index, setIndex] = useState(0);
  if (items.length === 0 && gallery.length === 0) return null;
  const t = items[index];

  return (
    <section id="metamorfozy" aria-labelledby="results-title" className="grain relative bg-ink py-24 text-bone sm:py-32 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="results-title" index="03" label="Metamorfozy" lines={["Efekty moich", "podopiecznych"]} accentFrom={1} size="lg" />
          <Reveal delay={0.2} className="max-w-sm text-[0.88rem] leading-relaxed text-muted lg:pb-3">
            Każda z tych osób zaczynała z innym doświadczeniem i celem. Zobacz, jak zmieniały się ich sylwetki w trakcie naszej współpracy.
          </Reveal>
        </div>

        {t && (
          <Reveal delay={0.1} className="mt-6 lg:mt-14 grid overflow-hidden rounded-lg border border-bone/[0.07] bg-graphite lg:grid-cols-12">
            {/* Suwak przed / po */}
            <div className="relative flex items-center justify-center bg-[#0c1126] p-3 lg:p-8 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease }}
                  className="w-full"
                >
                  <BeforeAfter before={t.before} after={t.after} name={t.name ?? `Metamorfoza ${nr(index)}`} ratio={t.ratio} />
                </motion.div>
              </AnimatePresence>
              <p className="eyebrow pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 !text-[0.52rem] text-bone/40 sm:block">
                Przesuń, aby porównać
              </p>
            </div>

            {/* Opis + wybór */}
            <div className="flex flex-col gap-4 p-4 lg:gap-10 lg:p-10 lg:col-span-5">
              <div>
                <p className="eyebrow !text-[0.58rem] text-sage">Wybierz osobę</p>
                <div role="tablist" aria-label="Wybierz metamorfozę" className="mt-3 flex flex-wrap gap-2 lg:mt-6">
                  {items.map((item, i) => (
                    <button
                      key={i}
                      role="tab"
                      type="button"
                      aria-selected={i === index}
                      aria-controls="result-panel"
                      onClick={() => setIndex(i)}
                      className={`rounded-[5px] min-h-11 border px-3 py-2 lg:px-4 lg:py-2.5 font-display text-[0.75rem] font-semibold transition-colors duration-300 ${
                        i === index ? "border-sage bg-sage text-ink" : "border-bone/15 text-bone/65 hover:border-bone/40 hover:text-bone"
                      }`}
                    >
                      {item.name ?? nr(i)}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    id="result-panel"
                    role="tabpanel"
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="mt-4 lg:mt-8"
                  >
                    <h3 className="font-display text-[1.5rem] font-bold leading-[1.15] tracking-[-0.035em] sm:text-[1.75rem]">
                      {t.name ?? "Podopieczny"}
                    </h3>
                    {t.result && (
                      <p className="mt-5 font-display text-[clamp(1.55rem,4vw,3rem)] font-extrabold leading-none tracking-[-0.06em] text-sage">
                        {t.result} {t.resultDetail && <span className="text-[1rem] font-semibold tracking-normal text-bone/70">{t.resultDetail}</span>}
                      </p>
                    )}
                    {t.duration && <p className="mt-3 text-[0.85rem] text-muted">Czas współpracy: {t.duration}</p>}
                    <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
                      {t.description ?? "Redukcja tkanki tłuszczowej."}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {extra.length > 0 && (
                <dl className="divide-y divide-bone/10 border-y border-bone/10">
                  {extra.map((r) => (
                    <div key={r.name} className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-[0.85rem] text-bone/70">{r.name} <span className="text-[0.7rem] text-muted">· z opinii Google</span></dt>
                      <dd className="text-right">
                        <span className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-sage">{r.value}</span>
                        {r.detail && <span className="ml-2 text-[0.75rem] text-muted">{r.detail}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <a href="#kontakt" className="btn btn-sage self-start">
                Porozmawiajmy o współpracy <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </Reveal>
        )}

        <Gallery />
        <a href="/metamorfozy/" className="text-link mt-7 text-sage">Porównaj zdjęcia przed i po</a>
        <p className="mt-6 text-xs leading-relaxed text-muted">To indywidualne wyniki podopiecznych. Tempo zmian zależy m.in. od punktu wyjścia, stanu zdrowia i regularności treningów.</p>
      </div>
    </section>
  );
}
