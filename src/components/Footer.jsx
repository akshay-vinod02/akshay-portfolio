import { profile } from "../data/content.js";
import { FaWhatsapp, FaInstagram, FaLinkedinIn, FaGithub, FaEnvelope, FaLinkedin } from "react-icons/fa";
import heroImg from "../assets/hero.jpg";

const navLinks = ["Home", "About", "Portfolio", "Service", "Contact"];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const socials = [
    { icon: FaWhatsapp, href: `https://wa.me/${profile.whatsapp}` },
    { icon: FaInstagram, href: profile.instagram },
    { icon: FaLinkedinIn, href: profile.linkedin },
    { icon: FaGithub, href: profile.github },
    { icon: FaEnvelope, href: `mailto:${profile.email}` },
  ];

  return (
    <footer className="relative bg-yolk text-black overflow-hidden pt-20 pb-12">
      {/* layered marquee typography */}
      <div className="absolute inset-0 flex flex-col justify-center gap-6 pointer-events-none select-none">
        {[0, 1].map((row) => (
          <div key={row} className="overflow-hidden hidden-scrollbar">
            <div
              className={`flex gap-8 w-max font-display font-black uppercase whitespace-nowrap ${
                row % 2 === 0 ? "marquee-left" : "marquee-right"
              }`}
              style={{
                fontSize: "11vw",
                opacity: 0.05,
                animationDuration: `${30 + row * 6}s`,
              }}
            >
              {Array(6).fill("AI ENGINEER · DATA SCIENTIST · PYTHON DEVELOPER · ★ · ").map((t, i) => (
                <span key={i} className="text-black">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center gap-8 md:gap-10">
        
        {/* Profile Picture */}
        <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-[36px] md:rounded-[42px] bg-zinc-950 p-2 md:p-2.5 flex items-center justify-center shadow-2xl z-20 group hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-500 border border-black/10">
          <div className="w-full h-full rounded-full border-2 border-white/95 overflow-hidden bg-zinc-900 relative">
            <img
              src={heroImg}
              alt="Akshay Vinod T"
              className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Floating CTA Buttons */}
        <div className="flex gap-4 items-center z-20">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3.5 rounded-[18px] bg-[#2563eb] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <FaLinkedin size={15} />
            Follow
          </a>
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3.5 rounded-[18px] border border-black/25 bg-transparent text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-black/5 active:scale-95 transition-all"
          >
            <FaWhatsapp size={15} />
            Message
          </a>
        </div>

        {/* Branding header and Subtitle */}
        <div className="text-center z-10 flex flex-col items-center">
          <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter leading-none text-black select-none">
            akshay<span className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">.ai</span>
          </h1>
          <p className="font-mono text-[9px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-black/80 mt-4 max-w-md md:max-w-none">
            AI ENGINEER • DATA SCIENTIST • PYTHON DEVELOPER
          </p>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-10 font-display text-xs font-bold uppercase tracking-widest mt-2 z-20">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-black/75 hover:text-black transition-colors"
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Social circles */}
        <div className="flex gap-4 items-center justify-center mt-2 z-20">
          {socials.map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full bg-black/10 hover:bg-black/20 text-zinc-950 flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="w-full h-px bg-black/10 rounded-full mt-4" />

        {/* Copyright and Metadata details */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono text-black/60 z-20">
          <p>&copy; {new Date().getFullYear()} Akshay Vinod T. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={`mailto:${profile.email}`} className="hover:text-black transition-colors">
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
