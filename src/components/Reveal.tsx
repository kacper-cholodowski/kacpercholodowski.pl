"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import useCompactMotion from "./useCompactMotion";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

/** Delikatne pojawienie się elementu podczas przewijania */
export default function Reveal({ children, delay = 0, y = 28, className, as = "div" }: Props) {
  const Tag = motion[as];
  const compact = useCompactMotion();
  return (
    <Tag
      className={`mobile-reveal ${className ?? ""}`}
      initial={{ opacity: 0, y: compact ? 8 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: compact ? "0px" : "0px 0px -12% 0px" }}
      transition={{ duration: compact ? 0.32 : 0.9, delay: compact ? Math.min(delay, 0.06) : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
