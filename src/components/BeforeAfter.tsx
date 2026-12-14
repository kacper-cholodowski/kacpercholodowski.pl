"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Img } from "@/content/site";
import Photo from "./Photo";

type Props = { before: Img; after: Img; name: string; ratio: number };

/** Interaktywny suwak przed/po – działa myszą, palcem i klawiaturą */
export default function BeforeAfter({ before, after, name, ratio }: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(97, Math.max(3, p)));
  }, []);

  const onDown = (e: PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    update(e.clientX);
  };
  const onMove = (e: PointerEvent) => dragging.current && update(e.clientX);
  const onUp = () => (dragging.current = false);

  const onKey = (e: KeyboardEvent) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) e.preventDefault();
    if (e.key === "ArrowLeft") setPos((p) => Math.max(3, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(97, p + 5));
    if (e.key === "Home") setPos(3);
    if (e.key === "End") setPos(97);
  };

  return (
    <div
      ref={box}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ aspectRatio: ratio, width: `min(100%, calc(var(--comparison-height, 72svh) * ${ratio}))` }}
      className="mobile-comparison relative mx-auto cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[4px] bg-graphite"
    >
      {/* PO – pod spodem */}
      <Photo image={after} label={`${name} – zdjęcie PO`} className="absolute inset-0" sizes="(min-width: 1024px) 30vw, 90vw" />
      {/* PRZED – przycinane */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Photo
          image={before}
          label={`${name} – zdjęcie PRZED`}
          className="absolute inset-0 [&>div]:!bg-[radial-gradient(120%_90%_at_30%_20%,#18214a_0%,#0f1530_60%,#0a0e1c_100%)]"
          sizes="(min-width: 1024px) 30vw, 90vw"
        />
      </div>

      <span className="eyebrow pointer-events-none absolute left-4 top-4 rounded-[4px] bg-ink/70 px-2.5 py-1.5 !text-[0.56rem] text-bone backdrop-blur-md">
        Przed
      </span>
      <span className="eyebrow pointer-events-none absolute right-4 top-4 rounded-[4px] bg-sage px-2.5 py-1.5 !text-[0.56rem] text-ink">
        Po
      </span>

      {/* Uchwyt */}
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -translate-x-1/2 border-l border-bone/80" />
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Porównanie sylwetki ${name} przed i po`}
          aria-valuemin={3}
          aria-valuemax={97}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% zdjęcia przed`}
          onKeyDown={onKey}
          className="pointer-events-auto absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bone transition-transform duration-300 hover:scale-110 text-ink shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          <ChevronRight className="-ml-1 h-4 w-4" strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}
