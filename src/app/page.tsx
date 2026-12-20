import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ScrollSection } from "@/components/layout/ScrollNavigation";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import OpenSourceSection from "@/components/sections/OpenSourceSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import { WorkFolio } from "@/components/ui/WorkFolio";

export default function HomePage() {
  return (
    <>
      <ScrollSection id="home" label="Home">
        <div className="editorial-container hero-container">
          <div className="hero-layout grid items-center gap-10 lg:gap-20 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0">
              <p className="hero-byline mb-5">Software engineer <span aria-hidden="true">·</span> IIIT Gwalior</p>
              <h1 className="hero-name mb-7" aria-label="Rajvir Singh">
                <span className="block">Rajvir</span>
                <span className="block hero-name-accent">Singh.</span>
              </h1>
              <p className="hero-intro max-w-lg mb-8">
                I build Android apps and Go backends. I also research continual learning and contribute to open source.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#projects" className="editorial-button editorial-button-primary group" data-hover>
                  See my work <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                </a>
                <a href="#contact" data-hover className="editorial-link group">Get in touch <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-orbit-art" aria-hidden="true">
                <span className="hero-orbit-ring" />
                <span className="hero-orbit-core" />
                <span className="hero-orbit-satellite" />
              </div>
              <div className="hero-visual-note" aria-hidden="true">
                <span>FIELD NOTES</span>
                <span>BUILD · RESEARCH · REPEAT</span>
              </div>
              <WorkFolio />
              <p className="hero-visual-caption"><span>PERSONAL ARCHIVE</span> A few things I&apos;ve been making</p>
            </div>
          </div>
          <div className="hero-footer">
            <span className="inline-flex items-center gap-2"><span className="availability-dot" aria-hidden="true" /> Available for internships and freelance work</span>
            <a href="#about" className="inline-flex items-center gap-2 hover:text-accent transition-colors" data-hover>More about me <ArrowDownRight className="w-4 h-4" /></a>
          </div>
        </div>
      </ScrollSection>
      <ScrollSection id="about" label="About"><AboutSection /></ScrollSection>
      <ScrollSection id="projects" label="Projects"><ProjectsSection /></ScrollSection>
      <ScrollSection id="open-source" label="Open source"><OpenSourceSection /></ScrollSection>
      <ScrollSection id="experience" label="Experience"><ExperienceSection /></ScrollSection>
      <ScrollSection id="contact" label="Contact"><ContactSection /></ScrollSection>
    </>
  );
}
