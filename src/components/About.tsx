"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { about, images } from "@/content/site";
import CountUp from "./CountUp";
import Photo from "./Photo";
import Reveal from "./Reveal";
import useCompactMotion from "./useCompactMotion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const compact = useCompactMotion();
  const [more, setMore] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const secondY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="o-mnie" aria-labelledby="about-title" className="mobile-about relative overflow-hidden bg-bone pb-10 pt-12 text-ink lg:pt-32 lg:pb-24 lg:pt-36">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div ref={ref} className="relative lg:col-span-5">
          {/* Zdjęcie odsłaniane „kurtyną” od dołu */}
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.3, ease }}
            className="relative aspect-[4/3] w-[82%] lg:aspect-[3/4] overflow-hidden"
          >
            <motion.div style={compact ? undefined : { y: imgY }} className="absolute -inset-y-[8%] inset-x-0">
              <Photo image={images.aboutMain} label="Zdjęcie: zawody" sizes="(min-width: 1024px) 34vw, 82vw" className="h-full w-full" imgClassName="object-[50%_40%]" />
            </motion.div>
          </motion.div>

          {images.aboutSecond?.src && (
            <motion.div
              style={compact ? undefined : { y: secondY }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="absolute -bottom-[6%] right-0 w-[44%] border-[6px] border-bone shadow-[0_30px_60px_-20px_rgba(10,14,28,0.4)]"
            >
              <Photo image={images.aboutSecond} sizes="(min-width: 1024px) 16vw, 44vw" className="aspect-[4/5] w-full" imgClassName="object-[66%_50%]" />
            </motion.div>
          )}
          <motion.div style={compact ? undefined : { y: badgeY }} className="absolute right-0 top-[6%] w-[34%] max-w-[8.5rem]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4, ease }}
              className="aspect-square bg-sage p-4 shadow-[0_30px_60px_-20px_rgba(10,14,28,0.35)] sm:p-5"
            >
              <p className="font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.06em] sm:text-[2.7rem]">
                <CountUp to={9} />
                <span className="ml-1 text-[1.05rem] font-bold tracking-[-0.03em]">lat</span>
              </p>
              <p className="mt-3 text-[0.72rem] leading-snug text-ink/70">treningu siłowego</p>
            </motion.div>
          </motion.div>
          <p className="eyebrow mt-5 max-w-[50%] !text-[0.54rem] leading-relaxed text-ink/45">{about.caption}</p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="eyebrow !text-[0.62rem] text-ink/55"
          >
            02 <span className="mx-1 opacity-60">/</span> {about.label}
          </motion.p>
          <h2 id="about-title" className="mt-5 font-display text-[clamp(1.75rem,4.4vw,3.3rem)] font-extrabold uppercase leading-[1.12] tracking-[-0.045em]">
            {about.name.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.08 * i, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-[1.02rem] leading-[1.8] text-ink/65">
              {about.lead.split("**").map((part, i) =>
                i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : <span key={i}>{part}</span>
              )}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <button
              type="button"
              onClick={() => setMore((v) => !v)}
              aria-expanded={more}
              aria-controls="about-more"
              className="eyebrow mt-3 min-h-11 lg:mt-6 inline-flex items-center gap-2 border-b border-ink/40 pb-1 !text-[0.62rem] text-ink transition-colors hover:border-ink"
            >
              {more ? "Zwiń" : "Czytaj więcej"} <Plus className={`h-3 w-3 transition-transform duration-300 ${more ? "rotate-45" : ""}`} strokeWidth={2.2} aria-hidden />
            </button>
          </Reveal>
          <AnimatePresence initial={false}>
            {more && (
              <motion.div
                id="about-more"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="overflow-hidden"
              >
                <div className="max-w-xl space-y-4 pt-6 text-[0.95rem] leading-[1.8] text-ink/65">
                  {about.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 border-t border-ink/10 pt-5 lg:mt-9 lg:gap-x-8 lg:gap-y-5 lg:pt-8">
            {about.credentials.map((c, i) => (
              <Reveal key={c.title} delay={0.25 + i * 0.05}>
                <dt className="font-display text-[0.92rem] font-bold tracking-[-0.02em] text-ink">{c.title}</dt>
                <dd className="eyebrow mt-1.5 !text-[0.54rem] leading-relaxed text-ink/50">{c.sub}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.5} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#kontakt" className="btn btn-forest">
              Zapytaj o współpracę <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
            <a href="#metamorfozy" className="text-link diag">
              Zobacz metamorfozy <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
