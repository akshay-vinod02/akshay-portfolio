import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "../data/content.js";
import { FiCpu, FiBarChart2, FiDatabase, FiEye, FiGlobe } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

function isColorLight(hex) {
  if (!hex) return false;
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 190;
}

function ServiceCard({ s, refCb, className }) {
  // Select icon
  let Icon = FiCpu;
  if (s.tag === "AI") Icon = FiCpu;
  if (s.tag === "Data") Icon = FiBarChart2;
  if (s.tag === "App") Icon = FiDatabase;
  if (s.tag === "ML") Icon = FiCpu;
  if (s.tag === "Vision") Icon = FiEye;
  if (s.tag === "Web") Icon = FiGlobe;

  // Split title into lines
  const words = s.title.split(" ");
  const firstLine = words.slice(0, 2).join(" ");
  const secondLine = words.slice(2).join(" ");

  // Color brightness check for styling overrides
  const isLight = isColorLight(s.color);

  // Mockup Graphics for screen
  let screenGraphic = null;
  if (s.tag === "AI") {
    screenGraphic = (
      <div className="p-2 md:p-3 font-mono text-[5px] md:text-[6px] text-zinc-400 flex flex-col gap-0.5 md:gap-1 leading-normal">
        <div className="text-zinc-550"># AI Application</div>
        <div className="text-emerald-450">from openai import OpenAI</div>
        <div className="text-blue-400">client = OpenAI()</div>
        <div className="text-yolk">response = client.chat.completions.create(</div>
        <div className="pl-2 text-zinc-400">model="gpt-4o",</div>
        <div className="pl-2 text-zinc-400">messages=[&#123;"role": "user", "content": "..."&#125;]</div>
        <div className="text-yolk">)</div>
      </div>
    );
  } else if (s.tag === "Data") {
    screenGraphic = (
      <div className="p-2 flex flex-col gap-1 md:gap-2 h-full justify-between">
        <div className="grid grid-cols-3 gap-0.5 md:gap-1">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="bg-white/10 rounded-sm p-0.5 md:p-1 flex flex-col justify-between h-5 md:h-7">
              <div className="w-3 h-0.5 bg-white/30 rounded-[1px]" />
              <div className="w-5 h-1 bg-white rounded-[1px]" />
            </div>
          ))}
        </div>
        <div className="bg-white/10 rounded-sm p-1.5 md:p-2 flex items-end justify-between h-10 md:h-14 relative overflow-hidden">
          <div className="w-2.5 h-3 bg-orange-500/50 rounded-sm" />
          <div className="w-2.5 h-6 bg-orange-500 rounded-sm" />
          <div className="w-2.5 h-4 bg-orange-500/80 rounded-sm" />
          <div className="w-2.5 h-8 bg-white rounded-sm" />
          <div className="w-2.5 h-5 bg-white/60 rounded-sm" />
        </div>
      </div>
    );
  } else if (s.tag === "App") {
    screenGraphic = (
      <div className="p-2 md:p-3 font-mono text-[5px] md:text-[6px] text-zinc-400 flex flex-col gap-0.5 md:gap-1 leading-normal">
        <div className="text-zinc-650">&lt;div className="app"&gt;</div>
        <div className="pl-2 text-emerald-455">const [data, setData] = useState();</div>
        <div className="pl-2 text-blue-405">useEffect(() =&gt; &#123;</div>
        <div className="pl-4 text-yolk">fetch("/api/v1/data")</div>
        <div className="pl-6 text-zinc-550">.then(res =&gt; res.json())</div>
        <div className="pl-2 text-blue-405">&#125;, []);</div>
      </div>
    );
  } else if (s.tag === "ML") {
    screenGraphic = (
      <div className="p-2 md:p-3 font-mono text-[5px] md:text-[6px] text-zinc-400 flex flex-col gap-0.5 md:gap-1 leading-normal">
        <div className="text-zinc-550"># Train ML Model</div>
        <div className="text-emerald-450">from sklearn.ensemble import RFC</div>
        <div className="text-blue-400">model = RandomForestClassifier()</div>
        <div className="text-blue-400">model.fit(X_train, y_train)</div>
        <div className="text-yolk">preds = model.predict(X_test)</div>
        <div className="text-emerald-450">print(accuracy_score(y_test, preds))</div>
      </div>
    );
  } else if (s.tag === "Vision") {
    screenGraphic = (
      <div className="p-1.5 flex flex-col gap-1 md:gap-2 h-full justify-between bg-gradient-to-br from-zinc-900 to-black">
        <div className="w-full flex flex-col items-center justify-center h-12 md:h-20 relative">
          <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg border-2 border-dashed border-emerald-500 flex items-center justify-center relative">
            <div className="absolute top-0 left-0 -translate-x-1 -translate-y-1 w-2 h-2 bg-emerald-500" />
            <div className="absolute top-0 right-0 translate-x-1 -translate-y-1 w-2 h-2 bg-emerald-500" />
            <div className="absolute bottom-0 left-0 -translate-x-1 translate-y-1 w-2 h-2 bg-emerald-500" />
            <div className="absolute bottom-0 right-0 translate-x-1 translate-y-1 w-2 h-2 bg-emerald-500" />
            <span className="text-[6px] md:text-[8px] text-emerald-450 font-bold bg-zinc-950 px-1 rounded-sm">OBJECT: 98%</span>
          </div>
        </div>
        <div className="w-full py-0.5 bg-emerald-500/25 text-emerald-450 text-[4px] md:text-[5px] font-mono text-center rounded-sm">
          [CAMERA STREAM: ACTIVE]
        </div>
      </div>
    );
  } else if (s.tag === "Web") {
    screenGraphic = (
      <div className="p-1.5 flex flex-col gap-1 md:gap-2 h-full justify-between">
        <div className="flex justify-between items-center">
          <div className="w-5 h-1 bg-white rounded-sm" />
          <div className="flex gap-0.5">
            <div className="w-1.5 h-0.5 bg-white/40 rounded-sm" />
            <div className="w-1.5 h-0.5 bg-white/40 rounded-sm" />
          </div>
        </div>
        <div className="flex flex-col gap-0.5 my-0.5">
          <div className="w-12 h-1 bg-white rounded-sm" />
          <div className="w-16 h-1 bg-white/60 rounded-sm" />
        </div>
        <div className="w-full py-1 bg-yolk rounded-sm text-black text-[4px] md:text-[5px] font-bold text-center">GET STARTED</div>
      </div>
    );
  }

  // Button text
  let btnText = "Let's build this";
  if (s.tag === "AI") btnText = "Build AI Solution";
  if (s.tag === "Data") btnText = "Analyze Your Data";
  if (s.tag === "App") btnText = "Build Custom Web App";
  if (s.tag === "ML") btnText = "Train ML Model";
  if (s.tag === "Vision") btnText = "Build Vision System";
  if (s.tag === "Web") btnText = "Build Modern Website";

  return (
    <div
      ref={refCb}
      className={`group bg-white p-2.5 md:p-3 rounded-[32px] flex flex-col shadow-2xl relative select-none border border-zinc-200/50 ${className}`}
    >
      <div
        className={`w-full h-full rounded-[22px] p-5 md:p-6 relative overflow-hidden flex flex-col justify-between ${
          isLight ? "text-zinc-950" : "text-white"
        }`}
        style={{ backgroundColor: s.color }}
      >
        {/* Dot grid decoration in top right corner */}
        <div className={`absolute top-5 right-5 md:top-6 md:right-6 grid grid-cols-3 gap-0.5 md:gap-1 ${
          isLight ? "opacity-25" : "opacity-30"
        }`}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`w-1 h-1 rounded-full ${isLight ? "bg-black" : "bg-white"}`} />
          ))}
        </div>

        {/* Top title and icon */}
        <div>
          <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center ${
            isLight ? "bg-black/10" : "bg-white/10"
          }`}>
            <Icon size={18} className={isLight ? "text-zinc-950" : "text-white"} />
          </div>
          <div className="flex flex-col gap-1 mt-4 md:mt-5">
            <h4 className="font-display text-xl md:text-2xl font-black uppercase leading-[1.1] tracking-tight max-w-[220px] md:max-w-[250px]">
              {firstLine}
              <br />
              <span className={isLight ? "text-zinc-900" : "opacity-95"}>{secondLine}</span>
            </h4>
            <p className={`text-[9px] md:text-[10px] leading-relaxed mt-1.5 md:mt-2 max-w-[200px] md:max-w-[220px] ${
              isLight ? "text-zinc-700" : "text-white/70"
            }`}>
              {s.description}
            </p>
          </div>
        </div>

        {/* CSS Laptop Mockup */}
        <div className="relative w-full flex flex-col items-center justify-center my-1.5 md:my-2 pointer-events-none select-none z-10">
          {/* Screen */}
          <div className="relative w-[155px] h-[95px] md:w-[230px] md:h-[135px] bg-zinc-900 rounded-t-xl p-0.5 md:p-1 border-t border-l border-r border-white/20 shadow-2xl flex items-center justify-center">
            <div className="w-full h-full rounded-lg bg-zinc-950 overflow-hidden relative border border-white/5">
              {screenGraphic}
            </div>
          </div>
          {/* Hinge */}
          <div className="w-[28px] h-[2.5px] md:w-[45px] md:h-[4px] bg-zinc-800 rounded-b-sm" />
          {/* Base */}
          <div className="w-[185px] h-[5px] md:w-[270px] md:h-[7px] bg-zinc-200 rounded-b-md relative shadow-md">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 md:w-10 h-[1px] md:h-[2px] bg-zinc-400/40 rounded-b-sm" />
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="w-full flex flex-col items-center gap-1 md:gap-1.5 mt-1.5 md:mt-2">
          <button className={`w-full py-2 md:py-2.5 rounded-full font-bold uppercase tracking-wider text-[9px] md:text-[10px] shadow-md hover:scale-[1.02] active:scale-95 transition-all cursor-pointer ${
            isLight ? "bg-zinc-950 text-white" : "bg-white text-zinc-950"
          }`}>
            {btnText}
          </button>
          <span className={`font-mono text-[7px] md:text-[8px] tracking-wider lowercase ${
            isLight ? "text-black/40" : "text-white/50"
          }`}>
            akshay.ai/{s.tag.toLowerCase().replace(" ", "-")}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Service() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    gsap.set(sectionRef.current, { backgroundColor: services[0].color });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      const cards = track.children;
      const windowWidth = window.innerWidth;
      const scrollWidth = track.scrollWidth;
      const xTranslation = -(scrollWidth - windowWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${scrollWidth}`,
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const currentX = progress * xTranslation;
            let closestIndex = 0;
            let minDiff = Infinity;

            for (let i = 0; i < cards.length; i++) {
              const card = cards[i];
              const cardCenterOnScreen = card.offsetLeft + card.clientWidth / 2 + currentX;
              const screenCenter = windowWidth / 2;
              const diff = Math.abs(cardCenterOnScreen - screenCenter);
              if (diff < minDiff) {
                minDiff = diff;
                closestIndex = i;
              }

              const distPercent = Math.min(1, diff / 400);
              const scale = 1.03 - distPercent * 0.08;
              const opacity = 1 - distPercent * 0.35;

              gsap.to(card, {
                scale,
                opacity,
                duration: 0.4,
                overwrite: "auto",
              });
            }

            if (closestIndex !== activeIndexRef.current) {
              activeIndexRef.current = closestIndex;
              setActiveIndex(closestIndex);
            }

            const activeColor = services[closestIndex].color;
            gsap.to(sectionRef.current, {
              backgroundColor: activeColor,
              duration: 0.6,
              overwrite: "auto",
            });
          },
        },
      });

      tl.to(track, {
        x: xTranslation,
        ease: "none",
      });

      return () => tl.kill();
    });

    return () => mm.revert();
  }, []);

  const handleMobileScroll = (e) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const containerWidth = container.clientWidth;
    const cardElements = container.children;
    let closestIndex = 0;
    let minDiff = Infinity;

    for (let i = 0; i < cardElements.length; i++) {
      const card = cardElements[i];
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const scrollCenter = scrollLeft + containerWidth / 2;
      const diff = Math.abs(cardCenter - scrollCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = i;
      }
    }

    if (closestIndex !== activeIndexRef.current) {
      activeIndexRef.current = closestIndex;
      setActiveIndex(closestIndex);
    }

    const activeColor = services[closestIndex].color;
    gsap.to(sectionRef.current, {
      backgroundColor: activeColor,
      duration: 0.6,
      overwrite: "auto",
    });

    for (let i = 0; i < cardElements.length; i++) {
      const card = cardElements[i];
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const scrollCenter = scrollLeft + containerWidth / 2;
      const diff = Math.abs(cardCenter - scrollCenter);
      const distPercent = Math.min(1, diff / 250);
      const scale = 1 - distPercent * 0.08;
      gsap.to(card, {
        scale,
        duration: 0.3,
        overwrite: "auto",
      });
    }
  };

  const currentService = services[activeIndex];
  const isLightBg = isColorLight(currentService?.color);

  return (
    <section
      id="service"
      ref={sectionRef}
      className="relative h-screen w-full transition-colors duration-700 ease-out flex items-center overflow-hidden"
    >
      <h2
        className={`absolute font-display font-black uppercase select-none whitespace-nowrap pointer-events-none mix-blend-overlay left-[10vw] transition-colors duration-700 ${
          isLightBg ? "text-black/[0.08]" : "text-white/[0.045]"
        }`}
        style={{ fontSize: "18vw" }}
        aria-hidden="true"
      >
        SERVICES
      </h2>

      <div className="absolute top-6 md:top-14 left-1/2 -translate-x-1/2 text-center z-20">
        <span className={`font-mono-tag text-xs uppercase tracking-[0.3em] transition-colors duration-700 ${
          isLightBg ? "text-zinc-600" : "text-yolk"
        }`}>
          # services
        </span>
        <h3 className={`font-display text-2xl md:text-4xl font-bold mt-1.5 transition-colors duration-700 ${
          isLightBg ? "text-zinc-950" : "text-white"
        }`}>
          What I Can Build
        </h3>
      </div>

      <div
        ref={trackRef}
        className="hidden md:flex gap-12 items-center px-[35vw] h-full w-max z-10"
      >
        {services.map((s) => (
          <ServiceCard
            key={s.title}
            s={s}
            className="w-[390px] h-[530px] shrink-0"
          />
        ))}
      </div>

      <div
        ref={mobileTrackRef}
        onScroll={handleMobileScroll}
        className="md:hidden absolute inset-0 flex items-end pb-6 overflow-x-auto snap-x snap-mandatory hidden-scrollbar px-[10vw] gap-5 pt-24"
      >
        {services.map((s) => (
          <ServiceCard
            key={s.title}
            s={s}
            className="snap-center shrink-0 w-[80vw] max-w-[310px] h-[370px]"
          />
        ))}
      </div>

    </section>
  );
}
