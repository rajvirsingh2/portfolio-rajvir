"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiInstagram, SiLeetcode } from "react-icons/si";

const email = "rajvirsingh1009f@gmail.com";
const socials = [
  { icon: FaLinkedin, name: "LinkedIn", handle: "rajvir-singh", href: "https://www.linkedin.com/in/rajvir-singh-007303257/" },
  { icon: FaGithub, name: "GitHub", handle: "rajvirsingh2", href: "https://github.com/rajvirsingh2" },
  { icon: SiLeetcode, name: "LeetCode", handle: "vir_s_ingh", href: "https://leetcode.com/u/vir_s_ingh" },
  { icon: SiInstagram, name: "Instagram", handle: "@rajvir_s_ingh", href: "https://www.instagram.com/rajvir_s_ingh/" },
];

export default function ContactSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <div className="editorial-container">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
        <div className="min-w-0">
          <h2 className="chapter-heading mb-6">Let&apos;s <em>talk.</em></h2>
          <p className="text-lg leading-relaxed text-foreground/85 max-w-xl mb-8">I&apos;m open to internships, freelance work and interesting conversations about backend systems, Android development and ML.</p>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`} target="_blank" rel="noopener noreferrer" className="inline-flex flex-wrap items-baseline gap-2 text-xl sm:text-3xl font-display font-semibold tracking-tight underline underline-offset-4 break-all hover:text-accent transition-colors" data-hover>
            {email} <ArrowUpRight className="w-5 h-5 shrink-0" />
          </a>
          <div className="flex flex-wrap gap-4 items-center mt-5">
            <button type="button" data-hover onClick={copyEmail} aria-label={copyStatus === "copied" ? "Email copied to clipboard" : copyStatus === "error" ? "Try copying email again" : "Copy email to clipboard"} className="editorial-button border-foreground/60 hover:bg-foreground hover:text-background cursor-pointer">
              {copyStatus === "copied" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copyStatus === "copied" ? "Copied" : "Copy email"}
            </button>
            <span className="text-sm text-foreground/80">Usually reply within a day.</span>
            <span role="status" aria-live="polite" aria-atomic="true" className="text-sm text-foreground/85">
              {copyStatus === "copied" ? "Email address copied." : copyStatus === "error" ? "Could not copy. Select the email address above instead." : ""}
            </span>
          </div>
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold mb-4">Elsewhere</h3>
          <div className="border-y border-foreground/30 divide-y divide-foreground/30">
            {socials.map(({ icon: Icon, name, handle, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" data-hover className="group flex items-center gap-3 py-4 hover:text-accent transition-colors">
                <Icon className="w-5 h-5 shrink-0" />
                <span className="font-medium">{name}</span>
                <span className="ml-auto text-sm text-foreground/75 truncate">{handle}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <footer className="flex flex-wrap justify-between items-center gap-4 border-t border-foreground/30 mt-16 pt-5 text-sm text-foreground/80">
        <span>Rajvir Singh · Chandigarh, India</span>
        <a href="#home" className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-accent" data-hover>Back to top <ArrowUpRight className="w-4 h-4" /></a>
      </footer>
    </div>
  );
}
