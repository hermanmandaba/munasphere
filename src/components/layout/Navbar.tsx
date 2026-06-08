"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink/98 backdrop-blur-2xl border-b border-violet/20 py-3 shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
            : "py-6"
        } px-6 md:px-12 flex items-center justify-between`}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); scrollTo("#hero"); }}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-violet to-violet-bright flex items-center justify-center text-[0.65rem] font-display font-bold text-white group-hover:scale-110 transition-transform duration-300 shadow-[0_0_16px_rgba(234,88,12,0.5)]">
            M
          </span>
          <span className="font-display text-[1.15rem] font-semibold tracking-tight text-snow">
            munas<span className="text-violet-soft">&apos;</span>phere
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                className="font-body text-[0.78rem] tracking-[0.08em] uppercase text-snow-2/80 hover:text-snow transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-violet to-violet-soft group-hover:w-full transition-all duration-400" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
          className="hidden md:flex items-center gap-2.5 bg-gradient-to-r from-violet to-violet-bright text-white font-body text-[0.74rem] tracking-[0.1em] uppercase px-6 py-3 transition-all duration-300 hover:shadow-[0_0_28px_rgba(234,88,12,0.65)] hover:-translate-y-0.5 hover:scale-[1.02]"
        >
          Démarrer un projet
          <span className="text-[0.9rem] leading-none">→</span>
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-2"
          aria-label="Menu"
        >
          <span className={`w-6 h-[1.5px] bg-snow block transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
          <span className={`w-6 h-[1.5px] bg-snow block transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : ""}`} />
          <span className={`w-6 h-[1.5px] bg-snow block transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-ink/99 backdrop-blur-2xl flex flex-col items-center justify-center gap-10">
          <div className="absolute inset-0 bg-gradient-to-br from-violet/5 to-transparent pointer-events-none" />
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-snow-2/70 hover:text-snow text-2xl bg-transparent border-none cursor-pointer transition-colors duration-200"
          >
            ✕
          </button>
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              className="font-display text-[2.2rem] font-semibold text-snow/85 hover:text-snow no-underline transition-all duration-300 hover:translate-x-2"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            className="mt-2 bg-gradient-to-r from-violet to-violet-bright text-white font-body text-[0.8rem] tracking-[0.12em] uppercase px-10 py-4 no-underline shadow-[0_0_30px_rgba(234,88,12,0.5)]"
          >
            Démarrer un projet →
          </a>
        </div>
      )}
    </>
  );
}
