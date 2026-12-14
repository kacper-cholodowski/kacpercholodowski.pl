"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Activity, ArrowLeftRight, ArrowUpRight, Check, Dumbbell, Flame, Ruler, ShoppingCart, Smartphone, Utensils } from "lucide-react";
import { bodyproject, site } from "@/content/site";
import Reveal from "./Reveal";
import { useInViewOnce } from "./useInViewOnce";

const ease = [0.22, 1, 0.36, 1] as const;

/* Kolory i kształty aplikacji BodyProject (panel klienta) */
const APP = {
  bg: "bg-[#F8F4EE]",
  card: "rounded-[14px] border border-[#e9e2d6] bg-[#fdfbf7]",
  green: "#3D6A4E",
};

/** Logo BodyProject – z ilustracją ręki, jak w aplikacji */
function BpLogo({ className = "h-5" }: { className?: string }) {
  return <Image src="/images/bodyproject/logo.png" alt="BodyProject" width={304} height={63} className={`w-auto ${className}`} />;
}

function Tabs({ active }: { active: "Dieta" | "Trening" | "Pomiary" }) {
  const tabs = [
    { l: "Dieta", I: Utensils },
    { l: "Trening", I: Dumbbell },
    { l: "Pomiary", I: Ruler },
  ] as const;
  return (
    <div className={`${APP.card} grid grid-cols-3 gap-1 p-1`}>
      {tabs.map(({ l, I }) => (
        <span key={l} className={`flex items-center justify-center gap-1 rounded-[10px] py-1.5 text-[0.5rem] font-semibold ${l === active ? "bg-[#e3ece4] text-[#2f5a40]" : "text-[#6b7a70]"}`}>
          <I className="h-2.5 w-2.5" strokeWidth={1.8} aria-hidden /> {l}
        </span>
      ))}
    </div>
  );
}

/** Ramka telefonu */
function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[2.2rem] bg-[#121413] p-[0.4rem] shadow-[0_45px_80px_-35px_rgba(40,70,56,0.55),0_0_0_1px_rgba(16,18,17,0.9)] ${className}`}>
      <div className={`relative aspect-[9/19.5] overflow-hidden rounded-[1.85rem] ${APP.bg} text-[#1d2b22]`}>
        <span aria-hidden className="absolute left-1/2 top-1.5 z-10 h-[0.9rem] w-[30%] -translate-x-1/2 rounded-full bg-[#121413]" />
        <div className="flex h-full flex-col gap-2 px-2.5 pb-3 pt-7 font-sans">{children}</div>
      </div>
    </div>
  );
}

function AppHeader() {
  return (
    <div className={`${APP.card} flex items-center justify-between px-2.5 py-2`}>
      <BpLogo className="h-3.5" />
      <span className="rounded-full bg-[#f3e6cf] px-1.5 py-0.5 text-[0.4rem] font-semibold text-[#8a6a33]">Twój trener</span>
    </div>
  );
}

/* Ekran 1 – Dieta */
function DietScreen() {
  const days = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];
  return (
    <Phone>
      <AppHeader />
      <p className="px-0.5 font-display text-[0.62rem] font-bold">Cześć, Aleksandra! 👋</p>
      <Tabs active="Dieta" />
      <div className={`${APP.card} space-y-1.5 p-2`}>
        <div className="grid grid-cols-7 gap-0.5">
          {days.map((d, i) => (
            <span key={d} className={`rounded-[6px] py-1 text-center text-[0.42rem] font-semibold ${i === 2 ? "bg-[#3D6A4E] text-white" : "bg-[#eef0ea] text-[#55665b]"}`}>{d}</span>
          ))}
        </div>
        <div className="rounded-[8px] bg-[#e3ece4] px-2 py-1.5">
          <div className="flex justify-between text-[0.45rem] font-semibold"><span>Kalorie</span><span className="font-bold">1240 / 1800 kcal</span></div>
          <div className="mt-1 h-1 rounded-full bg-white"><div className="h-full w-[69%] rounded-full bg-[#3D6A4E]" /></div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[["Białko", "72 / 100 g", 72], ["Tłuszcze", "30 / 48,8 g", 61], ["Węglowodany", "131 / 190 g", 69]].map(([l, v, p]) => (
            <div key={l as string} className="rounded-[7px] border border-[#e9e2d6] px-1.5 py-1">
              <p className="text-[0.38rem] text-[#6b7a70]">{l}</p>
              <p className="text-[0.42rem] font-bold">{v}</p>
              <div className="mt-0.5 h-[2px] rounded-full bg-[#eef0ea]"><div className="h-full rounded-full bg-[#9cbca2]" style={{ width: `${p}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[0.5rem] font-semibold">Środa</span>
        <span className="flex items-center gap-1 rounded-[7px] border border-[#e9e2d6] px-1.5 py-0.5 text-[0.4rem] font-semibold"><ShoppingCart className="h-2 w-2" aria-hidden /> Lista zakupów</span>
      </div>
      {[
        { t: "Śniadanie", n: "Chrupiące kanapki z domową pastą jajeczną", k: "476 kcal", m: "28,4 g B · 47 g W · 17,7 g T", img: "/images/bodyproject/sniadanie.jpg", done: true },
        { t: "Obiad", n: "Kremowa owsianka z malinami i masłem orzechowym", k: "439 kcal", m: "34,4 g B · 44,8 g W · 10,7 g T", img: "/images/bodyproject/owsianka.jpg", done: false },
      ].map((meal) => (
        <div key={meal.t} className={`${APP.card} overflow-hidden`}>
          <div className="relative h-12 w-full">
            <Image src={meal.img} alt="" fill sizes="160px" className="object-cover" />
            <span className="absolute bottom-1 right-1 rounded-[4px] bg-[#2f5a40] px-1 py-0.5 text-[0.36rem] font-bold text-white">15 min</span>
          </div>
          <div className="flex">
            <div className="flex-1 p-2">
              <p className="text-[0.38rem] font-bold uppercase tracking-wider text-[#6b7a70]">{meal.t}</p>
              <p className="mt-0.5 text-[0.5rem] font-bold leading-tight">{meal.n}</p>
              <p className="mt-0.5 flex items-center justify-between text-[0.38rem] text-[#6b7a70]">{meal.m} <span className="rounded-full bg-[#eef0ea] px-1.5 py-0.5 text-[0.4rem] font-bold text-[#1d2b22]">{meal.k}</span></p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1 px-1.5 pb-1.5">
            <span className={`flex items-center justify-center gap-0.5 rounded-[7px] py-1 text-[0.42rem] font-bold ${meal.done ? "bg-[#3D6A4E] text-white" : "bg-[#3D6A4E] text-white/95"}`}>
              {meal.done && <Check className="h-2 w-2" strokeWidth={3} aria-hidden />} {meal.done ? "Zjedzone" : "○ Zjedzone"}
            </span>
            <span className="flex items-center justify-center rounded-[7px] bg-[#eef0ea] py-1 text-[0.42rem] font-semibold text-[#2f5a40]">Wymień posiłek</span>
          </div>
        </div>
      ))}
    </Phone>
  );
}

/* Ekran 2 – Trening */
function TrainingScreen() {
  const ex = [
    { n: "Przysiad ze sztangą", s: "3 × 8–12", w: "Ostatnio: 80 kg" },
    { n: "Rumuński martwy ciąg", s: "3 × 10", w: "Ostatnio: 70 kg" },
    { n: "Wykroki z hantlami", s: "3 × 12", w: "Ostatnio: 2 × 16 kg" },
  ];
  return (
    <Phone>
      <AppHeader />
      <Tabs active="Trening" />
      <p className="mt-1 px-0.5 font-display text-[0.7rem] font-bold">Trening</p>
      <div className="grid grid-cols-3 gap-1">
        {["Trening", "Plan", "Progres"].map((t, i) => (
          <span key={t} className={`rounded-[8px] py-1 text-center text-[0.45rem] font-semibold ${i === 0 ? "bg-[#2f5a40] text-white" : "border border-[#e9e2d6] bg-[#fdfbf7]"}`}>{t}</span>
        ))}
      </div>
      <div className={`${APP.card} space-y-1.5 p-2.5`}>
        <p className="text-[0.38rem] font-bold uppercase tracking-wider text-[#6b7a70]">Następny zaplanowany trening</p>
        <p className="font-display text-[0.85rem] font-bold leading-none text-[#1f3a2b]">Trening B · Dół</p>
        <p className="flex items-center gap-1 text-[0.42rem] text-[#6b7a70]"><Dumbbell className="h-2 w-2" aria-hidden /> 3 ćwiczenia · 9 serii roboczych</p>
        {ex.map((e, i) => (
          <div key={e.n} className="flex items-start gap-1.5 rounded-[9px] border border-[#e3e6de] bg-[#f1f3ee] p-1.5">
            <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[4px] bg-[#2f5a40] text-[0.4rem] font-bold text-white">{i + 1}</span>
            <span>
              <span className="block text-[0.48rem] font-bold">{e.n}</span>
              <span className="block text-[0.4rem] text-[#55665b]">{e.s}</span>
              <span className="block text-[0.38rem] text-[#6b7a70]">{e.w}</span>
            </span>
          </div>
        ))}
        <span className="block rounded-[8px] bg-[#2f5a40] py-1.5 text-center text-[0.48rem] font-bold text-white">Rozpocznij trening</span>
        <span className="flex items-center justify-center gap-1 rounded-[8px] border border-[#e3e6de] py-1.5 text-[0.46rem] font-semibold"><ArrowLeftRight className="h-2 w-2" aria-hidden /> Zmień trening</span>
      </div>
      <div className="flex gap-1">
        <span className="rounded-full bg-[#e3ece4] px-1.5 py-0.5 text-[0.38rem]">3 treningi / tydz.</span>
        <span className="rounded-full bg-[#e3ece4] px-1.5 py-0.5 text-[0.38rem]">Cel: budowa siły</span>
      </div>
    </Phone>
  );
}

/* Ekran 3 – Pomiary */
function MeasureScreen() {
  const weights = [76.4, 76.1, 75.9, 75.6, 75.6, 75.1];
  const min = 74.8, max = 76.6;
  const pts = weights.map((w, i) => `${(i / (weights.length - 1)) * 100},${((max - w) / (max - min)) * 100}`).join(" ");
  return (
    <Phone>
      <AppHeader />
      <Tabs active="Pomiary" />
      <div className="flex items-center justify-between px-0.5">
        <p className="font-display text-[0.7rem] font-bold">Pomiary</p>
        <span className="rounded-[7px] bg-[#3D6A4E] px-1.5 py-1 text-[0.42rem] font-bold text-white">+ Dodaj raport</span>
      </div>
      <div className={`${APP.card} space-y-1.5 p-2.5`}>
        <p className="font-display text-[0.55rem] font-bold">Podsumowanie tygodnia</p>
        <div className="rounded-[9px] bg-[#eef1ea] p-1.5">
          <p className="flex items-center gap-1 text-[0.48rem] font-bold"><span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#dfe8de]"><Flame className="h-2 w-2 text-[#3D6A4E]" aria-hidden /></span> Seria: 3 tygodnie</p>
          <div className="mt-1 grid grid-cols-8 gap-0.5">
            {Array.from({ length: 8 }).map((_, i) => <span key={i} className={`h-[3px] rounded-full ${i < 3 ? "bg-[#3D6A4E]" : "bg-[#d5dcd2]"}`} />)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1">
          {[["Masa ciała", "75,1 kg", "−1,3 kg od startu"], ["Pas", "78 cm", "−2 cm od startu"]].map(([l, v, d]) => (
            <div key={l} className="rounded-[9px] border border-[#e9e2d6] p-1.5">
              <p className="text-[0.4rem] text-[#6b7a70]">{l}</p>
              <p className="text-[0.62rem] font-bold text-[#2f5a40]">{v}</p>
              <p className="text-[0.36rem] text-[#6b7a70]">{d}</p>
            </div>
          ))}
        </div>
        <span className="block rounded-[8px] bg-gradient-to-r from-[#24402f] to-[#3D6A4E] py-1.5 text-center text-[0.45rem] font-bold text-white">Udostępnij swój tydzień</span>
        <span className="block rounded-[8px] border border-[#e3e6de] py-1.5 text-center text-[0.45rem] font-semibold">Karta przed i po</span>
      </div>
      <div className={`${APP.card} p-2.5`}>
        <p className="font-display text-[0.5rem] font-bold">Postępy w pomiarach</p>
        <div className="mt-1.5 grid grid-cols-2 gap-0.5 rounded-[7px] bg-[#eef0ea] p-0.5 text-center text-[0.4rem] font-semibold">
          <span className="rounded-[6px] bg-[#2f5a40] py-0.5 text-white">Masa ciała</span>
          <span className="py-0.5">Pas</span>
        </div>
        <svg viewBox="-4 -8 108 116" className="mt-2 h-14 w-full" preserveAspectRatio="none" aria-hidden>
          <polyline points={pts} fill="none" stroke={APP.green} strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          {weights.map((w, i) => (
            <circle key={i} cx={(i / (weights.length - 1)) * 100} cy={((max - w) / (max - min)) * 100} r="2.4" fill={APP.green} />
          ))}
        </svg>
      </div>
    </Phone>
  );
}

/** Trzy telefony – środkowy reaguje na kursor, boczne przesuwają się z paralaksą */
function Phones() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const side = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const mid = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -8, y: ((e.clientX - r.left) / r.width - 0.5) * 10 });
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })} className="relative [perspective:1600px]">
      <div aria-hidden className="absolute inset-x-[4%] bottom-[2%] top-[10%] rounded-[2.5rem] bg-[radial-gradient(120%_90%_at_50%_30%,#c9d5ff_0%,#dfe6ff_45%,rgba(223,230,255,0)_75%)]" />
      <div
        className="relative grid grid-cols-3 items-center gap-2.5 px-1 py-12 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] sm:gap-4 sm:px-4"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        {[<DietScreen key="d" />, <TrainingScreen key="t" />, <MeasureScreen key="m" />].map((screen, i) => (
          <motion.div
            key={i}
            style={{ y: i === 1 ? mid : side }}
            className={i === 1 ? "z-10 scale-[1.1]" : "opacity-95"}
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.1, delay: [0.15, 0, 0.3][i], ease }}
            >
              {screen}
            </motion.div>
          </motion.div>
        ))}
      </div>
      <div className="relative mt-2 grid grid-cols-3 text-center text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/45">
        <span>Dieta</span>
        <span>Trening</span>
        <span>Pomiary</span>
      </div>
    </div>
  );
}

export default function BodyProject() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleIn = useInViewOnce(titleRef);

  return (
    <section id="bodyproject" aria-labelledby="bp-title" className="relative overflow-hidden bg-bone py-24 text-ink sm:py-32 lg:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow !text-[0.62rem] text-ink/55">06 <span className="mx-1 opacity-60">/</span> BodyProject.app</p>
            <a href={site.social.bodyproject} target="_blank" rel="noopener" className="mt-7 inline-block" aria-label="BodyProject.app">
              <span className="flex items-center gap-3 font-display text-[1.25rem] font-bold tracking-[-0.03em]">
                <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-forest text-white">
                  <Smartphone className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </span>
                BodyProject<span className="font-medium text-ink/45">.app</span>
              </span>
            </a>
          </Reveal>
          <h2 ref={titleRef} id="bp-title" className="mt-8 font-display text-[clamp(2.1rem,5.6vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-ink">
            {bodyproject.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 2 ? "text-forest" : ""}`}
                  initial={{ y: "108%" }}
                  animate={{ y: titleIn ? "0%" : "108%" }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>
          <Reveal delay={0.25}>
            <p className="mt-7 max-w-md text-[0.95rem] leading-[1.85] text-ink/65">{bodyproject.text}</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3">
              {bodyproject.features.map(([title, detail]) => (
                <li key={title} className="flex items-start gap-2 text-[0.82rem] font-semibold">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest text-white">
                    <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden />
                  </span>
                  <span>{title}<span className="mt-1 block font-normal leading-relaxed text-ink/70">{detail}</span></span>
                </li>
              ))}
            </ul>
            <a href={site.social.bodyproject} target="_blank" rel="noopener" className="btn btn-forest mt-10">
              Zobacz, jak działa BodyProject <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <p className="mt-5 flex items-center gap-2 text-[0.72rem] text-ink/70">
              <Activity className="h-3.5 w-3.5" aria-hidden /> {bodyproject.note}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto w-full max-w-[38rem] lg:col-span-7">
          <Phones />
        </div>
      </div>
    </section>
  );
}
