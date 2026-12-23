import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Hero from "./components/Hero.jsx";
import Welcome from "./components/Welcome.jsx";
import Projects from "./components/Projects.jsx";
import Service from "./components/Service.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });

    let lenis;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 2,
      });

      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      lenis?.destroy();
      gsap.ticker.remove(ScrollTrigger.update);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="bg-zinc-950 text-white font-body selection:bg-yolk/40 overflow-x-clip">
      <Navbar />
      <Portfolio />
      <Hero />
      <Welcome />
      <Projects />
      <Service />
      <Contact />
      <Footer />
    </div>
  );
}
