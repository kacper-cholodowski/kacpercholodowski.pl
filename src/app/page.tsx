import Goals from "@/components/Goals";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PhotoBand from "@/components/PhotoBand";
import Results from "@/components/Results";
import Offer from "@/components/Offer";
import Process from "@/components/Process";
import BodyProject from "@/components/BodyProject";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  return (
    <main id="main">
      <JsonLd />
      <Hero />
      <Goals />
      <About />
      <PhotoBand />
      <Results />
      <Offer />
      <Process />
      <BodyProject />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
