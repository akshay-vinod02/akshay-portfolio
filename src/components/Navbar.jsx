import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const links = ["Home", "About", "Portfolio", "Service", "Contact"];

export default function Navbar() {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const [open, setOpen] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    gsap.fromTo(
      logoRef.current,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      linksRef.current,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      
      // Handle show/hide header on scroll direction
      if (y > lastY.current && y > 120) {
        gsap.to(navRef.current, { y: -120, duration: 0.4, ease: "power2.out" });
      } else {
        gsap.to(navRef.current, { y: 0, duration: 0.4, ease: "power2.out" });
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 md:left-10 md:right-10 mx-auto max-w-[1440px] z-50 px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between bg-zinc-900/80 border border-white/10 backdrop-blur-md rounded-full shadow-2xl"
      >
        <div
          ref={logoRef}
          className="font-mono-tag text-base tracking-tight cursor-pointer select-none text-white"
          onClick={() => scrollTo("home")}
        >
          <span className="font-semibold">Akshay</span>
          <span className="text-yolk font-bold">.ai</span>
        </div>

        <nav className="hidden md:flex items-center gap-7 font-mono-tag text-[11px] uppercase tracking-widest text-zinc-300">
          {links.map((link, i) => (
            <button
              key={link}
              ref={(el) => (linksRef.current[i] = el)}
              onClick={() => scrollTo(link.toLowerCase())}
              className="relative transition-colors duration-300 group text-zinc-300 hover:text-white"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-yolk transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            onClick={() => setShowFeedback(true)}
            className="ml-2 px-4 py-2 rounded-full text-xs font-semibold bg-yolk text-black hover:bg-yolklight transition-colors shadow-md flex items-center gap-1"
          >
            ★ Testimonial
          </button>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 w-9 h-9 items-center justify-center text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block w-6 h-[1.5px] transition-all duration-300 ${open ? "rotate-45 translate-y-[7.5px]" : ""} bg-white`} />
          <span className={`block w-6 h-[1.5px] transition-all duration-300 ${open ? "opacity-0" : ""} bg-white`} />
          <span className={`block w-6 h-[1.5px] transition-all duration-300 ${open ? "-rotate-45 -translate-y-[7.5px]" : ""} bg-white`} />
        </button>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-6 sm:gap-8 px-6 transition-all duration-500 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {links.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link.toLowerCase())}
            className="text-3xl sm:text-4xl font-display font-bold uppercase text-white hover:text-yolk transition-colors"
          >
            {link}
          </button>
        ))}
        <button
          onClick={() => {
            setOpen(false);
            setShowFeedback(true);
          }}
          className="mt-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-yolk text-black hover:bg-yolklight transition-colors shadow-md flex items-center gap-1.5"
        >
          ★ Testimonial
        </button>
      </div>

      {showFeedback && (
        <FeedbackModal onClose={() => setShowFeedback(false)} />
      )}
    </>
  );
}

function FeedbackModal({ onClose }) {
  const [form, setForm] = useState({ name: "", role: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-2xl bg-zinc-900/90 border border-white/10 p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl leading-none w-8 h-8 flex items-center justify-center"
          aria-label="Close"
        >
          ×
        </button>
        {sent ? (
          <p className="font-mono-tag text-yolk">Thanks — testimonial received.</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Add Testimonial
            </h3>
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition"
            />
            <input
              placeholder="Role / company"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition"
            />
            <textarea
              required
              placeholder="Your message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-base sm:text-sm text-white placeholder:text-white/40 focus:border-white/50 outline-none transition resize-none"
            />
            <button
              type="submit"
              className="mt-2 py-3 rounded-xl bg-yolk text-black font-semibold uppercase tracking-wide text-xs hover:bg-yolklight transition-colors"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
