"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site, sectionHref } from "@/content/site";
import Brand from "./Brand";
import { InstagramIcon, FacebookIcon } from "./SocialIcons";

const links = nav;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę
      setHidden(y > 500 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Podświetlenie aktywnej sekcji
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,transform] duration-200 lg:duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || open
          ? "border-b border-bone/[0.08] bg-ink/95 lg:bg-ink/85 lg:backdrop-blur-xl lg:backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Przejdź do treści
      </a>
      <nav aria-label="Główna nawigacja" className="container-x flex h-[4.5rem] items-center justify-between gap-2 lg:gap-6 lg:h-[5.75rem]">
        <a href={sectionHref("#top")} className="group flex items-center gap-3 text-bone" aria-label="Kacper Chołodowski – strona główna">
          <Brand />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={sectionHref(l.href)}
                aria-current={active === l.href ? "true" : undefined}
                className={`relative px-3 py-2 text-[0.82rem] font-medium transition-colors duration-300 after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:bg-sage after:transition-transform after:duration-500 ${
                  active === l.href ? "text-bone after:scale-x-100" : "text-bone/65 after:scale-x-0 hover:text-sage"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={site.booking} className="hidden px-3 text-[0.8rem] font-semibold text-bone/70 transition-colors hover:text-sage xl:inline-block">
            Rezerwacja
          </a>
          <a href={sectionHref("#kontakt")} className="btn btn-ghost-light hidden !min-h-11 !gap-6 !px-4 !text-[0.8rem] md:inline-flex">
            Zapytaj o współpracę <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            className="grid h-11 w-11 place-items-center rounded-[5px] border border-bone/20 text-bone transition-colors hover:border-bone/40 lg:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </nav>

    </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[49] flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 lg:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.018, 0.08), duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-bone/10"
                >
                  <a
                    href={sectionHref(l.href)}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3 font-display text-lg font-semibold tracking-[-0.02em] text-bone"
                  >
                    {l.label}
                    <span className="font-sans text-xs font-semibold text-bone/35">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 space-y-5">
              <a href={sectionHref("#kontakt")} onClick={() => setOpen(false)} className="btn btn-sage w-full">
                Zapytaj o współpracę <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={site.booking} onClick={() => setOpen(false)} className="btn btn-ghost-light w-full">
                Rezerwacja dla podopiecznych <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="flex items-center justify-center gap-6 text-sm text-bone/60">
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-bone">
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-bone">
                  <FacebookIcon className="h-4 w-4" /> Facebook
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
