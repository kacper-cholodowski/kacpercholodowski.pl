"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { about, images } from "@/content/site";
import CountUp from "./CountUp";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const secondY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="o-mnie" aria-labelledby="about-title" className="relative overflow-hidden bg-bone pb-20 pt-24 text-ink sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="container-x grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div ref={ref} className="relative lg:col-span-5">
          {/* Zdjęcie odsłaniane „kurtyną” od dołu */}
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            whileInView={{ clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.3, ease }}
            className="relative aspect-[3/4] w-[82%] overflow-hidden"
          >
            <motion.div style={{ y: imgY }} className="absolute -inset-y-[8%] inset-x-0">
              <Photo image={images.aboutMain} label="Zdjęcie: zawody" sizes="(min-width: 1024px) 34vw, 82vw" className="h-full w-full" imgClassName="object-[50%_40%]" />
            </motion.div>
          </motion.div>

          {images.aboutSecond?.src && (
            <motion.div
              style={{ y: secondY }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="absolute -bottom-[6%] right-0 w-[44%] border-[6px] border-bone shadow-[0_30px_60px_-20px_rgba(10,14,28,0.4)]"
            >
              <Photo image={images.aboutSecond} sizes="(min-width: 1024px) 16vw, 44vw" className="aspect-[4/5] w-full" imgClassName="object-[66%_50%]" />
            </motion.div>
          )}
          <motion.div style={{ y: badgeY }} className="absolute right-0 top-[6%] w-[34%] max-w-[8.5rem]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4, ease }}
              className="aspect-square bg-sage p-4 shadow-[0_30px_60px_-20px_rgba(10,14,28,0.35)] sm:p-5"
            >
              <p className="font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.06em] sm:text-[2.7rem]">
                <CountUp to={8} />
                <span className="ml-1 text-[1.05rem] font-bold tracking-[-0.03em]">lat</span>
              </p>
              <p className="mt-3 text-[0.72rem] leading-snug text-ink/70">doświadczenia<br />treningowego</p>
            </motion.div>
          </motion.div>
          <p className="eyebrow mt-5 max-w-[50%] !text-[0.54rem] leading-relaxed text-ink/45">{about.caption}</p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading id="about-title" index="01" label="O mnie" lines={["Trener", "i zawodnik."]} tone="light" size="lg" />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm text-[1.45rem] font-medium leading-[1.35] tracking-[-0.02em]">{about.lead}</p>
          </Reveal>
          <div className="mt-8 space-y-4 text-[0.95rem] leading-[1.85] text-ink/65">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.2 + 0.05 * i}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {about.checks.map((c, i) => (
              <Reveal as="li" key={c} delay={0.3 + i * 0.07} className="flex items-center gap-2 text-[0.8rem] font-semibold">
                <Check className="h-4 w-4 text-forest" strokeWidth={2} aria-hidden /> {c}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.45} className="mt-10">
            <a href="#wspolpraca" className="text-link diag">
              Poznaj możliwości współpracy <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
