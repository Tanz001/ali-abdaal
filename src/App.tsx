/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, MOTION, ScrollTrigger, useReducedMotion } from "@/src/lib/motion";
import { Preloader } from "@/src/components/Preloader";
import { CustomCursor } from "@/src/components/CustomCursor";
import { SunSignature } from "@/src/components/SunSignature";
import { Navbar } from "@/src/components/Navbar";
import { HeroSection } from "@/src/components/HeroSection";
import { GoalRouterSection } from "@/src/components/GoalRouterSection";
import { StatsRibbon } from "@/src/components/StatsRibbon";
import { WhyTrustSection } from "@/src/components/WhyTrustSection";
import { ProductsStackSection } from "@/src/components/ProductsStackSection";
import { FreeBentoSection } from "@/src/components/FreeBentoSection";
import { LifeNotesSection } from "@/src/components/LifeNotesSection";
import { BookSection } from "@/src/components/BookSection";
import { WallOfLoveSection } from "@/src/components/WallOfLoveSection";
import { FinalCtaFooter } from "@/src/components/FinalCtaFooter";

export default function App() {
  const reducedMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis(MOTION.lenis);
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (href: string) => {
      const target = document.querySelector(href);
      if (!target) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target as HTMLElement, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion],
  );

  return (
    <div className="relative min-h-screen bg-[var(--beige)] text-[var(--ink)]">
      <a
        href="#pick-your-goal"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate("#pick-your-goal");
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[var(--ink)] focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-[var(--paper)]"
      >
        Skip to goal picker
      </a>

      <Preloader onComplete={handlePreloaderDone} />
      <CustomCursor />
      <SunSignature />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <HeroSection ready={heroReady} onNavigate={handleNavigate} />
        <GoalRouterSection onNavigate={handleNavigate} />
        <StatsRibbon />
        <WhyTrustSection />
        <ProductsStackSection />
        <FreeBentoSection onNavigate={handleNavigate} />
        <LifeNotesSection />
        <BookSection />
        <WallOfLoveSection />
      </main>

      <FinalCtaFooter />
    </div>
  );
}
