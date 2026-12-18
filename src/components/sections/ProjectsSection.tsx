"use client";

import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { projects } from "@/lib/data";
import ProjectDetails from "./ProjectDetails";

export default function ProjectsSection() {
  useEffect(() => {
    const revealLinkedProject = () => {
      if (!window.location.hash.startsWith("#project-")) return;
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    };
    revealLinkedProject();
    window.addEventListener("hashchange", revealLinkedProject);
    return () => window.removeEventListener("hashchange", revealLinkedProject);
  }, []);

  return (
    <div className="editorial-container">
      <h2 className="chapter-heading mb-5">Selected <em>work.</em></h2>
      <p className="text-lg leading-relaxed text-foreground/80 max-w-2xl mb-10">Android apps, backend services, an ML research thesis and a developer toolkit. Open a project for the details.</p>
      <div className="divide-y divide-foreground/30 border-y border-foreground/30">
        {projects.map((project) => (
          <details id={`project-${project.slug}`} key={project.slug} className="project-details group relative">
            <summary className="grid grid-cols-[1fr_auto] md:grid-cols-[10rem_1fr_2.5rem] gap-x-4 gap-y-2 md:gap-x-8 cursor-pointer list-none py-6 px-1 sm:px-3 hover:bg-foreground/[0.05] transition-colors" data-hover>
              <p className="col-span-1 text-xs sm:text-sm text-foreground/75 md:pt-1">{project.period}</p>
              <div className="col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1 min-w-0">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-2">{project.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-foreground/85 max-w-2xl mb-3">{project.description}</p>
                <p className="text-xs sm:text-sm text-foreground/70">{project.tech.slice(0, 4).join(" · ")}</p>
              </div>
              <ChevronDown className="col-start-2 row-start-1 md:col-start-3 w-5 h-5 justify-self-end mt-1 group-open:rotate-180 transition-transform" aria-hidden="true" />
            </summary>
            <div className="border-t border-foreground/25"><ProjectDetails project={project} /></div>
          </details>
        ))}
      </div>
    </div>
  );
}
