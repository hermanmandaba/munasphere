import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { TEAM } from "@/data";

export default function TeamSection() {
  return (
    <section id="equipe" className="bg-ink-3 py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-violet/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[350px] h-[350px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <Reveal>
        <SectionLabel>Les visages</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-snow mb-4">
          L&apos;équipe{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #EA580C, #FDBA74)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            munas&apos;phere
          </span>
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="font-body text-[1rem] text-snow-2/82 max-w-[480px] mb-16 leading-relaxed">
          Des passionnés qui allient créativité, rigueur stratégique et amour des marques africaines.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TEAM.map((member, i) => (
          <Reveal key={member.name} delay={i * 0.1}>
            <div className="group border border-snow/12 hover:border-snow/25 bg-ink-2 hover:bg-ink-4 p-7 transition-all duration-400 relative overflow-hidden">
              {/* Top color accent strip */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: member.color }}
              />

              {/* Avatar */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center font-display text-[1.15rem] font-semibold text-ink mb-6 group-hover:scale-105 transition-all duration-300 shadow-lg"
                style={{
                  backgroundColor: member.color,
                  boxShadow: `0 0 20px ${member.color}40`,
                }}
              >
                {member.initials}
              </div>

              {/* Name */}
              <h3 className="font-display text-[1.08rem] font-semibold text-snow mb-1.5">
                {member.name}
              </h3>

              {/* Role */}
              <div
                className="font-body text-[0.67rem] tracking-[0.1em] uppercase mb-5 font-medium"
                style={{ color: member.color }}
              >
                {member.role}
              </div>

              {/* Bio */}
              <p className="font-body text-[0.83rem] text-snow-2/75 leading-relaxed">
                {member.bio}
              </p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[1.5px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ backgroundColor: member.color }}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
