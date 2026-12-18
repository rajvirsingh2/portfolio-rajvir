import { experiences, projects, skills } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Backend" },
  { id: "devops", label: "Cloud & DevOps" },
  { id: "ml", label: "Machine learning" },
  { id: "tools", label: "Tools" },
];

const expertise = [
  { title: "Backend systems", description: "Go microservices, PostgreSQL and Redis, with an emphasis on reliability and performance." },
  { title: "Mobile engineering", description: "Offline-first Kotlin and Jetpack Compose apps, with MVI architecture and careful attention to the user experience." },
  { title: "ML research", description: "Continual learning for evolving deepfake threats, unsupervised pipelines and mitigating catastrophic forgetting." },
];

export default function AboutSection() {
  return (
    <div className="editorial-container border-t border-foreground/20">
      <h2 className="chapter-heading mb-9">A bit about <em className="text-accent">me.</em></h2>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 mb-16">
        <div>
          <p className="font-display text-2xl sm:text-4xl leading-tight tracking-tight max-w-2xl mb-6">
            My background is in backend engineering and Android development, with research in continual learning.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/75 max-w-xl">
            I&apos;m pursuing an integrated B.Tech + M.Tech in Information Technology at IIIT Gwalior (2022–2027). I&apos;ve worked as a software development intern, researched deepfake detection, and led a four-person Android team.
          </p>
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-foreground/20 pt-6 lg:pt-0 lg:pl-10">
          <div className="grid grid-cols-2 gap-5 mb-7">
            <div>
              <p className="font-display text-5xl font-semibold tracking-tight text-blue-ink">{projects.length}+</p>
              <p className="text-sm mt-2 text-foreground/75">Projects shipped</p>
            </div>
            <div>
              <p className="font-display text-5xl font-semibold tracking-tight text-accent">{experiences.length}</p>
              <p className="text-sm mt-2 text-foreground/75">Internships</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-foreground/75 mb-6"><span className="font-semibold text-foreground">Amazon ML Summer School, 2025 &amp; 2026.</span> Selected among the top 3,000 of 100,000+ applicants.</p>
          <a href="#contact" className="editorial-link" data-hover>Let&apos;s work together <ArrowUpRight className="w-4 h-4" /></a>
        </div>
      </div>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="font-display font-semibold text-xl mb-4">What I work on</h3>
          <div className="divide-y divide-foreground/20 border-y border-foreground/20">
            {expertise.map((item) => (
              <div key={item.title} className="py-4">
                <h4 className="font-semibold text-base mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed text-foreground/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display font-semibold text-xl mb-4">Tools I use</h3>
          <dl className="divide-y divide-foreground/20 border-y border-foreground/20">
            {categories.map((category) => (
              <div key={category.id} className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-3 py-3.5">
                <dt className="text-sm font-medium text-foreground/65">{category.label}</dt>
                <dd className="text-sm leading-relaxed text-foreground/90">{skills.filter((skill) => skill.category === category.id).map((skill) => skill.name).join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
