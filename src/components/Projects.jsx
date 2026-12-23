import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaLock, FaExternalLinkAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, profile } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative bg-paper text-zinc-900 py-14 sm:py-20 md:py-36 px-5 sm:px-6 md:px-12 overflow-hidden"
    >
      {/* Background Watermark */}
      <h2
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black uppercase text-black/[0.055] select-none whitespace-nowrap tracking-wider pointer-events-none"
        style={{ fontSize: "19vw" }}
        aria-hidden="true"
      >
        MY WORK
      </h2>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-zinc-500 block mb-3 md:mb-4">
              - FEATURED WORK
            </span>
            <h3 className="font-display text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-[0.88] tracking-tighter">
              SELECTED
              <br />
              <span className="text-transparent [-webkit-text-stroke:1.8px_#0a0a0a] md:[-webkit-text-stroke:2.5px_#0a0a0a]">
                PROJECTS
              </span>
            </h3>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="self-start md:self-auto mt-5 md:mt-0 px-6 py-3 rounded-full bg-yolk text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-yolklight transition-all shadow-md"
          >
            View GitHub <FiArrowUpRight size={14} />
          </a>
        </div>

        {/* desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} refCb={(el) => (cardsRef.current[i] = el)} />
          ))}
        </div>

        {/* mobile carousel */}
        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hidden-scrollbar -mx-5 sm:-mx-6 px-[6vw] pb-4">
            {projects.map((p) => (
              <div key={p.title} className="snap-center shrink-0 w-[88vw] max-w-[360px]">
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
          <p className="font-mono-tag text-[11px] uppercase tracking-[0.25em] text-zinc-500 text-center mt-2">
            ← Swipe to explore →
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, refCb }) {
  // Determine top-right icon
  let rightIcon = null;
  if (project.iconType === "code") {
    rightIcon = (
      <div className="w-8 h-8 rounded-full border border-yolk/30 flex items-center justify-center text-yolk font-mono text-xs font-bold bg-yolk/[0.03]">
        {"{}"}
      </div>
    );
  } else if (project.iconType === "django") {
    rightIcon = (
      <div className="w-8 h-8 rounded-full border border-emerald-500/30 flex items-center justify-center text-emerald-500 font-mono text-xs font-bold bg-emerald-500/[0.03]">
        dj
      </div>
    );
  } else if (project.iconType === "lock") {
    rightIcon = (
      <div className="w-8 h-8 rounded-full border border-purple-500/30 flex items-center justify-center text-purple-500 bg-purple-500/[0.03]">
        <FaLock size={11} />
      </div>
    );
  }

  // Get color styles for top left tag
  let tagColorClass = "text-yolk bg-yolk/10";
  if (project.tag === "WEB APP") tagColorClass = "text-emerald-400 bg-emerald-500/10";
  if (project.tag === "SECURITY") tagColorClass = "text-purple-400 bg-purple-500/10";

  // card colour accent (top-left glow)
  const accent = project.color;

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      ref={refCb}
      className="group relative rounded-[28px] p-6 sm:p-7 h-[395px] sm:h-[430px] md:h-[460px] flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 transition-all duration-300"
      style={{
        background: "rgba(15,15,18,0.92)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: `0 16px 36px rgba(0,0,0,0.28), inset 0 0 60px ${accent}18`,
      }}
    >
      {/* Top-left colour tint that bleeds with the backdrop */}
      <div
        className="absolute -top-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-40 pointer-events-none z-0 animate-liquid-1"
        style={{ background: accent }}
      />

      {/* Hover overlay with button */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20 rounded-[28px]">
        <div className="px-5 py-2.5 rounded-full bg-yolk text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <FaExternalLinkAlt size={10} /> View Project
        </div>
      </div>

      <div className="relative z-10">
        {/* Top badge and icon */}
        <div className="flex justify-between items-center mb-6">
          <span className={`font-mono-tag text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full ${tagColorClass}`}>
            {project.tag}
          </span>
          {rightIcon}
        </div>

        {/* Title & Description */}
        <h4 className="font-display text-[26px] md:text-2xl font-bold text-white tracking-tight leading-snug">{project.title}</h4>
        <p className="text-zinc-300 md:text-zinc-400 text-sm md:text-xs mt-3 leading-relaxed">{project.description}</p>
      </div>

      {/* Tech Stack at the bottom */}
      <div className="relative z-10 pt-4 border-t border-white/[0.08] mt-4">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono-tag text-[10px] md:text-[9px] uppercase tracking-wider text-zinc-400">
            TECH STACK
          </span>
          <span className="md:hidden font-mono-tag text-[11px] uppercase tracking-wider text-yolk flex items-center gap-1">
            View <FiArrowUpRight size={12} />
          </span>
        </div>
        <div className="flex flex-wrap gap-2 md:gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-zinc-200 md:text-zinc-300 text-[11px] md:text-[10px] px-3 md:px-2.5 py-1 md:py-0.5 rounded-full font-mono-tag"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
