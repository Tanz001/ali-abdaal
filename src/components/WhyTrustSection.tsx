import { useRef } from "react";
import { TRUST_COPY } from "@/src/data/content";
import { gsap, useGSAP, useReducedMotion } from "@/src/lib/motion";

export function WhyTrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !portraitRef.current) return;

      gsap.fromTo(
        portraitRef.current,
        { yPercent: 3 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="why-trust"
      ref={sectionRef}
      className="grain-surface bg-[var(--beige)] pb-24 pt-6 md:pb-32 md:pt-10 overflow-x-clip"
    >
      <div className="editorial-container relative z-10">
        <div className="editorial-grid items-center gap-y-12">
          {/* Left: Portrait placeholder with -6% vertical parallax */}
          <div className="col-span-12 md:col-span-5">
            <div className="overflow-hidden rounded-[28px] border border-[var(--hairline)] bg-[var(--oat)]">
              <div
                ref={portraitRef}
                data-cursor="View"
                className="relative aspect-[4/5] w-full scale-[1.08]"
                style={{
                  background:
                    "linear-gradient(150deg, #E8DAC5 0%, #D9C3A5 52%, #BFA486 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-[14%] top-[18%] h-40 w-40 rounded-full opacity-55"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(242,140,56,0.45) 0%, transparent 70%)",
                  }}
                />
                <div className="absolute inset-x-7 bottom-8 flex items-end justify-between text-[14px] font-medium text-[var(--ink)]">
                  <span>Photo: Ali in studio</span>
                  <span className="text-[var(--cocoa)]">Replace portrait</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial story */}
          <div className="col-span-12 md:col-span-7 md:pl-8 lg:pl-14">
            <h2 className="type-h2 text-[var(--ink)]">
              {TRUST_COPY.headline}
            </h2>

            <div className="mt-7 max-w-[58ch] space-y-5 font-body text-[18px] leading-[1.68] text-[var(--cocoa)]">
              {TRUST_COPY.bioParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--hairline)] pt-6 font-body text-[15px] font-medium text-[var(--ink)]">
              {TRUST_COPY.credentials.map((item, idx) => (
                <span key={item} className="flex items-center gap-3">
                  <span>{item}</span>
                  {idx < TRUST_COPY.credentials.length - 1 ? (
                    <span aria-hidden="true" className="text-[var(--tangerine)]">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
