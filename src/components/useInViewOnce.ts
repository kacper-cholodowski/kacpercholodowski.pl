"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * true, gdy element pojawi się na ekranie (raz).
 * Obserwujemy rodzica, a nie animowany tekst – tekst schowany pod `overflow: hidden`
 * nigdy nie „przecina” ekranu, więc whileInView by się nie uruchomił.
 */
export function useInViewOnce(ref: RefObject<Element | null>, margin = "0px 0px -10% 0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return inView;
}
