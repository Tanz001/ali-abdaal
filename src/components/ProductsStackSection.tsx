import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { PRODUCTS_LIST, type ProductItem } from "@/src/data/content";
import { gsap, useGSAP, useReducedMotion } from "@/src/lib/motion";
import { MarkerHighlight } from "./Sparkle";

function ProductVisual({ type }: { type: ProductItem["visualType"] }) {
  if (type === "superfocus") {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[var(--oat)] p-8">
        <svg
          viewBox="0 0 220 220"
          className="h-full max-h-[240px] w-full max-w-[240px]"
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="110"
            r="84"
            fill="none"
            stroke="rgba(28,24,20,0.12)"
            strokeWidth="12"
          />
          <circle
            className="superfocus-ring"
            cx="110"
            cy="110"
            r="84"
            fill="none"
            stroke="var(--tangerine)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={527.8}
            strokeDashoffset={160}
            transform="rotate(-90 110 110)"
          />
          <circle cx="110" cy="110" r="56" fill="var(--paper)" />
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="var(--ink)"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "28px",
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            25:00
          </text>
          <text
            x="110"
            y="130"
            textAnchor="middle"
            fill="var(--cocoa)"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            Deep session
          </text>
        </svg>
      </div>
    );
  }

  if (type === "lba") {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[var(--sage)]/45 p-8">
        <div className="flex items-center justify-between text-[14px] font-medium text-[var(--ink)]">
          <span>Steady compounding</span>
          <span className="text-[var(--cocoa)]">Skills → Business</span>
        </div>
        <svg
          viewBox="0 0 360 180"
          className="h-auto w-full"
          aria-hidden="true"
        >
          <path
            d="M16 156 H344"
            stroke="rgba(28,24,20,0.16)"
            strokeWidth="1.5"
          />
          <path
            d="M16 106 H344"
            stroke="rgba(28,24,20,0.08)"
            strokeDasharray="4 6"
            strokeWidth="1.2"
          />
          <path
            d="M16 56 H344"
            stroke="rgba(28,24,20,0.08)"
            strokeDasharray="4 6"
            strokeWidth="1.2"
          />
          <path
            className="lba-curve"
            d="M18 148 C 76 144, 114 132, 166 108 C 218 84, 254 58, 340 24"
            fill="none"
            stroke="var(--forest)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={420}
            strokeDashoffset={0}
          />
          <circle cx="166" cy="108" r="6" fill="var(--butter)" stroke="var(--forest)" strokeWidth="3" />
          <circle cx="340" cy="24" r="7" fill="var(--tangerine)" stroke="var(--forest)" strokeWidth="3" />
        </svg>
        <p className="font-body text-[14px] text-[var(--cocoa)]">
          Illustrative curve — no income claims
        </p>
      </div>
    );
  }

  if (type === "youtuber") {
    return (
      <div
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[24px] p-8"
        style={{
          background:
            "linear-gradient(145deg, #27483D 0%, #1C342C 60%, #162922 100%)",
        }}
        data-cursor="Watch"
      >
        <div className="absolute left-6 top-5 font-body text-[14px] text-[var(--on-forest)]">
          Channel workflow · Ideas, scripting, editing
        </div>
        <div className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="play-ring-pulse absolute h-20 w-20 rounded-full border-2 border-[var(--tangerine)]"
          />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[var(--tangerine)] text-[var(--ink)]">
            <Play size={28} fill="currentColor" className="translate-x-[2px]" aria-hidden="true" />
          </div>
        </div>
        <div className="absolute bottom-5 inset-x-6 flex items-center justify-between font-body text-[13px] text-[var(--on-forest)]">
          <span>Photo: Studio desk</span>
          <span>16:9 preview frame</span>
        </div>
      </div>
    );
  }

  // LifeOS planner grid filling in
  const filledCells = new Set([0, 2, 3, 5, 6, 8, 9, 10, 12, 13, 14]);
  const highlightCells = new Set([2, 8, 13]);
  const accentCells = new Set([5, 10]);

  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-[var(--oat)] p-7">
      <div className="flex items-center justify-between text-[14px] font-medium text-[var(--ink)]">
        <span>Weekly LifeOS view</span>
        <span className="text-[var(--cocoa)]">Goals · Projects · Days</span>
      </div>

      <div className="grid grid-cols-5 gap-2.5 py-2">
        {Array.from({ length: 15 }).map((_, i) => {
          let bg = "rgba(28, 24, 20, 0.08)";
          if (highlightCells.has(i)) bg = "var(--butter)";
          else if (accentCells.has(i)) bg = "var(--tangerine)";
          else if (filledCells.has(i)) bg = "var(--sage)";

          return (
            <div
              key={i}
              className="lifeos-cell aspect-[4/3] rounded-[10px] border border-[var(--hairline)]"
              style={{ backgroundColor: bg }}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-4 text-[13px] text-[var(--cocoa)]">
        <span>Quarterly goals</span>
        <span aria-hidden="true">·</span>
        <span>Weekly plan</span>
        <span aria-hidden="true">·</span>
        <span>Daily notes</span>
      </div>
    </div>
  );
}

export function ProductsStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const panels = gsap.utils.toArray<HTMLElement>(".product-stack-card");

        panels.forEach((panel, i) => {
          const inner = panel.querySelector<HTMLElement>(".product-stack-inner");
          const shade = panel.querySelector<HTMLElement>(".product-stack-shade");
          const nextPanel = panels[i + 1];

          // Scale previous card to .94 with subtle darkening as next card arrives
          if (nextPanel && inner && shade) {
            gsap.to(inner, {
              scale: 0.94,
              ease: "none",
              scrollTrigger: {
                trigger: nextPanel,
                start: "top 85%",
                end: "top 16%",
                scrub: true,
              },
            });

            gsap.to(shade, {
              opacity: 0.22,
              ease: "none",
              scrollTrigger: {
                trigger: nextPanel,
                start: "top 85%",
                end: "top 16%",
                scrub: true,
              },
            });
          }

          // Animate each card's bespoke visual cleanly when entering view
          const ring = panel.querySelector<SVGCircleElement>(".superfocus-ring");
          if (ring) {
            gsap.fromTo(
              ring,
              { strokeDashoffset: 527.8 },
              {
                strokeDashoffset: 132,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: { trigger: panel, start: "top 75%", once: true },
              },
            );
          }

          const curve = panel.querySelector<SVGPathElement>(".lba-curve");
          if (curve) {
            const len = curve.getTotalLength ? curve.getTotalLength() : 420;
            gsap.fromTo(
              curve,
              { strokeDasharray: len, strokeDashoffset: len },
              {
                strokeDashoffset: 0,
                duration: 1.4,
                ease: "power2.out",
                scrollTrigger: { trigger: panel, start: "top 75%", once: true },
              },
            );
          }

          const cells = panel.querySelectorAll(".lifeos-cell");
          if (cells.length) {
            gsap.fromTo(
              cells,
              { scale: 0.72, opacity: 0.25 },
              {
                scale: 1,
                opacity: 1,
                stagger: { amount: 0.65, from: "start" },
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: { trigger: panel, start: "top 75%", once: true },
              },
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="products"
      ref={sectionRef}
      className="forest-surface relative z-10 bg-[var(--forest)] py-24 md:py-32"
    >
      <div className="editorial-container">
        <div className="mb-14 max-w-[780px] md:mb-20">
          <h2 className="type-h2 text-[var(--paper)]">
            When you&apos;re ready to{" "}
            <MarkerHighlight>
              <span className="text-[var(--ink)] px-1">go further</span>
            </MarkerHighlight>
            .
          </h2>
          <p className="mt-5 max-w-[54ch] font-body text-[18px] leading-[1.65] text-[var(--on-forest)]">
            Tools and programmes built from the systems I actually use every week.
          </p>
        </div>

        {/* Sticky stacking panels */}
        <div className="space-y-8 md:space-y-12">
          {PRODUCTS_LIST.map((product, index) => (
            <div
              key={product.id}
              className="product-stack-card md:sticky md:top-[72px]"
              style={{ zIndex: index + 1 }}
            >
              <div
                className="product-stack-inner relative overflow-hidden rounded-[36px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-10 md:p-12 origin-top"
                style={{ boxShadow: "0 20px 60px rgba(10, 22, 18, 0.24)" }}
              >
                {/* Darkening scrim overlay controlled by scroll */}
                <div
                  aria-hidden="true"
                  className="product-stack-shade pointer-events-none absolute inset-0 z-20 bg-[var(--ink)] opacity-0"
                />

                <div className="editorial-grid items-center gap-y-8">
                  <div className="col-span-12 md:col-span-6 md:pr-6">
                    <p className="font-body text-[15px] font-medium text-[var(--cocoa)]">
                      {product.meta}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink)] md:text-[2.75rem] md:leading-[1.04]">
                      {product.name}
                    </h3>
                    <p className="mt-2 font-body text-[18px] font-medium text-[var(--forest)]">
                      {product.tagline}
                    </p>
                    <p className="mt-5 max-w-[46ch] font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
                      {product.description}
                    </p>
                    <div className="mt-8">
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ink"
                      >
                        <span>{product.ctaLabel}</span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-6">
                    <ProductVisual type={product.visualType} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
