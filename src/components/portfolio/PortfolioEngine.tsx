"use client";

import { useEffect } from "react";

/**
 * Boots the animation layer (GSAP scroll effects, Lenis smooth scroll and the
 * Three.js scenes) on top of the server-rendered markup. Everything is loaded
 * on the client only, after hydration, so the HTML stays fully crawlable.
 */
export function PortfolioEngine() {
  useEffect(() => {
    import("@/lib/portfolio/main").then(({ initPortfolio }) => initPortfolio());
  }, []);
  return null;
}
