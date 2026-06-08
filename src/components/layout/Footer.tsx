import { NAV_LINKS } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-ink-2 border-t border-violet/20">
      <div className="px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-violet to-violet-bright flex items-center justify-center text-[0.65rem] font-display font-bold text-white shadow-[0_0_14px_rgba(234,88,12,0.45)]">
                M
              </span>
              <span className="font-display text-[1.15rem] font-semibold tracking-tight text-snow">
                munas<span className="text-violet-soft">&apos;</span>phere
              </span>
            </div>
            <p className="font-body text-[0.88rem] text-snow-2/78 leading-relaxed max-w-[270px]">
              Agence de conseil en communication & marketing digital. Nous amplifions les marques qui veulent faire du bruit.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="font-body text-[0.68rem] tracking-[0.2em] uppercase text-violet-soft mb-5 font-medium">Navigation</div>
            <ul className="space-y-3.5 list-none">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-[0.88rem] text-snow-2/75 hover:text-snow no-underline transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-body text-[0.68rem] tracking-[0.2em] uppercase text-violet-soft mb-5 font-medium">Contact</div>
            <div className="space-y-2.5">
              <div className="font-body text-[0.88rem] text-snow-2/78">hello@munasphere.com</div>
              <div className="font-body text-[0.88rem] text-snow-2/78">+236 XX XX XX XX</div>
              <div className="font-body text-[0.88rem] text-snow-2/78">Bangui, RCA</div>
            </div>
            <div className="flex gap-3 mt-7">
              {[
                { key: "in", label: "LinkedIn" },
                { key: "fb", label: "Facebook" },
                { key: "ig", label: "Instagram" },
              ].map((s) => (
                <a
                  key={s.key}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 border border-snow/18 bg-ink-3 flex items-center justify-center font-body text-[0.68rem] text-snow-2/70 hover:border-violet/60 hover:text-violet-soft hover:bg-violet/12 transition-all duration-300 no-underline"
                >
                  {s.key}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-snow/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-body text-[0.74rem] text-snow-muted/70">
            © 2025 munas&apos;phere — Tous droits réservés
          </div>
          <div className="font-body text-[0.74rem] text-snow-muted/70">
            Bangui, République Centrafricaine
          </div>
        </div>
      </div>
    </footer>
  );
}
