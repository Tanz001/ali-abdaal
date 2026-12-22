import { useRef } from "react";
import { FOOTER_LINKS } from "@/src/data/content";
import { gsap, useGSAP, useReducedMotion } from "@/src/lib/motion";
import { DemoEmailForm } from "./DemoEmailForm";
import { Sparkle } from "./Sparkle";

const CTA_STARS = [
  { left: "10%", top: "20%", size: 16, delay: "0s" },
  { left: "22%", top: "12%", size: 10, delay: "0.7s" },
  { left: "80%", top: "18%", size: 18, delay: "1.3s" },
  { left: "89%", top: "30%", size: 12, delay: "0.4s" },
  { left: "16%", top: "48%", size: 12, delay: "1.8s" },
  { left: "74%", top: "42%", size: 10, delay: "2.2s" },
];

const WORDMARK_TEXT = "Ali Abdaal";

export function FinalCtaFooter() {
  const ctaRef = useRef<HTMLElement>(null);
  const settingSunRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !settingSunRef.current) return;

      gsap.fromTo(
        settingSunRef.current,
        { y: 0 },
        {
          y: "40vh",
          ease: "none",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: ctaRef, dependencies: [reducedMotion] },
  );

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !wordmarkRef.current) return;
    const letters = wordmarkRef.current.querySelectorAll<HTMLSpanElement>(".wm-letter");
    const mx = e.clientX;

    letters.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dist = Math.abs(mx - cx);
      const maxDist = 220;
      const t = Math.max(0, 1 - dist / maxDist);
      const weight = Math.round(600 + t * 200);
      el.style.fontWeight = String(weight);
      el.style.fontVariationSettings = `"SOFT" 100, "opsz" 144, "wght" ${weight}`;
    });
  };

  const handleWordmarkLeave = () => {
    if (!wordmarkRef.current) return;
    const letters = wordmarkRef.current.querySelectorAll<HTMLSpanElement>(".wm-letter");
    letters.forEach((el) => {
      el.style.fontWeight = "600";
      el.style.fontVariationSettings = `"SOFT" 100, "opsz" 144, "wght" 600`;
    });
  };

  return (
    <div className="forest-surface bg-[var(--forest)] text-[var(--paper)] overflow-hidden">
      {/* Final CTA: Full viewport */}
      <section
        ref={ctaRef}
        className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-left md:text-center"
      >
        {/* Sparkles becoming subtle stars */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CTA_STARS.map((star, idx) => (
            <div
              key={idx}
              className="star-twinkle absolute"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
              }}
            >
              <Sparkle size={star.size} color="var(--butter)" />
            </div>
          ))}
        </div>

        {/* Setting tangerine sun arch */}
        <div
          ref={settingSunRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-16vw] left-1/2 z-0 h-[56vw] max-h-[640px] min-h-[300px] w-[56vw] max-w-[640px] min-w-[300px] -translate-x-1/2 rounded-full opacity-90"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, #F7D774 0%, var(--tangerine) 52%, rgba(242, 140, 56, 0.14) 100%)",
          }}
        />

        <div className="relative z-10 flex w-full max-w-[780px] flex-col items-start md:items-center">
          <h2 className="type-h2 text-[var(--paper)]">
            Make next year your best yet.
          </h2>
          <p className="mt-5 max-w-[50ch] font-body text-[18px] leading-[1.65] text-[var(--on-forest)]">
            Join 443,000+ friendly readers. Free, weekly(ish), unsubscribe any time.
          </p>

          <div className="mt-9 flex w-full justify-start md:justify-center">
            <DemoEmailForm inputId="final-cta-email" variant="forest" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[var(--hairline-forest)] pt-12">
        <div className="editorial-container">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-[15px] font-medium text-[var(--on-forest)] transition-colors hover:text-[var(--butter)] hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <p className="font-body text-[14px] text-[var(--on-forest)]/80">
              Unofficial concept design. Not affiliated with Ali Abdaal or Superfocus.
            </p>
          </div>
        </div>

        {/* Oversized bleeding wordmark with variable weight shifting near cursor */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleWordmarkMove}
          onMouseLeave={handleWordmarkLeave}
          className="mt-10 flex w-full select-none justify-center overflow-hidden px-2 -mb-[0.16em]"
        >
          <p
            aria-label="Ali Abdaal"
            className="whitespace-nowrap font-display text-[18vw] leading-[0.84] tracking-[-0.04em] text-[var(--paper)]"
          >
            {WORDMARK_TEXT.split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="wm-letter inline-block transition-[font-weight,font-variation-settings] duration-200 ease-out"
                style={{
                  fontWeight: 600,
                  fontVariationSettings: `"SOFT" 100, "opsz" 144, "wght" 600`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
