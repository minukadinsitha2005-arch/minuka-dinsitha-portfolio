"use client";

import { ArrowDown } from "lucide-react";
import type { MouseEvent } from "react";

export function HeroScrollLink() {
  function scrollToCareerPaths(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const target = document.getElementById("career-paths");
    if (!target) return;

    event.preventDefault();
    if (window.location.hash !== "#career-paths") {
      window.history.pushState(null, "", "#career-paths");
    }
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return (
    <a href="#career-paths" onClick={scrollToCareerPaths} data-hero-cue="" data-hero-reveal="" className="hero-scroll-link">
      <span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" size={18} strokeWidth={1.5} />
    </a>
  );
}
