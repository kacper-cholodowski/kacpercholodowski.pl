import type { ReactNode } from "react";
import { site } from "@/content/site";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="main" className="bg-bone pb-24 pt-36 text-ink sm:pt-44">
      <article className="container-x max-w-3xl">
        <p className="eyebrow text-forest">Dokumenty</p>
        <h1 className="h-section mt-5">{title}</h1>
        <p className="mt-4 text-sm text-ink/50">Ostatnia aktualizacja: {site.legal.updated}</p>
        <div className="mt-12 space-y-8 leading-[1.75] text-ink/75 [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
          {children}
        </div>
      </article>
    </main>
  );
}
