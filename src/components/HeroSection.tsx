import { useRef } from "react";
import { ArrowDownRight, Play } from "lucide-react";
import { HERO_COPY } from "@/src/data/content";
import { gsap, MOTION, useGSAP, useReducedMotion } from "@/src/lib/motion";
import { MarkerHighlight } from "./Sparkle";

interface HeroSectionProps {
  ready: boolean;
  onNavigate?: (href: string) => void;
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sunArchRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ready) return;

      if (reducedMotion) {
        gsap.set([sunArchRef.current, supportRef.current], { clearProps: "all" });
        gsap.set(".hero-mask-inner", { yPercent: 0, opacity: 1 });
        return;
      }

      const tl = gsap.timeline();

      tl.fromTo(
        sunArchRef.current,
        { scale: 0.6, y: 80, opacity: 0.3 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: MOTION.duration.heroSun,
          ease: MOTION.ease.entrance,
        },
        0,
      )
        .fromTo(
          ".hero-mask-inner",
          { yPercent: 112 },
          {
            yPercent: 0,
            stagger: 0.08,
            duration: MOTION.duration.entrance,
            ease: MOTION.ease.entrance,
          },
          0.12,
        )
        .fromTo(
          supportRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: MOTION.ease.entrance,
          },
          0.32,
        );
    },
    { scope: sectionRef, dependencies: [ready, reducedMotion] },
  );

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="grain-surface relative flex min-h-[100svh] items-end bg-[var(--beige)] pt-28 pb-28 md:pb-32 overflow-x-clip"
    >
      {/* Oversized tangerine sun arch overlapping into the next section */}
      <div
        ref={sunArchRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-14vw] top-[14%] z-[2] h-[54vw] max-h-[680px] min-h-[300px] w-[54vw] max-w-[680px] min-w-[300px] rounded-full md:right-[-4vw] md:top-[12%]"
        style={{
          background:
            "radial-gradient(circle at 38% 32%, #F9B866 0%, var(--tangerine) 58%, #E47A26 100%)",
          transformOrigin: "center bottom",
        }}
      />

      <div className="editorial-container relative z-10">
        <div className="editorial-grid items-end gap-y-12">
          {/* Left: Editorial Headline + CTAs */}
          <div className="col-span-12 lg:col-span-7 lg:pb-8">
            <h1 ref={headlineRef} className="type-h1 text-[var(--ink)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="hero-mask-inner block">
                  {HERO_COPY.headlineBefore}
                  <MarkerHighlight triggerOnMount={ready} active={ready} delay={0.45}>
                    {HERO_COPY.headlineHighlight}
                  </MarkerHighlight>
                  {HERO_COPY.headlineAfter}
                </span>
              </span>
            </h1>

            <div ref={supportRef} className="mt-8 max-w-[54ch] space-y-8">
              <p className="font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
                {HERO_COPY.support}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={HERO_COPY.primaryCta.href}
                  onClick={(e) => handleAnchor(e, HERO_COPY.primaryCta.href)}
                  className="btn-ink"
                >
                  <span>{HERO_COPY.primaryCta.label}</span>
                  <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <a
                  href={HERO_COPY.secondaryCta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-paper"
                  data-cursor="Watch"
                >
                  <Play size={15} fill="currentColor" aria-hidden="true" />
                  <span>{HERO_COPY.secondaryCta.label}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Portrait placeholder nestled against the sun arch */}
          <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[390px]">
              {/* Warm editorial portrait placeholder */}
              <div
                data-cursor="View"
                className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[200px] rounded-b-[28px] border border-[var(--hairline-strong)]"
                style={{
                  background:
                    "linear-gradient(165deg, #F5E6CE 0%, #E7CCB0 46%, #CFA682 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[44%]"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 100%, rgba(28, 24, 20, 0.14) 0%, transparent 72%)",
                  }}
                />
                {/* Minimal editorial silhouette hint */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end opacity-20"
                >
                  <div className="mb-3 h-24 w-24 rounded-full bg-[var(--ink)] md:h-28 md:w-28" />
                  <div className="h-32 w-52 rounded-t-[90px] bg-[var(--ink)] md:h-36 md:w-60" />
                </div>

                <div className="absolute inset-x-6 bottom-6 flex items-center justify-between text-[13px] font-medium text-[var(--ink)]">
                  <span>Photo: Ali</span>
                  <span className="text-[var(--cocoa)]">Portrait placeholder</span>
                </div>
              </div>

              {/* Gently bobbing proof chips */}
              <div
                className="bob-slow absolute -left-3 top-14 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-4 py-2 font-body text-[14px] font-medium text-[var(--ink)] md:-left-10"
                style={{ boxShadow: "0 10px 26px rgba(28, 24, 20, 0.08)" }}
              >
                {HERO_COPY.proofChips[0]}
              </div>
              <div
                className="bob-delayed absolute -right-2 bottom-20 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-4 py-2 font-body text-[14px] font-medium text-[var(--ink)] md:-right-8"
                style={{ boxShadow: "0 10px 26px rgba(28, 24, 20, 0.08)" }}
              >
                {HERO_COPY.proofChips[1]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
