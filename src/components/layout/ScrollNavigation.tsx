"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export const sectionIds = ["home", "about", "projects", "open-source", "experience", "contact"] as const;
export type SectionId = typeof sectionIds[number];

const ActiveSectionContext = createContext<SectionId>("home");

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

export function scrollToSection(section: SectionId) {
  const target = document.getElementById(section);
  if (!target) return;

  if (window.location.hash !== `#${section}`) {
    window.location.hash = section;
  } else {
    target.scrollIntoView({ block: "start" });
  }
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Map physical scroll position to camera depth, pitch and yaw. The section
 * remains flat while its content is being read, even when it is taller than the viewport. */
function updateFlight(content: HTMLElement, bounds: DOMRect, index: number, viewport: number, reduced: boolean) {
  const readingEdge = Math.min(130, viewport * 0.2);
  const incoming = clamp((bounds.top - readingEdge) / (viewport - readingEdge));
  const outgoing = clamp((viewport * 0.36 - bounds.bottom) / (viewport * 0.36));
  const distance = reduced ? 0 : Math.max(incoming, outgoing);

  if (distance < 0.008) {
    content.style.removeProperty("transform");
    content.style.removeProperty("transform-origin");
    content.style.removeProperty("opacity");
    return;
  }

  const entering = incoming >= outgoing;
  const direction = entering ? 1 : -1;
  const side = index % 2 === 0 ? 1 : -1;
  // Keep the chapter settled while it is readable, then ease it into the next plane.
  const depth = distance * distance * (3 - 2 * distance);
  const roll = side * direction * 3.5 * depth;
  content.style.transformOrigin = entering ? "center top" : "center bottom";
  content.style.transform = `perspective(1280px) translate3d(${(side * direction * 84 * depth).toFixed(2)}px, ${(direction * 108 * depth).toFixed(2)}px, ${(-610 * depth).toFixed(2)}px) scale(${(1 - 0.035 * depth).toFixed(3)}) rotateX(${(-direction * 30 * depth).toFixed(2)}deg) rotateY(${(side * direction * 14 * depth).toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg)`;
  content.style.opacity = (1 - 0.24 * depth).toFixed(3);
}

/** Tracks the visible chapter and moves the 3D camera with actual scroll position. */
export function ScrollNavigation({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>("home");

  useEffect(() => {
    const sections = sectionIds.map((id) => {
      const element = document.getElementById(id);
      return { id, element, content: element?.querySelector<HTMLElement>(".portfolio-section-content") ?? null };
    });
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const scrollableHeight = document.documentElement.scrollHeight - viewport;
      const scrollProgress = scrollableHeight > 0 ? clamp(window.scrollY / scrollableHeight) : 0;
      document.documentElement.style.setProperty("--scroll-progress", scrollProgress.toFixed(4));
      const readingLine = Math.min(170, viewport * 0.3);
      let current: SectionId = "home";
      const bounds = sections.map((section) => section.element?.getBoundingClientRect());
      sections.forEach((section, index) => {
        const rect = bounds[index];
        if (!rect) return;
        if (rect.top <= readingLine) current = section.id;
        if (section.content) updateFlight(section.content, rect, index, viewport, reducedMotion.matches);
      });
      if (sections.at(-1)?.element && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
        current = "contact";
      }
      setActiveSection(current);
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
    const main = document.querySelector("main");
    if (main) resizeObserver?.observe(main);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <ActiveSectionContext.Provider value={activeSection}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ActiveSectionContext.Provider>
  );
}

/** Each chapter has a stable scroll anchor and an independently movable plane. */
export function ScrollSection({ id, label, children }: { id: SectionId; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`portfolio-section chapter-${id}`}>
      <div className="portfolio-section-content">{children}</div>
    </section>
  );
}
