"use client";

import SmoothScroll from "@/components/smooth-scroll";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection, { About } from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

export default function MainPage() {
  return <SmoothScroll>
    <AnimatedBackground/>
    <main className="bg-slate-100 dark:bg-transparent canvas-overlay-mode">
      <HeroSection/>
      <About/>
      <ProjectsSection/>
      <SkillsSection/>
      <ExperienceSection/>
      <ContactSection/>
    </main>
  </SmoothScroll>;
}
