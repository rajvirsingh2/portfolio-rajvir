import { experiences } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <div className="editorial-container border-t border-foreground/20">
      <h2 className="chapter-heading mb-5">Experience.</h2>
      <p className="text-base sm:text-lg text-foreground/75 leading-relaxed max-w-xl mb-10">I&apos;ve worked on Android booking and calling flows, studied continual learning for deepfake detection, and led the team behind Twaran-25.</p>
      <ol className="border-y border-foreground/20 divide-y divide-foreground/20">
        {experiences.map((experience) => (
          <li key={`${experience.company}-${experience.role}`} className="grid sm:grid-cols-[12rem_1fr] gap-4 sm:gap-10 py-7 sm:py-9">
            <div className="text-sm text-foreground/70 pt-1">
              <p>{experience.period}</p>
              <p className="font-semibold text-accent mt-1">{experience.company}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight mb-4">{experience.role}</h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-foreground/80 leading-relaxed list-disc pl-5 marker:text-accent">
                {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <p className="mt-5 text-xs sm:text-sm text-foreground/65 leading-relaxed">{experience.tech.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
