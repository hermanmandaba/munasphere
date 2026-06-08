import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { TESTIMONIALS } from "@/data";

export default function TestimonialsSection() {
  return (
    <section className="bg-ink-2 py-28 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet/6 rounded-full blur-[180px] pointer-events-none" />

      <Reveal>
        <SectionLabel>Témoignages</SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-snow mb-16">
          Ce qu&apos;ils disent{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #EA580C, #FDBA74)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            de nous
          </span>
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.author} delay={i * 0.1}>
            <div className="border border-snow/12 hover:border-violet/35 bg-ink/60 hover:bg-ink-3/80 p-8 relative group transition-all duration-400 h-full flex flex-col hover:shadow-[0_0_30px_rgba(234,88,12,0.1)]">
              {/* Top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-violet/60 via-violet-soft/40 to-transparent" />

              {/* Quote mark */}
              <div
                className="font-display text-[5rem] leading-none mb-2 group-hover:text-violet/45 transition-colors duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(234,88,12,0.35), rgba(253,186,116,0.2))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                &ldquo;
              </div>

              {/* Stars */}
              <div className="text-[0.95rem] mb-4" style={{ color: "#F59E0B" }}>
                ★★★★★
              </div>

              {/* Text */}
              <p className="font-body text-[0.92rem] text-snow-2/88 leading-[1.8] mb-7 flex-grow italic">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3.5 pt-5 border-t border-snow/10">
                <div className="w-10 h-10 rounded-full bg-violet/25 border border-violet/45 flex items-center justify-center font-body text-[0.65rem] text-violet-soft flex-shrink-0 font-medium shadow-[0_0_10px_rgba(234,88,12,0.2)]">
                  {t.initials}
                </div>
                <div>
                  <div className="font-body text-[0.85rem] font-semibold text-snow">{t.author}</div>
                  <div className="font-body text-[0.72rem] text-snow-muted">{t.role}</div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
