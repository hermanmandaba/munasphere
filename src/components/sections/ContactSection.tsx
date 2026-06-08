"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { CONTACT_CHANNELS } from "@/data";

const SERVICES_LIST = [
  "Stratégie de marque",
  "Marketing digital",
  "Création de contenu",
  "Community management",
  "Publicité & média",
  "Conseil & formation",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [toast, setToast] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Veuillez remplir les champs requis (nom, email, message).");
      return;
    }
    const text = encodeURIComponent(
      `*Nouveau projet — munas'phere*\n\n*Nom:* ${form.name}\n*Entreprise:* ${form.company}\n*Email:* ${form.email}\n*Téléphone:* ${form.phone}\n*Service:* ${form.service}\n\n*Message:*\n${form.message}`
    );
    window.open(`https://wa.me/236XXXXXXXX?text=${text}`, "_blank");
    setToast(true);
    setTimeout(() => setToast(false), 4000);
    setForm({ name: "", company: "", email: "", phone: "", service: "", message: "" });
  };

  const inputClass =
    "w-full bg-ink-3 border border-snow/20 focus:border-violet/70 focus:ring-1 focus:ring-violet/30 text-snow px-4 py-3.5 font-body text-[0.9rem] outline-none transition-all duration-300 placeholder:text-snow-muted/55";

  return (
    <section id="contact" className="bg-ink py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative radial */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-violet-soft/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Top CTA banner */}
      <Reveal>
        <div className="border border-violet/35 bg-gradient-to-r from-violet/12 to-violet-soft/5 p-8 md:p-12 mb-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet via-violet-soft to-transparent" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-semibold text-snow leading-tight mb-2">
                Prêt à faire du bruit ?
              </h2>
              <p className="font-body text-snow-2/80 text-[0.98rem]">
                Parlons de votre projet. La première consultation est offerte.
              </p>
            </div>
            <a
              href="https://wa.me/236XXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-3 bg-[#25D366] hover:bg-[#1fb855] text-white font-body text-[0.78rem] tracking-[0.1em] uppercase px-8 py-4 no-underline hover:-translate-y-0.5 transition-all duration-300 shadow-[0_4px_20px_rgba(37,211,102,0.35)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.5)]"
            >
              <span className="text-[1rem]">💬</span>
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-5 gap-16">
        {/* Left info */}
        <div className="lg:col-span-2">
          <Reveal>
            <SectionLabel>Nous contacter</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-snow mb-6">
              Démarrons la{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #EA580C, #FDBA74)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                conversation
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-body text-snow-2/80 text-[0.95rem] leading-relaxed mb-10">
              Que vous ayez un projet précis ou que vous souhaitiez simplement explorer ce que nous pouvons faire ensemble — nous sommes là.
            </p>
          </Reveal>

          <div className="space-y-6">
            {CONTACT_CHANNELS.map((ch, i) => (
              <Reveal key={ch.label} delay={0.2 + i * 0.07}>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 border border-violet/35 bg-violet/10 flex items-center justify-center text-[1.1rem] flex-shrink-0 group-hover:border-violet/60 group-hover:bg-violet/20 transition-all duration-300">
                    {ch.icon}
                  </div>
                  <div>
                    <div className="font-body text-[0.62rem] tracking-[0.2em] uppercase text-violet-soft mb-1.5 font-medium">
                      {ch.label}
                    </div>
                    <div className="font-body text-[0.95rem] text-snow-2/88">{ch.value}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right form */}
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            {[
              { name: "name", label: "Nom complet *", placeholder: "Votre nom" },
              { name: "company", label: "Entreprise", placeholder: "Nom de votre entreprise" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block font-body text-[0.65rem] tracking-[0.18em] uppercase text-snow-2/80 mb-2.5 font-medium">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block font-body text-[0.65rem] tracking-[0.18em] uppercase text-snow-2/80 mb-2.5 font-medium">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="votre@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block font-body text-[0.65rem] tracking-[0.18em] uppercase text-snow-2/80 mb-2.5 font-medium">
                Téléphone
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+236 XX XX XX XX"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block font-body text-[0.65rem] tracking-[0.18em] uppercase text-snow-2/80 mb-2.5 font-medium">
              Service souhaité
            </label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="w-full bg-ink-3 border border-snow/20 focus:border-violet/70 text-snow-2/90 px-4 py-3.5 font-body text-[0.9rem] outline-none transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="">Sélectionnez un service...</option>
              {SERVICES_LIST.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="mb-7">
            <label className="block font-body text-[0.65rem] tracking-[0.18em] uppercase text-snow-2/80 mb-2.5 font-medium">
              Votre message *
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Décrivez votre projet, vos objectifs, votre budget approximatif..."
              className={`${inputClass} h-[140px] resize-none`}
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-violet to-violet-bright hover:from-violet-bright hover:to-violet-soft text-white border-none py-4.5 font-body text-[0.78rem] tracking-[0.15em] uppercase cursor-pointer hover:shadow-[0_0_40px_rgba(234,88,12,0.55)] transition-all duration-300 hover:-translate-y-0.5 py-[1.1rem]"
          >
            Envoyer le message →
          </button>
        </Reveal>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 bg-gradient-to-r from-violet to-violet-bright text-white px-7 py-4 font-body text-[0.78rem] tracking-[0.1em] z-[999] shadow-[0_0_40px_rgba(234,88,12,0.6)] transition-all duration-500 ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
        }`}
      >
        ✓ Message envoyé ! Nous vous recontactons sous 24h.
      </div>
    </section>
  );
}
