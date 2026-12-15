import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { About } from "@/components/About";
import TechJourney from "@/components/TechJourney";
import { Projects } from "@/components/Projects";
import CreatorPortfolio from "@/components/CreatorPortfolio";
import { Collaborations } from "@/components/Collaborations";
import { Beyond, Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Reveals } from "@/components/Motion";

export default function Portfolio() {
  return (
    <>
      <div className="splash" aria-hidden="true">
        <Image src="/mark.svg" width={104} height={70} alt="" loading="eager" />
        <span />
      </div>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechJourney />
        <Projects />
        <CreatorPortfolio />
        <Collaborations />
        <Beyond />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}
