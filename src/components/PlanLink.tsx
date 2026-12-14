"use client";

import type { ReactNode } from "react";

export const PLAN_EVENT = "kc:select-plan";

/** Przewija do formularza i od razu zaznacza wybraną formę współpracy */
export default function PlanLink({ value, className, children }: { value: string; className?: string; children: ReactNode }) {
  return (
    <a
      href="#kontakt"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: value }))}
    >
      {children}
    </a>
  );
}
