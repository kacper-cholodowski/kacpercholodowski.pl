"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { useInViewOnce } from "./useInViewOnce";

type Props = {
  id?: string;
  index: string;
  label: string;
  lines: string[];
  /** Od której linii nagłówek ma kolor akcentu (np. 1 = druga linia) */
  accentFrom?: number;
  tone?: "dark" | "light";
  className?: string;
  size?: "md" | "lg";
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Numerowana etykieta + nagłówek odsłaniany linia po linii */
export default function SectionHeading({ id, index, label, lines, accentFrom = 99, tone = "dark", className = "", size = "md" }: Props) {
  const accent = tone === "dark" ? "text-sage" : "text-forest/55";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInViewOnce(ref);
  return (
    <div ref={ref} className={className}>
      <motion.p
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.7, ease }}
        className={`eyebrow !text-[0.62rem] ${tone === "dark" ? "text-sage" : "text-ink/55"}`}
      >
        {index} <span className="mx-1 opacity-60">/</span> {label}
      </motion.p>
      <h2 id={id} className={`h-section mt-3 lg:mt-6 ${size === "lg" ? "!text-[clamp(2rem,8vw,3.45rem)] lg:!text-[clamp(3.4rem,6.5vw,5.25rem)]" : ""}`}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className={`mobile-heading-line block ${i >= accentFrom ? accent : ""}`}
              initial={{ y: "108%" }}
              animate={{ y: inView ? "0%" : "108%" }}
              transition={{ duration: 1, delay: 0.08 + i * 0.1, ease }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}
