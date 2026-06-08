import { MARQUEE_ITEMS } from "@/data";

export default function MarqueeStrip() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative border-y border-violet/30 bg-ink-2 py-4 overflow-hidden">
      {/* Left and right fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ink-2 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ink-2 to-transparent z-10 pointer-events-none" />
      <div className="inline-flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-5 font-body text-[0.68rem] tracking-[0.22em] uppercase text-snow-2/80 px-7">
            {item}
            <span className="text-violet-soft text-[0.55rem] drop-shadow-[0_0_4px_rgba(234,88,12,0.8)]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
