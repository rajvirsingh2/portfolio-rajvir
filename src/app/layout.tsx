import type { Metadata } from "next";
import Script from "next/script";
import { Inter, JetBrains_Mono, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { ConsoleEasterEgg } from "@/components/ui/ConsoleEasterEgg";
import { ReactiveBackground } from "@/components/ui/ReactiveBackground";
import { ScrollNavigation } from "@/components/layout/ScrollNavigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rajvir Singh | Software Engineer",
    template: "%s | Rajvir Singh",
  },
  description: "Portfolio of Rajvir Singh — Software Engineer specializing in Backend, Mobile & Machine Learning.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${editorial.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen">
        <a className="skip-to-content" href="#main-content">Skip to content</a>
        {/* Honor the visitor's stored preference before the page paints. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');var c=document.documentElement.classList;if(t==='light')c.remove('dark');else if(t==='dark')c.add('dark');}catch(e){}})();`}
        </Script>
        <ScrollNavigation>
          <Navbar />
          <ReactiveBackground />
          <main id="main-content" tabIndex={-1} className="pt-20">{children}</main>
        </ScrollNavigation>
        <div className="site-intro" aria-hidden="true">
          <span className="site-intro-mark">RS<span>.</span></span>
        </div>
        <ConsoleEasterEgg />
      </body>
    </html>
  );
}
