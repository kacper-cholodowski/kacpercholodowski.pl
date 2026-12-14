"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { sectionHref } from "@/content/site";

/** Przyklejony do dołu przycisk na telefonie – znika przy formularzu */
export default function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let contactInView = false;
    const contact = document.getElementById("kontakt");
    const io = contact
      ? new IntersectionObserver(([e]) => { contactInView = e.isIntersecting; onScroll(); }, { threshold: 0.05 })
      : null;
    if (contact && io) io.observe(contact);
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.75 && !contactInView);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <a href={sectionHref("#kontakt")} className="btn btn-sage w-full shadow-[0_14px_40px_-10px_rgba(0,0,0,0.6)]">
            Rozpocznij współpracę <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
