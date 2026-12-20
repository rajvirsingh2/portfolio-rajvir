import { achievements, skills } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { id: "languages", label: "Languages" },
  { id: "backend", label: "Backend" },
  { id: "mobile", label: "Mobile" },
  { id: "ml", label: "AI & research" },
  { id: "testing", label: "Testing" },
  { id: "devops", label: "Cloud & tooling" },
  { id: "tools", label: "Tools" },
];

const thesisWork = [
  {
    title: "System E",
    detail: "A 13-feature logistic-regression gate predicts when a RAG draft needs verification; local inference takes 1.04 ms with zero LLM tokens.",
  },
  {
    title: "Balanced preset · HotpotQA",
    detail: "39.9% fewer tokens and 55.2% lower latency than full Agentic RAG, with no statistically significant quality difference.",
  },
  {
    title: "Validation",
    detail: "50-answer human audit and a 200-question held-out evaluation; a rewrite-only action is planned for Phase IV.",
  },
];

const recentWork = [
  {
    title: "Android at ACASS",
    description: "Charter booking, 1:1 messaging, and voice calls—plus the async state and network edges that make them reliable.",
  },
  {
    title: "Continual learning",
    description: "Testing how a deepfake detector handles new domains without losing what it learned before.",
  },
  {
    title: "Twaran-25",
    description: "Led a four-person team building the sports festival app, including live schedules, leaderboards, and campus navigation.",
  },
];

export default function AboutSection() {
  return (
    <div className="editorial-container border-t border-foreground/20">
      <h2 className="chapter-heading mb-9">A bit about <em className="text-accent">me.</em></h2>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 mb-16">
        <div>
          <p className="font-display text-2xl sm:text-4xl leading-tight tracking-tight max-w-2xl mb-6">
            I&apos;m studying Information Technology at IIIT Gwalior. Most days I&apos;m working through an Android flow, a backend problem, or a research result that needs another look.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/75 max-w-xl">
            At ACASS, I worked on charter bookings and real-time messaging and calls. For my M.Tech thesis, I built a local classifier that decides when a RAG draft needs the more expensive verification loop.
          </p>
          <div className="mt-7 border-l-2 border-accent pl-4">
            <p className="text-xs uppercase tracking-[.14em] text-foreground/60">Currently studying</p>
            <p className="font-medium mt-1">Integrated B.Tech + M.Tech in Information Technology</p>
            <p className="text-sm text-foreground/65 mt-1">ABV-IIITM, Gwalior · expected May 2027</p>
          </div>
        </div>
        <div className="border-t lg:border-t-0 lg:border-l border-foreground/20 pt-6 lg:pt-0 lg:pl-10">
          <p className="text-xs uppercase tracking-[.14em] text-accent mb-2">M.Tech thesis · Phase III</p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight mb-4">Quantifying the Agentic Tax</h3>
          <ul className="divide-y divide-foreground/15 border-y border-foreground/15">
            {thesisWork.map((item) => (
              <li key={item.title} className="py-3">
                <h4 className="text-sm font-semibold mb-1">{item.title}</h4>
                <p className="text-sm leading-relaxed text-foreground/70">{item.detail}</p>
              </li>
            ))}
          </ul>
          <a href="#contact" className="editorial-link mt-6" data-hover>Say hello <ArrowUpRight className="w-4 h-4" /></a>
        </div>
      </div>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="font-display font-semibold text-xl mb-4">Things I&apos;ve been working on</h3>
          <div className="divide-y divide-foreground/20 border-y border-foreground/20">
            {recentWork.map((item) => (
              <div key={item.title} className="py-4">
                <h4 className="font-semibold text-base mb-1.5">{item.title}</h4>
                <p className="text-sm leading-relaxed text-foreground/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display font-semibold text-xl mb-4">Tools I reach for</h3>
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
      <div className="mt-14 border-t border-foreground/20 pt-6">
        <h3 className="font-display font-semibold text-xl mb-5">A few things outside the code</h3>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <li key={achievement.title}>
              <h4 className="font-semibold text-sm mb-1.5">{achievement.title}</h4>
              <p className="text-sm leading-relaxed text-foreground/70">{achievement.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
