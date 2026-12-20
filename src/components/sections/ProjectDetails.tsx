import type { Project } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-8 px-4 py-6 sm:px-6 sm:py-8">
      <div>
        <div className="space-y-4 mb-6 text-sm sm:text-base leading-relaxed text-foreground/85">
          {project.longDescription.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <div className="flex flex-wrap gap-3">
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="editorial-button border-foreground/60 hover:bg-foreground hover:text-background" data-hover>View source <ArrowUpRight className="w-4 h-4" /></a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="editorial-button border-foreground/60 hover:bg-foreground hover:text-background" data-hover>{project.slug === "deepfake-detection" ? "Read full report" : project.slug === "kotlin-cli" ? "View Docker image" : "Live demo"} <ArrowUpRight className="w-4 h-4" /></a>}
        </div>
      </div>
      <div className="border-t lg:border-l lg:border-t-0 border-foreground/25 pt-5 lg:pt-0 lg:pl-6">
        <h4 className="font-display font-semibold text-lg mb-4">Key highlights</h4>
        <ul className="list-disc pl-5 space-y-2 text-sm text-foreground/85 leading-relaxed marker:text-accent">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <h4 className="font-display font-semibold text-lg mt-7 mb-2">Tech stack</h4>
        <p className="text-sm text-foreground/80 leading-relaxed">{project.tech.join(" · ")}</p>
      </div>
    </div>
  );
}
