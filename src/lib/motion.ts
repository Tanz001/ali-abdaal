import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export const MOTION = {
  lenis: {
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  },
  ease: {
    entrance: "expo.out",
    ui: "power2.out",
    arc: "power3.inOut",
    marker: "power3.out",
    scrub: "none",
    curtain: "expo.inOut",
    pop: "back.out(2)",
  },
  duration: {
    preloaderTotal: 1.4,
    preloaderWipe: 1,
    heroSun: 1.4,
    entrance: 1,
    marker: 0.9,
    sunArc: 1,
    flipCard: 0.7,
    statCount: 1.4,
    ui: 0.4,
  },
} as const;

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export { gsap, ScrollTrigger, Flip, useGSAP };
