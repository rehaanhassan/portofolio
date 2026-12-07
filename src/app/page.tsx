import { About } from "@/components/sections/About";
import { CinematicCTA } from "@/components/sections/CinematicCTA";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { Showreel } from "@/components/sections/Showreel";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Showreel />
      <SelectedWork />
      <About />
      <Services />
      <Pricing />
      <CinematicCTA />
      <Contact />
    </main>
  );
}