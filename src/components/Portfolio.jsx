import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import heroTransparent from "../assets/hero-transparent.png";

const colors = {
  yellow: "#f4c400",
  red: "#b33a2e",
  green: "#3f5b2e",
  purple: "#4a3a6b",
  rose: "#7a3b4e",
  orange: "#a85a1f",
};

export default function Portfolio() {
  const sectionRef = useRef(null);
  const boxRef = useRef(null);
  const [bg, setBg] = useState(colors.yellow);
  const quickX = useRef(null);
  const quickY = useRef(null);

  useEffect(() => {
    quickX.current = gsap.quickTo(boxRef.current, "x", {
      duration: 0.6,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(boxRef.current, "y", {
      duration: 0.6,
      ease: "power3.out",
    });
  }, []);

  const handleMouseMove = (e) => {
    if (!boxRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 110;
    const y = e.clientY - rect.top - 110;
    quickX.current?.(x);
    quickY.current?.(y);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[82svh] md:min-h-[100svh] w-full overflow-hidden flex flex-col items-center justify-center transition-colors duration-700 ease-out md:cursor-crosshair animate-fade-in px-4 pt-24 pb-20 md:py-0"
      style={{ backgroundColor: bg }}
    >




      {/* Massive background typography */}
      <h2
        className="absolute select-none font-display font-black uppercase text-black/[0.07] leading-none whitespace-nowrap pointer-events-none z-0"
        style={{ fontSize: "17vw", letterSpacing: "-0.04em" }}
        aria-hidden="true"
      >
        PORTFOLIO
      </h2>

      {/* Center content (Crop box & showcase info) */}
      <div className="relative z-10 flex flex-col items-center animate-scale-in">
        {/* Crop Box with handles */}
        <div className="relative border border-dashed border-black/35 p-3 w-[285px] h-[285px] sm:w-[310px] sm:h-[310px] md:w-[320px] md:h-[320px] flex items-center justify-center group">
          {/* Resize handles - 8 points */}
          {/* Corners */}
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          {/* Midpoints */}
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
          <div className="w-2.5 h-2.5 bg-white border border-blue-500 rounded-[1px] absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />
 
          {/* Circular avatar with transparent checkerboard background */}
          <div
            className="w-full h-full rounded-full overflow-hidden border border-black/15 shadow-[0_25px_55px_rgba(0,0,0,0.22)] relative z-10"
            style={{
              backgroundImage:
                "conic-gradient(#e5e5e5 25%, #ffffff 25% 50%, #e5e5e5 50% 75%, #ffffff 75%)",
              backgroundSize: "20px 20px",
            }}
          >
            <img
              src={heroTransparent}
              alt="Akshay Vinod T"
              className="w-full h-full object-cover relative z-10 transition-transform duration-700 ease-out group-hover:scale-108"
            />
          </div>
        </div>

        {/* Creative Showcase Subtitle */}
        <div className="mt-7 text-center select-none">
          <span className="font-mono text-[10px] md:text-[10px] uppercase tracking-[0.3em] text-black/65 block">
            — CREATIVE SHOWCASE —
          </span>
          <span className="font-display font-semibold text-base md:text-sm tracking-wide text-black/90 block mt-2">
            Akshay Vinod T - AI Engineer
          </span>
        </div>
      </div>

      {/* Mouse-follow reveal scanner (desktop only) */}
      <div
        ref={boxRef}
        className="hidden md:block pointer-events-none absolute top-0 left-0 w-[220px] h-[220px] rounded-full border border-black/30 backdrop-blur-[6px] mix-blend-overlay z-20"
        style={{ willChange: "transform" }}
      />

      {/* Color selector at the bottom */}
      <div className="absolute bottom-7 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-3 sm:gap-3.5 z-30">
        {Object.entries(colors).map(([name, hex]) => (
          <button
            key={name}
            aria-label={`Switch background to ${name}`}
            onClick={() => setBg(hex)}
            className={`w-8 h-8 sm:w-6 sm:h-6 rounded-full transition-all duration-300 ${
              bg === hex
                ? "border-2 border-white scale-110 shadow-md"
                : "hover:scale-110 border border-black/15 opacity-85 hover:opacity-100"
            }`}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>

      {/* Vertical scroll label on the right */}
      <div className="absolute bottom-6 sm:bottom-8 right-3 sm:right-8 md:right-12 z-30 flex flex-col items-center gap-2 sm:gap-3 pointer-events-none select-none">
        <span
          className="font-mono text-[8px] md:text-[9px] uppercase tracking-[0.35em] text-black/65"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL
        </span>
        <div className="w-[1px] h-8 sm:h-10 md:h-12 bg-black/25" />
      </div>
    </section>
  );
}
