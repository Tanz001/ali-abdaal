import { useEffect, useRef, useState } from "react";
import { gsap, MOTION, useReducedMotion } from "@/src/lib/motion";
import { Sparkle } from "./Sparkle";

const SESSION_KEY = "ali_concept_preloader_seen";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      return true;
    }
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const sparkleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || reducedMotion) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore storage restrictions
      }
      setVisible(false);
      onComplete();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage restrictions
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete();
        },
      });

      tl.fromTo(
        sparkleRef.current,
        { scale: 0, rotate: -45, opacity: 0 },
        { scale: 1.15, rotate: 0, opacity: 1, duration: 0.42, ease: MOTION.ease.pop },
      ).to(
        rootRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          duration: MOTION.duration.preloaderWipe,
          ease: MOTION.ease.curtain,
        },
        0.4,
      );
    }, rootRef);

    return () => ctx.revert();
  }, [visible, reducedMotion, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--beige)]"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div ref={sparkleRef} className="flex flex-col items-center gap-4">
        <Sparkle size={56} color="var(--tangerine)" />
        <span className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)]">
          Ali Abdaal
        </span>
      </div>
    </div>
  );
}
