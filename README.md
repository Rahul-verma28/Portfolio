# Rahul Verma — Portfolio

Personal portfolio of Rahul Verma, Software Engineer (Next.js · Node.js · TypeScript).
It has a motorsport theme, Three.js scenes, and GSAP scroll animation.
Live at [www.madebyrahul.live](https://www.madebyrahul.live).

## Stack

- **Next.js 14 (App Router)**: the homepage is a server component prerendered
  to static HTML, so every section's text is in the page source for search engines
- **Three.js**: WebGL hero portrait (cursor reveal), tech-stack sphere, gold
  medal on a physics ribbon, and a scroll-driven 3D race track for the career timeline
- **GSAP + ScrollTrigger** for scroll animation, and **Lenis** for smooth scrolling
- **next/font**: self-hosted Big Shoulders Display, Inter, JetBrains Mono and
  Mrs Saint Delafield fonts

## SEO

- `metadata` in `src/app/layout.tsx` sets the title, description, canonical URL,
  Open Graph and Twitter tags
- Person JSON-LD structured data
- `src/app/opengraph-image.png` and `twitter-image.png` are the social preview cards
- `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`
- Content is still readable with JavaScript disabled

## Project structure

```
src/
  app/
    layout.tsx           fonts, metadata, JSON-LD
    page.tsx             homepage (server component)
    globals.css          all styles
    not-found.tsx        404 page
    api/contact/         contact email API (nodemailer)
  components/portfolio/
    Chrome.tsx           loader, cursor, nav, mobile menu
    Hero.tsx             hero + marquee
    Sections.tsx         profile, stats, season, garage, career, trophies, contact, footer
    PortfolioEngine.tsx  client component that boots the animation layer
  data/portfolio.ts      ALL text content: edit this to update the site
  lib/portfolio/         animation engine (client only, loaded after hydration)
    main.js              GSAP / Lenis / cursor / scroll effects
    hero.js              WebGL portrait shader
    garage.js            3D tech sphere   (edit the TECH list here)
    medal.js             3D medal         (engraving text here)
    track.js             3D race track    (car decals and trackside boards here)
```

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Deploy on Vercel with the default Next.js settings.

## Credits

Design and animation engine are adapted from Akshay Kumar's portfolio
(github.com/Akshay3611/Portfolio).
