# Akshay Vinod T — Portfolio

A cinematic, animated portfolio built with **React + Vite**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis** smooth scroll, and **AOS**.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure

- `src/data/content.js` — **all editable content lives here**: your name, bio, socials, projects, and services. Edit this file first for any text/link changes.
- `src/components/` — one file per section:
  - `Navbar.jsx` — fixed nav, hide-on-scroll, mobile menu, testimonial modal
  - `Portfolio.jsx` — interactive cursor-reveal landing section with background color switcher
  - `Hero.jsx` — "Hello, I'm Akshay" intro with rolling role text and socials
  - `Welcome.jsx` — about section + infinite testimonial marquees
  - `Projects.jsx` — project showcase grid (desktop) / swipe carousel (mobile)
  - `Service.jsx` — curved 3D scroll-pinned services carousel (desktop) / snap slider (mobile)
  - `Contact.jsx` — contact form that sends messages straight to your WhatsApp, plus social links
  - `Footer.jsx` — marquee footer with CTA buttons and nav

## Things to swap in

1. **Projects** in `src/data/content.js` are placeholders (Sentiment Analysis Engine, Smart Resume Screener, etc.) — replace with your real projects. Screenshots can be dropped into `src/assets/` and referenced as an `image` field per project if you want real thumbnails instead of the color-tag cards.
2. **Hero visual** — currently an abstract "code card" (`CodeAvatar` inside `Hero.jsx`) standing in for a photo, since no headshot was provided. Swap in a real photo by replacing that component with an `<img>` tag.
3. **Testimonials** in `Welcome.jsx` are sample placeholders — replace with real quotes from professors/collaborators once you have them.

## Design notes

- **Palette**: egg-yolk yellow (`#f4c400`) as the signature accent against near-black (`#0a0a0a`) and warm off-white (`#f7f6f2`), with an olive `#648c11` used sparingly.
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono (labels/tags) — the mono labels are styled like Python REPL/comment syntax (`>>> ...`, `# about_me`) as a nod to your Python background, used instead of generic numbered section markers.
- Respects `prefers-reduced-motion`.
