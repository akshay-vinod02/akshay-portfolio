import { useState } from "react";
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { profile } from "../data/content.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const socials = [
    { icon: FaWhatsapp, href: `https://wa.me/${profile.whatsapp}`, label: "WhatsApp" },
    { icon: FaInstagram, href: profile.instagram, label: "Instagram" },
    { icon: FaLinkedin, href: profile.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: profile.github, label: "GitHub" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name required";
    if (!form.message.trim()) newErrors.message = "Message required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    const text = encodeURIComponent(
      `Hi Akshay, I'm ${form.name}${form.email ? ` (${form.email})` : ""}.\n\n${form.message}`
    );
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="relative min-h-0 md:min-h-screen w-full bg-ink rounded-t-[28px] sm:rounded-t-[40px] flex items-center justify-center px-5 sm:px-6 py-14 sm:py-16 md:py-24 overflow-hidden"
    >
      <h2
        className="absolute font-display font-black uppercase text-white/[0.03] select-none text-center leading-none whitespace-nowrap pointer-events-none text-[18vw] sm:text-[22vw] md:text-[25vw]"
        aria-hidden="true"
      >
        CONNECT
      </h2>

      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-6 md:gap-10">
        <div className="text-center">
          <span className="font-mono-tag text-xs uppercase tracking-[0.3em] text-yolk">
            # contact
          </span>
          <h3 className="font-display font-black uppercase text-white text-[14vw] sm:text-[12vw] md:text-[8vw] leading-none tracking-tight mt-2">
            Let's Talk
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white transition-all duration-500 hover:bg-white hover:text-black hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:scale-105"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3.5 md:gap-4 mt-0 md:mt-4">
          <div>
            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1 font-mono-tag">{errors.name}</p>}
          </div>
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition"
          />
          <div>
            <textarea
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition resize-none"
            />
            {errors.message && <p className="text-red-400 text-xs mt-1 font-mono-tag">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="mt-2 py-4 rounded-xl bg-white text-black font-bold uppercase tracking-widest text-sm md:text-xs hover:bg-zinc-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all"
          >
            Send via WhatsApp
          </button>
          <p className="text-center text-zinc-400 text-sm md:text-xs font-mono-tag mt-1">
            or email {profile.email}
          </p>
        </form>
      </div>
    </section>
  );
}
