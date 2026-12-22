import { useEffect, useRef, useState } from "react";
import { gsap, useReducedMotion } from "@/src/lib/motion";

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    const setX = gsap.quickTo(dot, "x", { duration: 0.22, ease: "power3.out" });
    const setY = gsap.quickTo(dot, "y", { duration: 0.22, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setX(e.clientX);
      setY(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target) {
        setLabel(target.dataset.cursor || "View");
      } else {
        setLabel("");
      }
    };

    const onLeave = () => {
      setIsVisible(false);
      setLabel("");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion, isVisible]);

  if (reducedMotion) return null;

  const expanded = Boolean(label);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="custom-cursor-layer pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <div
        className="flex items-center justify-center rounded-full bg-[var(--tangerine)] font-body text-[12px] font-semibold text-[var(--ink)] transition-[width,height,background-color] duration-200 ease-out"
        style={{
          width: expanded ? 56 : 10,
          height: expanded ? 56 : 10,
          boxShadow: expanded ? "0 8px 24px rgba(28, 24, 20, 0.16)" : "none",
        }}
      >
        <span
          className="transition-opacity duration-150"
          style={{ opacity: expanded ? 1 : 0 }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
