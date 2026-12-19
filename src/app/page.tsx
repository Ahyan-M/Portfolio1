import { Hero } from "@/components/sections/Hero";
import { MarqueeDivider } from "@/components/sections/MarqueeDivider";
import { About } from "@/components/sections/About";
import { ExperienceSection } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certificates } from "@/components/sections/Certificates";
import { Reading } from "@/components/sections/Reading";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeDivider />
      <About />
      <ExperienceSection />
      <Education />
      <Skills />
      <Projects />
      <Certificates />
      <Reading />
      <Contact />
    </>
  );
}
