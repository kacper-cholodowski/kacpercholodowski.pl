import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { images, site } from "@/content/site";
import ContactForm from "./ContactForm";
import Photo from "./Photo";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";

export default function Contact() {
  return (
    <section id="kontakt" aria-labelledby="contact-title" className="grain relative bg-ink py-24 text-bone sm:py-32 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" index="09" label="Kontakt" lines={["Chcesz ze mną", "trenować?"]} accentFrom={1} size="lg" />
          <Reveal delay={0.2}>
            <p className="mt-10 text-[1.1rem] leading-[1.6] text-bone/70">
              Opisz swój cel i wskaż, jaka forma współpracy Cię interesuje. Jeśli zastanawiasz się nad wyborem między treningami personalnymi w FitLife w Zamościu a prowadzeniem online, odezwij się do mnie – pomogę Ci wybrać rozwiązanie najlepiej dopasowane do Twoich potrzeb i możliwości.
            </p>
            {site.email && (
              <a href={`mailto:${site.email}`} className="text-link diag mt-8 !normal-case !tracking-normal !text-[0.95rem] !font-semibold text-sage">
                {site.email} <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </a>
            )}
            {site.phone && (
              <a href={`tel:${site.phoneIntl}`} className="mt-5 flex items-center gap-3 text-bone/80 hover:text-sage">
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden /> {site.phone}
              </a>
            )}
          </Reveal>
          <Reveal delay={0.3} className="mt-9 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bone/80" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="text-[0.9rem] font-bold">{site.gym}, {site.gymPlace}</p>
                <p className="mt-1 text-[0.78rem] text-muted">{site.city} · treningi personalne</p>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[0.72rem] font-semibold hover:text-sage">
                  Zobacz na mapie <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </div>
            <div className="rounded-lg border border-bone/10 bg-graphite/60 p-5">
              <p className="text-[0.9rem] font-bold">Trenujesz już ze mną?</p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                W kalendarzu sprawdzisz wolne terminy, zarezerwujesz trening, przełożysz go lub odwołasz. Jeśli do treningu zostało mniej niż 24 godziny, bezpłatna zmiana jest możliwa tylko na następny dzień po planowanym treningu, w ramach otwartych zapisów. Pierwsze spotkanie umów przez formularz.
              </p>
              <a href={site.booking} className="btn btn-ghost-light mt-4 !min-h-10 !px-4 !text-[0.78rem]">
                Przejdź do kalendarza <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <div className="flex gap-7 text-[0.8rem] font-semibold">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sage">
                <InstagramIcon className="h-5 w-5" /> Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-sage">
                <FacebookIcon className="h-5 w-5" /> Facebook <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </Reveal>
          {images.contact.src && (
            <Reveal delay={0.35} className="mt-10 max-w-[15rem] sm:max-w-[18rem]">
              <Photo image={images.contact} label="Portret trenera" sizes="300px" className="aspect-[3/4]" />
            </Reveal>
          )}
        </div>

        <Reveal delay={0.15} className="lg:col-span-7 lg:pt-36">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
