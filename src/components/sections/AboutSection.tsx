import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { PROCESS_STEPS } from "@/data";

export default function AboutSection() {
  return (
    <section id="apropos" className="bg-ink-2 py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-[300px] h-[300px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-28">
        {/* Left */}
        <div>
          <Reveal>
            <SectionLabel>Notre histoire</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.8rem)] font-semibold leading-[1.05] tracking-tight text-snow mb-8">
              Nés pour faire du{" "}
              <span className="relative inline-block">
                <span
                  style={{
                    background: "linear-gradient(135deg, #EA580C, #FDBA74)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  bruit
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-violet to-violet-soft/40" />
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-body text-[1rem] text-snow-2/82 leading-[1.85] mb-6">
              munas&apos;phere est née d&apos;une conviction simple : les marques africaines méritent une communication à la hauteur de leur ambition. Fondée à Bangui, nous opérons à l&apos;intersection de la créativité, de la stratégie et de la data.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="font-body text-[1rem] text-snow-2/82 leading-[1.85] mb-10">
              Notre approche est résolument humaine et orientée résultats. Nous ne vendons pas des prestations — nous construisons des partenariats durables fondés sur la confiance et la performance.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-wrap gap-3">
              {["Stratégie first", "Data-driven", "100% sur mesure", "Impact mesurable"].map((tag) => (
                <span
                  key={tag}
                  className="font-body text-[0.7rem] tracking-[0.12em] uppercase px-4 py-2.5 border border-violet/45 text-violet-soft bg-violet/8 hover:bg-violet/15 hover:border-violet/70 transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: visual block */}
        <Reveal delay={0.15} direction="left">
          <div className="relative">
            <div
              className="aspect-[4/3] flex items-center justify-center relative overflow-hidden border border-violet/25"
              style={{
                background: "linear-gradient(135deg, #0D0D1A 0%, #1A1A2E 35%, #431407 70%, #7C2D12 100%)",
              }}
            >
              {/* Animated grid overlay */}
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage: "linear-gradient(rgba(234,88,12,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(234,88,12,0.8) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Decorative sphere/orbit */}
              <div className="relative w-44 h-44">
                <div className="absolute inset-0 rounded-full border border-violet/50 animate-[rotateSlow_20s_linear_infinite] shadow-[0_0_30px_rgba(234,88,12,0.2)]">
                  <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-violet shadow-[0_0_10px_rgba(234,88,12,1)]" />
                </div>
                <div className="absolute inset-6 rounded-full border border-violet-soft/30 animate-[rotateSlow_14s_linear_infinite_reverse]">
                  <div className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(6,198,232,0.8)]" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display text-[3rem] font-bold"
                    style={{
                      background: "linear-gradient(135deg, #FDBA74, #EA580C)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    M
                  </span>
                </div>
              </div>

              {/* Floating labels */}
              <div className="absolute top-5 left-5 border border-violet/40 bg-ink/85 px-3.5 py-2.5 backdrop-blur-sm shadow-[0_0_12px_rgba(234,88,12,0.2)]">
                <div className="font-body text-[0.62rem] tracking-[0.15em] uppercase text-violet-soft font-medium">Stratégie</div>
              </div>
              <div className="absolute bottom-5 right-5 border border-accent-cyan/40 bg-ink/85 px-3.5 py-2.5 backdrop-blur-sm shadow-[0_0_12px_rgba(6,198,232,0.15)]">
                <div className="font-body text-[0.62rem] tracking-[0.15em] uppercase text-accent-cyan font-medium">Digital</div>
              </div>
              <div className="absolute top-5 right-5 border border-accent-rose/40 bg-ink/85 px-3.5 py-2.5 backdrop-blur-sm shadow-[0_0_12px_rgba(244,63,94,0.15)]">
                <div className="font-body text-[0.62rem] tracking-[0.15em] uppercase text-accent-rose font-medium">Création</div>
              </div>
            </div>

            {/* Year badge */}
            <div className="absolute -bottom-5 -left-5 bg-gradient-to-br from-violet to-violet-bright px-7 py-5 shadow-[0_8px_30px_rgba(234,88,12,0.4)]">
              <div className="font-display text-[2rem] font-semibold text-white leading-none">2021</div>
              <div className="font-body text-[0.6rem] tracking-[0.12em] uppercase text-white/75 mt-1">Fondée</div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Process steps */}
      <div>
        <Reveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="w-10 h-[1.5px] bg-gradient-to-r from-violet to-violet-soft" />
            <span className="font-body text-[0.68rem] tracking-[0.25em] uppercase text-violet-soft font-medium">Notre méthode</span>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.1}>
              <div className="relative group border border-snow/8 hover:border-violet/35 bg-ink-3/50 hover:bg-ink-3 p-7 transition-all duration-400">
                {/* Connector line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+1px)] w-6 h-[1px] bg-violet/30 group-hover:bg-violet/70 transition-colors duration-300 z-10" />
                )}
                <div
                  className="font-display text-[3.5rem] font-semibold leading-none mb-5 group-hover:opacity-80 transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(234,88,12,0.35), rgba(253,186,116,0.25))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {step.num}
                </div>
                <h4 className="font-display text-[1.1rem] font-semibold text-snow mb-3 group-hover:text-violet-soft transition-colors duration-300">
                  {step.title}
                </h4>
                <p className="font-body text-[0.85rem] text-snow-2/75 leading-relaxed">
                  {step.desc}
                </p>
                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
