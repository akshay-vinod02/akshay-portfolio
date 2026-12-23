import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaWhatsapp, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { profile } from "../data/content.js";
import heroTransparent from "../assets/hero-transparent.png";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const textRef = useRef(null);
  const imgRef = useRef(null);
  const rollRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % profile.animatedWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      textRef.current.children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out" }
    );

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.to(imgRef.current, {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.to(textRef.current, {
        y: -50,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const socials = [
    { icon: FaWhatsapp, href: `https://wa.me/${profile.whatsapp}`, color: "hover:text-[#25D366]" },
    { icon: FaInstagram, href: profile.instagram, color: "hover:text-[#E1306C]" },
    { icon: FaLinkedin, href: profile.linkedin, color: "hover:text-[#0A66C2]" },
    { icon: FaGithub, href: profile.github, color: "hover:text-white" },
  ];

  return (
    <section
      id="hero-section"
      className="relative min-h-0 md:min-h-[100svh] w-full bg-zinc-950 flex items-center px-5 sm:px-6 md:px-16 py-14 sm:py-16 md:py-0 overflow-hidden"
    >
      <div className="w-full grid md:grid-cols-2 gap-7 md:gap-16 items-center max-w-7xl mx-auto">
        <div ref={textRef} className="flex flex-col items-center text-center md:items-start md:text-left gap-4 md:gap-6 order-2 md:order-1">
          <span className="font-mono-tag text-[11px] sm:text-xs uppercase tracking-[0.28em] md:tracking-[0.3em] text-yolk">
            {profile.role}
          </span>
          <h1 className="font-display font-black uppercase leading-[0.95] text-[13.5vw] sm:text-[11vw] md:text-[5.5vw] tracking-tight">
            Hello, I'm
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1.5px white" }}>
              {profile.firstName}
            </span>
          </h1>
          <div ref={rollRef} className="h-10 overflow-hidden font-mono-tag text-xl sm:text-2xl text-zinc-400">
            <span className="term-cursor text-yolk">{profile.animatedWords[wordIndex]}</span>
          </div>
          <p className="text-zinc-300 md:text-zinc-400 max-w-md leading-relaxed text-[15px] md:text-base">
            {profile.bio}
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-2">
            {socials.map(({ icon: Icon, href, color }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`w-12 h-12 md:w-11 md:h-11 rounded-full border border-white/15 flex items-center justify-center text-zinc-300 transition-all duration-300 hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] ${color}`}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div ref={imgRef} className="relative flex justify-center md:justify-end order-1 md:order-2">
          <SelfPortrait />
        </div>
      </div>
    </section>
  );
}

function SelfPortrait() {
  const stats = [
    { value: "3+", label: "AI Projects" },
    { value: "MCA", label: "Graduate" },
    { value: "5+", label: "Certifications" },
  ];

  return (
    <div className="flex flex-col items-center gap-4 md:block">
      <div className="relative">
        {/* Decorative concentric background circle 1 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] md:w-[410px] md:h-[410px] rounded-full border border-yolk/15 pointer-events-none z-0" />
        
        {/* Decorative concentric background circle 2 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[335px] h-[335px] sm:w-[375px] sm:h-[375px] md:w-[440px] md:h-[440px] rounded-full border border-yolk/5 pointer-events-none z-0" />

        {/* Floating Badge 1: Top-Left (desktop) */}
        <div 
          className="hidden md:block absolute -top-4 -left-16 bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 shadow-xl select-none z-0 animate-float"
        >
          <span className="font-display font-black text-yolk text-base leading-none">3+</span>
          <span className="font-mono text-[9px] text-zinc-400 tracking-wider font-semibold block mt-0.5 uppercase">AI Projects</span>
        </div>

        {/* Floating Badge 2: Middle-Right (desktop) */}
        <div 
          className="hidden md:block absolute top-[20%] -right-16 bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 shadow-xl select-none z-0 animate-float"
          style={{ animationDelay: "1.3s" }}
        >
          <span className="font-display font-black text-yolk text-base leading-none">MCA</span>
          <span className="font-mono text-[9px] text-zinc-400 tracking-wider font-semibold block mt-0.5 uppercase">Graduate</span>
        </div>

        {/* Floating Badge 3: Bottom-Right (desktop) */}
        <div 
          className="hidden md:block absolute bottom-6 -right-24 bg-zinc-900/90 border border-white/10 rounded-2xl px-5 py-3.5 shadow-xl select-none z-0 animate-float"
          style={{ animationDelay: "2.6s" }}
        >
          <span className="font-display font-black text-yolk text-base leading-none">5+</span>
          <span className="font-mono text-[9px] text-zinc-400 tracking-wider font-semibold block mt-0.5 uppercase">Certifications</span>
        </div>

        {/* Main Portrait Circle */}
        <div 
          className="relative w-[260px] h-[260px] sm:w-[295px] sm:h-[295px] md:w-[350px] md:h-[350px] rounded-full border-2 border-yolk/60 bg-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group z-10"
          style={{
            backgroundImage: 'conic-gradient(#e5e5e5 25%, #ffffff 25% 50%, #e5e5e5 50% 75%, #ffffff 75%)',
            backgroundSize: '20px 20px',
          }}
        >
          <img 
            src={heroTransparent} 
            alt="Akshay Vinod T" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 relative z-10"
          />
        </div>
      </div>

      {/* Clean stats row on mobile (keeps portrait unobstructed) */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-[355px] md:hidden relative z-10">
        {stats.map((st) => (
          <div
            key={st.label}
            className="bg-zinc-900/90 border border-white/10 rounded-xl px-2 py-3 text-center shadow-lg"
          >
            <span className="font-display font-black text-yolk text-lg leading-none block">{st.value}</span>
            <span className="font-mono text-[9px] text-zinc-400 tracking-wider font-semibold block mt-1 uppercase">{st.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
