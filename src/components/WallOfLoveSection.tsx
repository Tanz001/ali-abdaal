import { TESTIMONIAL_PLACEHOLDERS } from "@/src/data/content";

export function WallOfLoveSection() {
  const rowOne = TESTIMONIAL_PLACEHOLDERS.slice(0, 6);
  const rowTwo = TESTIMONIAL_PLACEHOLDERS.slice(6, 12);

  return (
    <section
      id="wall-of-love"
      aria-label="Reader feedback placeholders"
      className="grain-surface bg-[var(--oat)] py-24 md:py-28 overflow-x-clip"
    >
      <div className="editorial-container relative z-10 mb-12">
        <div className="max-w-[680px]">
          <h2 className="type-h2 text-[var(--ink)]">
            Kind words from readers.
          </h2>
          <p className="mt-4 max-w-[54ch] font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
            Placeholder cards ready for approved quotes — no invented testimonials.
          </p>
        </div>
      </div>

      <div className="marquee-viewport relative z-10 space-y-5 overflow-hidden">
        {/* Row 1: moves left */}
        <div className="marquee-track-left gap-5 pr-5">
          {[...rowOne, ...rowOne].map((item, idx) => (
            <article
              key={`r1-${item.id}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-[20px] border border-dashed border-[var(--hairline-strong)] bg-[var(--paper)] p-6 sm:w-[360px]"
            >
              <p className="font-body text-[16px] leading-[1.6] text-[var(--ink)]">
                {item.quote}
              </p>
              <div className="mt-6 border-t border-[var(--hairline)] pt-4 font-body text-[14px] text-[var(--cocoa)]">
                Name · Role
              </div>
            </article>
          ))}
        </div>

        {/* Row 2: moves right */}
        <div className="marquee-track-right gap-5 pr-5">
          {[...rowTwo, ...rowTwo].map((item, idx) => (
            <article
              key={`r2-${item.id}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-[20px] border border-dashed border-[var(--hairline-strong)] bg-[var(--beige)] p-6 sm:w-[360px]"
            >
              <p className="font-body text-[16px] leading-[1.6] text-[var(--ink)]">
                {item.quote}
              </p>
              <div className="mt-6 border-t border-[var(--hairline)] pt-4 font-body text-[14px] text-[var(--cocoa)]">
                Name · Role
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
