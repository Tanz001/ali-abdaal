import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/src/lib/motion";
import { Sparkle } from "./Sparkle";

// Six ambient sparkles drifting near the fixed arc sun (keeps total page sparkles <= 20)
const AMBIENT_SPARKLES = [
  { x: "-14%", y: "12%", size: 18, color: "var(--butter)" },
  { x: "106%", y: "18%", size: 14, color: "var(--tangerine)" },
  { x: "18%", y: "-12%", size: 12, color: "var(--tangerine)" },
  { x: "86%", y: "82%", size: 16, color: "var(--butter)" },
  { x: "-8%", y: "74%", size: 12, color: "var(--tangerine)" },
  { x: "110%", y: "58%", size: 20, color: "var(--sage)" },
];

export function SunSignature() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reducedMotion || !orbRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });

      // Gentle editorial arc drifting across the right/left margins as the user scrolls
      tl.to(orbRef.current, {
        keyframes: [
          { x: "6vw", y: "14vh", scale: 0.92, opacity: 0.42, ease: "none" },
          { x: "-68vw", y: "34vh", scale: 0.72, opacity: 0.24, ease: "none" },
          { x: "4vw", y: "56vh", scale: 0.84, opacity: 0.36, ease: "none" },
          { x: "-40vw", y: "26vh", scale: 0.76, opacity: 0.28, ease: "none" },
          { x: "-16vw", y: "66vh", scale: 0.65, opacity: 0.0, ease: "none" },
        ],
      });
    },
    { scope: wrapperRef, dependencies: [reducedMotion] },
  );

  if (reducedMotion) return null;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      <div
        ref={orbRef}
        className="absolute right-[6vw] top-[18vh] h-[140px] w-[140px] md:h-[190px] md:w-[190px]"
        style={{ opacity: 0.18 }}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 38% 35%, rgba(247, 215, 116, 0.92) 0%, rgba(242, 140, 56, 0.78) 65%, rgba(242, 140, 56, 0) 100%)",
          }}
        />
        {AMBIENT_SPARKLES.map((s, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{ left: s.x, top: s.y }}
          >
            <Sparkle size={s.size} color={s.color} />
          </div>
        ))}
      </div>
    </div>
  );
}
