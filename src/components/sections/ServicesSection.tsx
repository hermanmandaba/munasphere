import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Chip from "@/components/ui/Chip";
import { SERVICES } from "@/data";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-ink py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-violet/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-violet-soft/5 rounded-full blur-[120px] pointer-events-none" />

      <Reveal>
        <SectionLabel>Ce que nous faisons</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-snow mb-4">
          Services &{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #EA580C, #FDBA74)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            expertises
          </span>
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="font-body text-[1rem] text-snow-2/80 max-w-[500px] mb-16 leading-relaxed">
          Une gamme complète de services pour construire, activer et faire grandir votre marque dans l&apos;environnement digital.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-violet/20">
        {SERVICES.map((service, i) => (
          <Reveal key={service.number} delay={i * 0.06}>
            <div className="bg-ink p-9 group hover:bg-ink-3 transition-all duration-400 relative overflow-hidden h-full border-0">
              {/* Number watermark */}
              <span className="absolute top-4 right-6 font-display text-[4rem] font-semibold text-violet/20 leading-none select-none group-hover:text-violet/35 transition-colors duration-300">
                {service.number}
              </span>

              {/* Icon with glow container */}
              <div className="w-12 h-12 rounded-xl bg-violet/15 border border-violet/30 flex items-center justify-center text-[1.4rem] text-violet-soft mb-6 group-hover:scale-110 group-hover:bg-violet/25 group-hover:shadow-[0_0_20px_rgba(234,88,12,0.3)] transition-all duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-[1.25rem] font-semibold text-snow mb-3 group-hover:text-violet-soft transition-colors duration-300">
                {service.title}
              </h3>

              {/* Desc */}
              <p className="font-body text-[0.88rem] text-snow-2/75 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <Chip key={tag} variant="violet">{tag}</Chip>
                ))}
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet via-violet-soft to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
