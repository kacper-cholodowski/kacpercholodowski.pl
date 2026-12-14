"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { hero, images } from "@/content/site";
import Photo from "./Photo";
import useCompactMotion from "./useCompactMotion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const compact = useCompactMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="mobile-hero grain relative isolate flex min-h-[min(88svh,48rem)] lg:min-h-[100svh] flex-col overflow-hidden bg-ink text-bone"
    >
      {/* Zdjęcie – odsłaniane od prawej, z paralaksą i lekko wygaszonym kolorem */}
      <motion.div
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: "inset(0 0 0 0%)" }}
        transition={{ duration: 1.5, delay: 0.1, ease }}
        className="mobile-hero-photo absolute inset-0 -z-10 lg:left-auto lg:w-[58%]"
      >
        <motion.div style={compact ? undefined : { y: imgY, scale: imgScale }} className="h-full w-full">
          <motion.div
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, delay: 0.1, ease }}
            className="h-full w-full"
          >
            <Photo
              image={images.hero}
              label="Zdjęcie główne: Kacper na siłowni / sesja sylwetkowa"
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-full w-full"
              imgClassName="object-[50%_29%] saturate-[0.9]"
            />
          </motion.div>
        </motion.div>
      </motion.div>
      {/* Wtopienie zdjęcia w tło */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#0A0E1C_10%,rgba(10,14,28,0.86)_45%,rgba(10,14,28,0.2)_100%)] lg:bg-[linear-gradient(to_right,#0A0E1C_42%,rgba(10,14,28,0.5)_58%,rgba(10,14,28,0)_78%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div style={compact ? undefined : { y: textY, opacity: fade }} className="mobile-hero-copy container-x flex flex-1 flex-col justify-end pb-8 pt-28 sm:pb-24 sm:pt-32 lg:justify-center lg:pb-28 lg:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: compact ? 0.25 : 0.8, delay: compact ? 0 : 0.35, ease }}
          className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 !text-[0.62rem] text-sage"
        >
          <span className="relative mr-1 flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
          </span>
          {hero.eyebrow.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="text-bone/35">/</span>}
              {item}
            </span>
          ))}
        </motion.p>

        <h1 id="hero-title" aria-label="Kacper Chołodowski – trener personalny w Zamościu" className="mt-4 lg:mt-7 font-display font-normal uppercase leading-[1.02] tracking-[0.015em]">
          {["Kacper", "Chołodowski"].map((word, i) => (
            <span key={word} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block text-[clamp(1.7rem,7.3vw,3.8rem)] sm:text-[clamp(3rem,7.3vw,5.6rem)] lg:text-[clamp(5.5rem,8.8vw,8.5rem)]"
                initial={{ y: "110%", rotate: 3 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.15, delay: 0.45 + i * 0.13, ease }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: compact ? 0.32 : 0.9, delay: compact ? 0.04 : 0.85, ease }}
          className="max-w-[29rem]"
        >
          <p className="mt-4 lg:mt-8 text-[1.15rem] font-medium tracking-[-0.02em] sm:text-[1.4rem]">{hero.subtitle}</p>
          <p className="mt-2 lg:mt-4 text-[0.95rem] leading-relaxed lg:leading-[1.85] text-muted">{hero.text}</p>

          <div className="mt-5 lg:mt-9 flex flex-col items-start gap-3 lg:gap-6">
            <a href="#kontakt" className="btn btn-sage w-full sm:w-auto sm:min-w-[15rem]">
              Zapytaj o współpracę <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a href="#metamorfozy" className="text-link">
              Zobacz efekty podopiecznych <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Pasek na dole */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="container-x absolute inset-x-0 bottom-6 hidden items-center justify-between lg:flex"
      >
        <a href="#dla-kogo" className="group flex items-center gap-4 text-bone/70 transition-colors hover:text-sage">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-bone/25 transition-colors group-hover:border-sage">
            <motion.span animate={{ y: [-14, 0, 0, 14] }} transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}>
              <ArrowDown className="h-4 w-4" strokeWidth={1.6} />
            </motion.span>
          </span>
          <span className="eyebrow !text-[0.58rem]">Dla kogo</span>
        </a>
        <p className="eyebrow hidden !text-[0.56rem] text-bone/45 lg:block">{hero.caption}</p>
        <p className="eyebrow !text-[0.58rem] text-bone/50">01 — KC</p>
      </motion.div>
    </section>
  );
}
