import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { MenuSection } from "@/components/MenuSection";
import { Signature } from "@/components/Signature";
import { ExperienceBanner } from "@/components/ExperienceBanner";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <Signature />
        <ExperienceBanner />
        <Gallery />
        <Story />
      </main>
      <Contact />
    </>
  );
}

