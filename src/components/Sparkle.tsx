import { useRef } from "react";
import { gsap, MOTION, useGSAP, useReducedMotion } from "@/src/lib/motion";

interface SparkleProps {
  className?: string;
  size?: number;
  color?: string;
  title?: string;
}

export function Sparkle({
  className = "",
  size = 20,
  color = "var(--tangerine)",
  title,
}: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

interface MarkerHighlightProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
  delay?: number;
  triggerOnMount?: boolean;
}

export function MarkerHighlight({
  children,
  className = "",
  active = true,
  delay = 0.25,
  triggerOnMount = false,
}: MarkerHighlightProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const swipeRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!swipeRef.current) return;

      if (reducedMotion || !active) {
        gsap.set(swipeRef.current, {
          clipPath: active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
        });
        return;
      }

      if (triggerOnMount) {
        gsap.fromTo(
          swipeRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: MOTION.duration.marker,
            delay,
            ease: MOTION.ease.marker,
          },
        );
      } else {
        gsap.fromTo(
          swipeRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: MOTION.duration.marker,
            ease: MOTION.ease.marker,
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    },
    { scope: wrapRef, dependencies: [active, reducedMotion, triggerOnMount, delay] },
  );

  return (
    <span ref={wrapRef} className={`relative inline-block whitespace-normal ${className}`}>
      <svg
        ref={swipeRef}
        aria-hidden="true"
        viewBox="0 0 320 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[0.14em] bottom-[0.02em] top-[0.14em] -z-0 h-[0.88em] w-[calc(100%+0.28em)]"
        style={{ clipPath: active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
      >
        <path
          d="M4 13C58 6 168 4 316 10C318 16 318 29 314 35C228 39 98 40 5 36C2 28 2 18 4 13Z"
          fill="var(--butter)"
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  );
}
