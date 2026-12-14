"use client";

import { motion } from "motion/react";
import { steps } from "@/content/site";
import SectionHeading from "./SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-bone py-24 text-ink sm:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading id="process-title" index="05" label="Pierwsze kroki" lines={["Jak wygląda", "współpraca?"]} tone="light" size="lg" />

        <ol className="mt-6 grid grid-cols-2 gap-4 lg:gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.number} className="relative">
              {/* Kreska rysowana podczas przewijania */}
              <div className="relative flex items-center">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.18, ease }}
                  className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-forest"
                />
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.18, ease }}
                  className="ml-2 h-px flex-1 origin-left bg-ink/20"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.18, ease }}
              >
                <p className="mt-2 lg:mt-7 font-display text-[0.8rem] font-medium text-ink/55">{s.number}</p>
                <h3 className="mt-1 lg:mt-5 font-display text-[1.05rem] font-bold tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 max-w-[17rem] text-[0.85rem] leading-relaxed text-ink/60">{s.text}</p>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
