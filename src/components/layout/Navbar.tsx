"use client";

import { useActiveSection } from "@/components/layout/ScrollNavigation";
import { usePathname } from "next/navigation";
import { Home, User, FolderGit2, Briefcase, Mail, GitPullRequest } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const links = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "open-source", label: "Open Source", icon: GitPullRequest },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

export function Navbar() {
  const activeSection = useActiveSection();
  const anchorPrefix = usePathname() === "/" ? "#" : "/#";

  return (
    <nav aria-label="Main navigation" className="portfolio-navbar fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-[1200px] flex h-16 items-center justify-between gap-0 sm:gap-2 px-3 sm:px-6 lg:px-14">
        <a href={`${anchorPrefix}home`} data-hover aria-label="Home" aria-current={activeSection === "home" ? "location" : undefined} className="font-display font-bold tracking-tight text-xl shrink-0 py-2">
          RS<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex items-center gap-1 lg:gap-4 h-full">
          {links.map((link) => {
            const active = activeSection === link.id;
            return <a key={link.id} href={`${anchorPrefix}${link.id}`} data-hover aria-current={active ? "location" : undefined} className={`nav-text-link ${active ? "nav-current" : ""}`}>{link.label}</a>;
          })}
        </div>
        <div className="flex md:hidden items-center gap-0 sm:gap-2">
          {links.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`${anchorPrefix}${id}`} data-hover aria-label={label} aria-current={activeSection === id ? "location" : undefined} className={`nav-icon-link ${id === "home" ? "hidden sm:grid" : "grid"} ${activeSection === id ? "nav-current" : ""}`}>
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
