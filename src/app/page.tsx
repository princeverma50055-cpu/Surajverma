import React from "react";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Highlights } from "@/components/Highlights";
import { ProfessionalApproach } from "@/components/ProfessionalApproach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AnimatedDivider } from "@/components/AnimatedDivider";

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="relative bg-obsidian">
        <Hero />
        <AnimatedDivider />
        <About />
        <AnimatedDivider />
        <Experience />
        <AnimatedDivider />
        <Skills />
        <AnimatedDivider />
        <Education />
        <AnimatedDivider />
        <Highlights />
        <AnimatedDivider />
        <ProfessionalApproach />
        <AnimatedDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
