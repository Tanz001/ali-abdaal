import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { BOOK_COPY } from "@/src/data/content";
import { gsap, useGSAP, useReducedMotion } from "@/src/lib/motion";
import { Sparkle } from "./Sparkle";

export function BookSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !bookRef.current) return;

      gsap.fromTo(
        bookRef.current,
        { rotateY: -25, rotateX: 8 },
        {
          rotateY: 15,
          rotateX: 2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            end: "bottom 15%",
            scrub: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="the-book"
      ref={sectionRef}
      className="grain-surface bg-[var(--beige)] py-24 md:py-36 overflow-x-clip"
    >
      <div className="editorial-container relative z-10">
        <div className="relative rounded-[36px] border border-[var(--hairline)] bg-[var(--paper)] px-6 py-12 sm:px-12 md:px-16 md:py-20">
          <div className="editorial-grid items-center gap-y-12">
            {/* Left: CSS 3D Book intentionally overlapping the panel edge */}
            <div className="col-span-12 md:col-span-5 flex justify-center md:-my-28 md:-ml-8">
              <div className="book-stage" data-cursor="View">
                <div ref={bookRef} className="book-3d">
                  {/* Spine */}
                  <div className="book-spine" aria-hidden="true">
                    <span
                      className="font-display text-[13px] font-semibold tracking-tight text-[var(--butter)] whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      Feel-Good Productivity · Ali Abdaal
                    </span>
                  </div>

                  {/* Pages thickness */}
                  <div className="book-pages" aria-hidden="true" />

                  {/* Front Cover */}
                  <div className="book-face book-front flex flex-col justify-between p-8 text-[var(--paper)]">
                    <div className="flex items-center justify-between">
                      <span className="font-body text-[13px] font-medium text-[var(--butter)]">
                        NYT Bestseller
                      </span>
                      <Sparkle size={20} color="var(--butter)" />
                    </div>

                    <div className="my-auto py-6">
                      <p className="font-display text-[2.3rem] font-bold leading-[0.98] tracking-tight text-[var(--paper)]">
                        Feel-Good Productivity
                      </p>
                      <p className="mt-4 font-body text-[14px] leading-snug text-white/80">
                        How to do more of what matters to you
                      </p>
                    </div>

                    <div className="border-t border-white/15 pt-4 flex items-end justify-between">
                      <span className="font-display text-[18px] font-semibold text-[var(--paper)]">
                        Ali Abdaal
                      </span>
                      <span className="font-body text-[11px] text-white/60">
                        3D cover concept
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Copy */}
            <div className="col-span-12 md:col-span-7 md:pl-8 lg:pl-12">
              <p className="font-body text-[15px] font-medium text-[var(--cocoa)]">
                {BOOK_COPY.details}
              </p>
              <h2 className="type-h2 mt-3 text-[var(--ink)]">
                {BOOK_COPY.title}.
              </h2>
              <p className="mt-5 max-w-[54ch] font-body text-[18px] leading-[1.68] text-[var(--cocoa)]">
                {BOOK_COPY.description}
              </p>
              <div className="mt-9">
                <a
                  href={BOOK_COPY.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ink"
                >
                  <span>{BOOK_COPY.ctaLabel}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
