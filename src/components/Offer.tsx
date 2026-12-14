"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Check, Dumbbell, MapPin, MonitorSmartphone, Smartphone } from "lucide-react";
import { offerIntro, plans, type Plan } from "@/content/site";
import PlanLink from "./PlanLink";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = { dumbbell: Dumbbell, devices: MonitorSmartphone, phone: Smartphone };
const ease = [0.22, 1, 0.36, 1] as const;

function Card({ plan, i }: { plan: Plan; i: number }) {
  const featured = !!plan.featured;
  const Icon = icons[plan.icon];
  const muted = featured ? "text-white/70" : "text-muted";
  const linkCls = `group/link mt-auto flex items-center justify-between border-t min-h-11 pt-3 lg:pt-5 text-[0.88rem] font-bold transition-colors ${
    featured ? "border-white/20 hover:text-sage" : "border-bone/10 hover:text-sage"
  }`;
  const arrow = <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:rotate-45" strokeWidth={1.8} />;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay: i * 0.12, ease }}
      className={`group relative flex flex-col rounded-lg border p-4 lg:p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 lg:p-8 ${
        featured
          ? "border-forest bg-forest text-white shadow-[0_40px_80px_-40px_rgba(61,94,240,0.6)]"
          : "border-bone/10 bg-graphite text-bone hover:border-bone/25 hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]"
      }`}
    >
      <div className="flex items-start justify-between">
        <span className={`font-display text-[0.8rem] font-medium ${muted}`}>{plan.number}</span>
        <Icon className={`h-6 w-6 transition-transform duration-700 group-hover:rotate-[-8deg] group-hover:scale-110 ${featured ? "text-white" : "text-bone"}`} strokeWidth={1.4} aria-hidden />
      </div>
      {plan.vertical && (
        <span aria-hidden className="eyebrow absolute right-7 top-24 hidden !text-[0.5rem] text-white/50 [writing-mode:vertical-rl] sm:block">
          {plan.vertical}
        </span>
      )}

      <h3 className="mt-3 lg:mt-10 max-w-none lg:max-w-[11ch] font-display text-[1.45rem] font-bold leading-[1.15] tracking-[-0.035em] sm:text-[1.6rem]">{plan.title}</h3>
      <p className={`mt-2 lg:mt-5 text-[0.85rem] leading-relaxed ${muted}`}>
        {plan.tagline[0]}{" "}{plan.tagline[1]}
      </p>

      <div className="hidden lg:block"><ul className="mt-3 space-y-2 lg:mt-8 lg:space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[0.85rem]">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul></div>
      <details className="mt-2 lg:hidden">
        <summary className="flex min-h-11 cursor-pointer items-center justify-between text-sm font-semibold">Co obejmuje współpraca? <span aria-hidden>＋</span></summary>
        <ul className="mt-3 space-y-2 lg:mt-8 lg:space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[0.85rem]">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      </details>


      {plan.location && (
        <p className={`mt-3 lg:mt-7 flex items-center gap-2 text-[0.75rem] ${muted}`}>
          <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden /> {plan.location}
        </p>
      )}

      <div className="mb-3 mt-3 pt-0 lg:mb-6 lg:mt-auto lg:pt-8">
        {plan.badge && (
          <p className={`mb-2 inline-block rounded-[4px] px-2 py-1 text-[0.68rem] font-semibold ${featured ? "bg-white/15 text-white" : "bg-sage/15 text-sage"}`}>{plan.badge}</p>
        )}
        {plan.price && (
          <p className="font-display text-[1.35rem] font-bold tracking-[-0.03em]">
            {plan.price} <span className={`font-sans text-xs font-medium ${muted}`}>{plan.priceUnit}</span>
          </p>
        )}
        {plan.priceNote && <p className={`mt-1 text-[0.75rem] ${muted}`}>{plan.priceNote}</p>}
      </div>

      {plan.href ? (
        <a href={plan.href} target="_blank" rel="noopener" className={linkCls}>
          {plan.cta} {arrow}
        </a>
      ) : (
        <PlanLink value={plan.formValue} className={linkCls}>
          {plan.cta} {arrow}
        </PlanLink>
      )}
    </motion.article>
  );
}

export default function Offer() {
  return (
    <section id="wspolpraca" aria-labelledby="offer-title" className="grain relative bg-ink py-24 text-bone sm:py-32 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="offer-title" index="04" label="Oferta i ceny" lines={["Jak możemy", "współpracować?"]} accentFrom={1} size="lg" />
          <Reveal delay={0.2} className="max-w-sm text-[0.88rem] leading-relaxed text-muted lg:pb-3">
            {offerIntro[0]}<br />{offerIntro[1]}
          </Reveal>
        </div>

        <div className="mt-6 grid gap-3 lg:mt-14 lg:gap-4 lg:mt-16 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Card key={plan.id} plan={plan} i={i} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sage">
          <a className="text-link" href="/cennik/">Pełny cennik</a>
          <a className="text-link" href="/blog/pierwszy-trening-personalny/">Jak wygląda pierwszy trening?</a>
          <a className="text-link" href="/prowadzenie-online/">Jak pracujemy online?</a>
        </div>
      </div>
    </section>
  );
}
