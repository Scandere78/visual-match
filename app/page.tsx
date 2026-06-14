import { ModalProvider } from "@/components/modals/ModalProvider";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Mission } from "@/components/sections/Mission";
import { Accompagnement } from "@/components/sections/Accompagnement";
import { Marques } from "@/components/sections/Marques";
import { Projets } from "@/components/sections/Projets";
import { Galerie } from "@/components/sections/Galerie";
import { Equipe } from "@/components/sections/Equipe";
import { Avis } from "@/components/sections/Avis";
import { Faq } from "@/components/sections/Faq";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <ModalProvider>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Mission />
        <Accompagnement />
        <Marques />
        <Equipe />
        <Projets />
        <Galerie />
        <Avis />
        <Faq />
        <CtaFinal />
        <Contact />
      </main>
      <Footer />
    </ModalProvider>
  );
}
