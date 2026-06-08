"use client";

import { useEffect, useState } from "react";
import { STATS } from "@/data";

const WORDS = ["Communication.", "Marketing.", "Croissance.", "Influence."];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = WORDS[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % WORDS.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-12 pt-28"
    >
      {/* Main ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full bg-violet/15 blur-[140px] animate-glowPulse pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent-cyan/8 blur-[120px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/3 w-[300px] h-[300px] rounded-full bg-violet-bright/8 blur-[100px] pointer-events-none" />

      {/* Grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(234,88,12,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(234,88,12,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-violet/20 to-transparent pointer-events-none hidden lg:block" />

      {/* Floating availability badge */}
      <div className="absolute top-28 right-6 md:right-12 hidden md:flex items-center gap-2.5 border border-violet/35 bg-violet/10 px-4 py-2.5 backdrop-blur-sm">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_6px_rgba(74,222,128,0.8)]" />
        <span className="font-body text-[0.65rem] tracking-[0.15em] uppercase text-snow-2/85">
          Disponible pour de nouveaux projets
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl">
        {/* Eyebrow */}
        <div
          className="flex items-center gap-3 mb-8 opacity-0"
          style={{ animation: "fadeUp 0.8s 0.1s cubic-bezier(0.16,1,0.3,1) forwards" }}
        >
          <span className="w-10 h-[1.5px] bg-gradient-to-r from-violet to-violet-soft" />
          <span className="font-body text-[0.68rem] tracking-[0.25em] uppercase text-violet-soft font-medium">
            Agence de communication & marketing digital
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-semibold leading-[1.0] mb-8 opacity-0"
          style={{ animation: "fadeUp 0.9s 0.2s cubic-bezier(0.16,1,0.3,1) forwards" }}
        >
          <span className="block text-[clamp(3rem,8vw,7rem)] text-snow tracking-tight">
            Amplifions votre
          </span>
          <span className="block text-[clamp(3rem,8vw,7rem)] tracking-tight">
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #EA580C, #FDBA74)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {displayed}
            </span>
            <span className="inline-block w-[4px] h-[0.85em] bg-violet-soft ml-2 align-middle animate-blink shadow-[0_0_12px_rgba(234,88,12,0.8)]" />
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="font-body text-[1.1rem] text-snow-2/85 leading-[1.75] max-w-[560px] mb-12 opacity-0"
          style={{ animation: "fadeUp 0.9s 0.35s cubic-bezier(0.16,1,0.3,1) forwards" }}
        >
          munas&apos;phere transforme vos ambitions en résultats mesurables. Stratégie, création, activation — nous construisons les marques de demain.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 mb-20 opacity-0"
          style={{ animation: "fadeUp 0.9s 0.45s cubic-bezier(0.16,1,0.3,1) forwards" }}
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="flex items-center gap-3 bg-gradient-to-r from-violet to-violet-bright text-white font-body text-[0.78rem] tracking-[0.12em] uppercase px-9 py-4 no-underline transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,88,12,0.65)] hover:-translate-y-1 hover:scale-[1.02]"
          >
            Démarrer un projet
            <span className="text-[1rem]">→</span>
          </a>
          <a
            href="#realisations"
            onClick={(e) => { e.preventDefault(); document.querySelector("#realisations")?.scrollIntoView({ behavior: "smooth" }); }}
            className="flex items-center gap-3 border border-snow/30 hover:border-violet/60 bg-white/5 hover:bg-violet/10 text-snow/90 hover:text-snow font-body text-[0.78rem] tracking-[0.12em] uppercase px-9 py-4 no-underline transition-all duration-300 hover:-translate-y-1"
          >
            Nos réalisations
          </a>
        </div>
      </div>

      {/* Stats row */}
      <div
        className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-snow/15 pt-10 opacity-0"
        style={{ animation: "fadeUp 0.9s 0.6s cubic-bezier(0.16,1,0.3,1) forwards" }}
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="group">
            <div
              className="font-display text-[2.4rem] md:text-[3rem] font-semibold leading-none mb-2 group-hover:text-violet-soft transition-colors duration-300"
              style={{
                background: "linear-gradient(135deg, #F2F0FA, #FDBA74)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.value}
            </div>
            <div className="font-body text-[0.75rem] tracking-[0.1em] uppercase text-snow-muted group-hover:text-snow-2 transition-colors duration-300">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="font-body text-[0.58rem] tracking-[0.2em] uppercase text-snow-2/80">Scroll</span>
        <div className="w-px h-14 bg-gradient-to-b from-violet-soft to-transparent" />
      </div>
    </section>
  );
}
