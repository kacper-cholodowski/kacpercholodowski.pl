import Image from "next/image";
import type { Img } from "@/content/site";

type Props = {
  image: Img;
  /** Krótki opis dla placeholdera – co ma się znaleźć na zdjęciu */
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "dark" | "light";
  imgClassName?: string;
};

/**
 * Zdjęcie z automatyczną optymalizacją (AVIF/WebP).
 * Jeśli ścieżka jest pusta, pokazuje dyskretny placeholder – łatwo podmienić w src/content/site.ts.
 */
export default function Photo({ image, label, className = "", sizes = "100vw", priority, tone = "dark", imgClassName = "" }: Props) {
  const position = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <div className={`${position} overflow-hidden ${className}`}>
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          className={`object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className={`absolute inset-0 flex items-end p-5 ${
            tone === "dark"
              ? "bg-[radial-gradient(120%_90%_at_70%_20%,#1b2550_0%,#111833_55%,#0d1328_100%)] text-bone/45"
              : "bg-[radial-gradient(120%_90%_at_70%_20%,#ffffff_0%,#e8ecf7_60%,#dde3f2_100%)] text-ink/45 ring-1 ring-inset ring-ink/[0.06]"
          }`}
        >
          <svg aria-hidden viewBox="0 0 120 160" className="pointer-events-none absolute left-1/2 top-1/2 h-[58%] -translate-x-1/2 -translate-y-1/2 opacity-[0.10]" fill="currentColor">
            <circle cx="60" cy="30" r="17" />
            <path d="M22 160c0-30 3-58 10-74 6-14 16-22 28-22s22 8 28 22c7 16 10 44 10 74z" />
          </svg>
          <span className="eyebrow relative !text-[0.62rem] !tracking-[0.18em]">{label ?? "Miejsce na zdjęcie"}</span>
        </div>
      )}
    </div>
  );
}
