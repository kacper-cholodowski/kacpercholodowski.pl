"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { gallery, type GalleryItem } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Tag({ children, after }: { children: string; after?: boolean }) {
  return (
    <span
      className={`eyebrow pointer-events-none absolute left-2 top-2 rounded-[4px] px-2 py-1 !text-[0.5rem] !tracking-[0.18em] ${
        after ? "bg-sage text-ink" : "bg-ink/75 text-bone backdrop-blur-sm"
      }`}
    >
      {children}
    </span>
  );
}

/** Para zdjęć: przed po lewej, po po prawej – zawsze w tym samym kadrze */
function Pair({ item, sizes, className = "" }: { item: GalleryItem; sizes: string; className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-[3px] ${className}`}>
      {([["Przed", item.before], ["Po", item.after]] as const).map(([label, img], i) => (
        <div key={label} className="relative overflow-hidden bg-graphite" style={{ aspectRatio: item.ratio }}>
          <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" />
          <Tag after={i === 1}>{label}</Tag>
        </div>
      ))}
    </div>
  );
}

/** Galeria metamorfoz z powiększaniem (klawiatura: ← → Esc) */
export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? gallery : gallery.slice(0, 8);

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (gallery.length === 0) return null;
  const item = open !== null ? gallery[open] : null;

  return (
    <div className="mt-8 lg:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-2 lg:gap-6 border-b border-bone/10 pb-5">
        <h3 className="font-display text-[1.15rem] font-bold tracking-[-0.03em]">Więcej metamorfoz</h3>
        <p className="text-[0.75rem] text-muted">Przed i po · przesuń galerię lub kliknij, aby powiększyć</p>
      </div>

      <ul className="mt-4 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pb-2 lg:mt-8 lg:block lg:columns-3 lg:gap-4 lg:overflow-visible">
        {visible.map((g, i) => (
          <motion.li
            key={g.before.src}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }}
            className="mb-0 w-[78%] shrink-0 snap-start lg:mb-4 lg:w-auto break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Powiększ metamorfozę${g.caption ? `: ${g.caption}` : ""}`}
              className="group relative block w-full overflow-hidden rounded-[6px] border border-bone/[0.08] bg-graphite p-[3px] text-left transition-colors duration-500 hover:border-sage/50"
            >
              <Pair item={g} sizes="(min-width: 1024px) 15vw, (min-width: 640px) 24vw, 48vw" className="transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]" />
              <span className="flex items-center justify-between px-2 pb-1.5 pt-2.5">
                <span className="text-[0.75rem] font-semibold text-bone/80">{g.caption ?? "Metamorfoza podopiecznego"}</span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-bone/10 text-bone transition-colors group-hover:bg-sage group-hover:text-ink">
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      {gallery.length > 8 && !showAll && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setShowAll(true)} className="btn btn-ghost-light">
            Pokaż wszystkie ({gallery.length}) <Plus className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {item && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Podgląd metamorfozy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 pb-24 backdrop-blur-md sm:p-10 sm:pb-28"
          >
            <motion.div
              key={item.before.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: `min(100%, calc(76svh * ${item.ratio * 2}))` }}
            >
              <Pair item={item} sizes="45vw" className="overflow-hidden rounded-[6px]" />
            </motion.div>

            <button type="button" onClick={() => setOpen(null)} aria-label="Zamknij" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-[5px] border border-bone/20 text-bone hover:border-sage hover:text-sage">
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
            <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-4 text-bone" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => go(-1)} aria-label="Poprzednia" className="grid h-11 w-11 place-items-center rounded-[5px] border border-bone/20 hover:border-sage hover:text-sage">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[4rem] text-center">
                <span className="eyebrow block !text-[0.6rem] text-bone/60">
                  {String((open ?? 0) + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                </span>
                {item.caption && <span className="mt-1 block text-[0.75rem] font-semibold">{item.caption}</span>}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Następna" className="grid h-11 w-11 place-items-center rounded-[5px] border border-bone/20 hover:border-sage hover:text-sage">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
