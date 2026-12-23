import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { name: "Priya Menon", role: "Project Lead", text: "Akshay picks up new ML concepts fast and ships clean, working code." },
  { name: "Rahul Nair", role: "Peer Developer", text: "Solid full-stack fundamentals — Python backend, React frontend, no shortcuts." },
  { name: "Dr. Sona Thomas", role: "MCA Faculty", text: "One of the more curious students — always digging into the 'why' behind a model." },
  { name: "Vishnu Kumar", role: "Collaborator", text: "Great at breaking a messy dataset problem into a working prototype quickly." },
];

export default function Welcome() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0.05, scale: 0.9 },
        {
          opacity: 0.15,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top 20%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative bg-zinc-950 overflow-hidden">
      {/* screen 1: welcome typography */}
      <div className="relative min-h-0 md:h-screen py-14 md:py-0 flex flex-col items-center justify-center text-center px-5 sm:px-6">
        <h2
          ref={textRef}
          className="absolute font-display font-black uppercase text-white leading-none select-none"
          style={{ fontSize: "22vw" }}
          aria-hidden="true"
        >
          ABOUT
        </h2>
        <div className="relative z-10 max-w-2xl flex flex-col items-center gap-6">
          <span className="font-mono-tag text-xs uppercase tracking-[0.3em] text-yolk">
            # about_me
          </span>
          <p className="text-[26px] sm:text-3xl md:text-4xl font-display font-medium leading-tight text-white">
            MCA graduate building intelligent, real-world software with{" "}
            <span className="text-yolk">Python</span>,{" "}
            <span className="text-yolk">ML</span> &{" "}
            <span className="text-yolk">NLP</span>.
          </p>
          <p className="text-zinc-300 md:text-zinc-400 text-[15px] md:text-base leading-relaxed">
            Passionate about AI and Data Science — eager to apply technical
            skills to solve real problems and keep growing as a developer.
          </p>
        </div>
      </div>

      {/* screen 2: testimonial marquees */}
      <div className="relative py-12 md:py-24 flex flex-col gap-5 md:gap-8 border-t border-white/5">
        <div className="text-center mb-2 md:mb-6 px-4">
          <span className="font-mono-tag text-xs uppercase tracking-[0.3em] text-yolk">
            # client_love
          </span>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-white mt-2">
            What people are saying
          </h3>
        </div>

        <MarqueeRow items={testimonials} direction="left" speed="30s" />
        <MarqueeRow items={[...testimonials].reverse()} direction="right" speed="35s" />
      </div>
    </section>
  );
}

function MarqueeRow({ items, direction, speed }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden hidden-scrollbar">
      <div
        className={`flex gap-4 sm:gap-6 w-max ${direction === "left" ? "marquee-left" : "marquee-right"}`}
        style={{ animationDuration: speed }}
      >
        {doubled.map((t, i) => (
          <div
            key={i}
            className="w-[285px] sm:w-[300px] md:w-[280px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm px-5 sm:px-6 py-5 hover:border-white/20 transition-colors"
          >
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-yolk/20 flex items-center justify-center font-mono-tag text-xs text-yolk">
                {t.name[0]}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-white">{t.name}</p>
                <p className="text-[11px] text-zinc-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
