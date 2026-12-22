import { useRef } from "react";
import { STATS_ITEMS } from "@/src/data/content";
import { gsap, MOTION, useGSAP, useReducedMotion } from "@/src/lib/motion";

export function StatsRibbon() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const counters = sectionRef.current.querySelectorAll<HTMLElement>("[data-count-target]");

      counters.forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const decimals = Number(el.dataset.countDecimals || 0);
        const suffix = el.dataset.countSuffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: MOTION.duration.statCount,
          ease: MOTION.ease.ui,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
          onUpdate: () => {
            if (decimals > 0) {
              el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
            } else {
              el.textContent = `${Math.round(counter.val).toLocaleString("en-US")}${suffix}`;
            }
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Audience reach"
      className="grain-surface bg-[var(--beige)] py-16 md:py-20"
    >
      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 gap-y-8 border-y border-[var(--hairline-strong)] py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {STATS_ITEMS.map((item) => {
            const formattedStatic =
              item.staticText ??
              (item.decimals
                ? `${item.target?.toFixed(item.decimals)}${item.suffix ?? ""}`
                : `${item.target?.toLocaleString("en-US")}${item.suffix ?? ""}`);

            return (
              <div
                key={item.id}
                className="flex flex-col items-start gap-1"
              >
                <span
                  data-count-target={item.target}
                  data-count-decimals={item.decimals}
                  data-count-suffix={item.suffix}
                  className="font-display text-[clamp(2.2rem,3.6vw,3.3rem)] font-bold leading-none tracking-tight text-[var(--ink)] tabular-nums"
                >
                  {formattedStatic}
                </span>
                <span className="font-body text-[16px] text-[var(--cocoa)]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
