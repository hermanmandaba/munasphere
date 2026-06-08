"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Chip from "@/components/ui/Chip";
import { PROJECTS } from "@/data";

const FILTERS = ["Tous", "Branding", "Campagne digitale", "Community", "Publicité"];

export default function RealisationsSection() {
  const [active, setActive] = useState("Tous");

  const filtered = PROJECTS.filter(
    (p) => active === "Tous" || p.category === active
  );

  return (
    <section id="realisations" className="bg-ink py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-violet/7 rounded-full blur-[160px] pointer-events-none" />

      <Reveal>
        <SectionLabel>Portfolio</SectionLabel>
      </Reveal>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-snow">
            Nos{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #EA580C, #FDBA74)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              réalisations
            </span>
          </h2>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.15} direction="left">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`font-body text-[0.68rem] tracking-[0.14em] uppercase px-5 py-2.5 border transition-all duration-300 cursor-pointer ${
                  active === f
                    ? "bg-gradient-to-r from-violet to-violet-bright border-violet-bright text-white shadow-[0_0_16px_rgba(234,88,12,0.4)]"
                    : "border-snow/20 text-snow-2/75 hover:border-violet/50 hover:text-snow hover:bg-violet/8"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Projects grid */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        style={{ gridAutoRows: "290px" }}
      >
        {filtered.map((project, i) => (
          <Reveal
            key={project.id}
            delay={i * 0.08}
            className={project.wide ? "md:col-span-2" : ""}
          >
            <div
              className="group relative overflow-hidden border border-snow/12 hover:border-violet/45 transition-all duration-500 cursor-pointer h-full hover:shadow-[0_0_40px_rgba(234,88,12,0.15)]"
              style={{ background: project.bg }}
            >
              {/* Emoji */}
              <div className="absolute inset-0 flex items-center justify-center text-[6rem] opacity-25 group-hover:opacity-15 group-hover:scale-115 transition-all duration-700">
                {project.emoji}
              </div>

              {/* Content overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />

              {/* Category badge */}
              <div className="absolute top-5 left-5">
                <Chip variant="violet">{project.category}</Chip>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                <div className="font-body text-[0.68rem] tracking-[0.16em] uppercase text-violet-soft mb-2 font-medium">
                  {project.client}
                </div>
                <h3 className="font-display text-[1.4rem] font-semibold text-snow mb-2">
                  {project.title}
                </h3>
                <p className="font-body text-[0.85rem] text-snow-2/80 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Chip key={tag} variant="outline">{tag}</Chip>
                  ))}
                </div>
              </div>

              {/* Hover arrow */}
              <div className="absolute top-5 right-5 w-9 h-9 border border-snow/25 flex items-center justify-center text-snow/60 group-hover:text-snow group-hover:border-violet group-hover:bg-violet/25 group-hover:shadow-[0_0_12px_rgba(234,88,12,0.4)] transition-all duration-300">
                →
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
