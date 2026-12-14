"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { images, site } from "@/content/site";
import Photo from "./Photo";
import useCompactMotion from "./useCompactMotion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Pas zdjęć z treningów – trzy kadry przesuwające się z różną prędkością */
export default function PhotoBand() {
  const ref = useRef<HTMLDivElement>(null);
  const compact = useCompactMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const [a, b] = images.band;

  return (
    <section aria-label="Zdjęcia z treningów" className="mobile-photo-band overflow-hidden bg-bone pb-10 text-ink lg:pb-32">
      <div ref={ref} className="container-x grid grid-cols-12 gap-3 sm:gap-5">
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.4, ease }}
          className="relative col-span-6 aspect-[4/5] lg:aspect-[3/2] overflow-hidden lg:col-span-7"
        >
          <motion.div style={compact ? undefined : { y: y1 }} className="absolute -inset-y-[6%] inset-x-0">
            <Photo image={a} sizes="(min-width: 1024px) 56vw, 100vw" className="h-full w-full" imgClassName="object-[50%_30%]" />
          </motion.div>
        </motion.div>
        <motion.div style={compact ? undefined : { y: y2 }} className="col-span-6 lg:col-span-5 lg:self-end">
          <Photo image={b} sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/5]" imgClassName="object-[0%_40%]" />
        </motion.div>
        {images.form?.length > 0 && (
          <div className="col-span-12 mt-14 grid grid-cols-3 gap-2 sm:mt-16 sm:gap-5 lg:mt-24">
            {images.form.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 1, delay: i * 0.12, ease }}
              >
                <Photo image={img} sizes="(min-width: 1024px) 30vw, 33vw" className="aspect-[1/2] w-full lg:aspect-[3/5]" imgClassName="object-[50%_20%]" />
              </motion.div>
            ))}
          </div>
        )}
        <p className="eyebrow col-span-12 mt-2 !text-[0.54rem] text-ink/45">
          Tu trenuję i prowadzę zajęcia · {site.gym}, {site.gymPlace}, {site.city}
        </p>
      </div>
    </section>
  );
}
