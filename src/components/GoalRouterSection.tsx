import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GOAL_OPTIONS } from "@/src/data/content";
import { Flip, gsap, MOTION, useReducedMotion } from "@/src/lib/motion";

interface GoalRouterSectionProps {
  onNavigate?: (href: string) => void;
}

export function GoalRouterSection({ onNavigate }: GoalRouterSectionProps) {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(GOAL_OPTIONS[0].id);

  const stageRef = useRef<HTMLDivElement>(null);
  const pillGroupRef = useRef<HTMLDivElement>(null);
  const sunPointerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const prevSunPos = useRef<{ x: number; y: number } | null>(null);

  const activeGoal = GOAL_OPTIONS.find((g) => g.id === selectedId) ?? GOAL_OPTIONS[0];

  const moveSunToPill = (id: string, animate: boolean) => {
    const stage = stageRef.current;
    const pill = pillRefs.current.get(id);
    const sun = sunPointerRef.current;
    if (!stage || !pill || !sun) return;

    const stageRect = stage.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    const targetX = pillRect.left - stageRect.left + pillRect.width * 0.14;
    const targetY = pillRect.top - stageRect.top - 10;

    if (!animate || reducedMotion || !prevSunPos.current) {
      gsap.set(sun, { x: targetX, y: targetY, opacity: 1 });
      prevSunPos.current = { x: targetX, y: targetY };
      return;
    }

    const start = prevSunPos.current;
    const midX = (start.x + targetX) / 2;
    const midY = Math.min(start.y, targetY) - 44;

    gsap.killTweensOf(sun);
    gsap.to(sun, {
      duration: MOTION.duration.sunArc,
      ease: MOTION.ease.arc,
      keyframes: [
        { x: midX, y: midY, scale: 1.25, duration: 0.5, ease: "power2.out" },
        { x: targetX, y: targetY, scale: 1, duration: 0.5, ease: "power2.inOut" },
      ],
      onComplete: () => {
        prevSunPos.current = { x: targetX, y: targetY };
      },
    });
    prevSunPos.current = { x: targetX, y: targetY };
  };

  // Position sun initially and on resize
  useEffect(() => {
    const update = () => moveSunToPill(selectedId, false);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [selectedId]);

  const handleSelect = (id: string) => {
    if (id === selectedId) return;

    if (!reducedMotion && cardRef.current) {
      flipStateRef.current = Flip.getState(cardRef.current);
    }
    setSelectedId(id);
    moveSunToPill(id, true);
  };

  // Unfold result card with GSAP Flip
  useLayoutEffect(() => {
    const card = cardRef.current;
    const state = flipStateRef.current;
    if (!card || !state) return;

    flipStateRef.current = null;
    if (reducedMotion) return;

    Flip.from(state, {
      duration: MOTION.duration.flipCard,
      ease: MOTION.ease.entrance,
      absolute: false,
      nested: false,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }),
    });

    const contentNodes = card.querySelectorAll(".router-card-content");
    gsap.fromTo(
      contentNodes,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.04,
        duration: 0.45,
        ease: MOTION.ease.entrance,
      },
    );
  }, [selectedId, reducedMotion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = GOAL_OPTIONS.findIndex((g) => g.id === selectedId);
    let nextIdx = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nextIdx = (idx + 1) % GOAL_OPTIONS.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nextIdx = (idx - 1 + GOAL_OPTIONS.length) % GOAL_OPTIONS.length;
    }
    if (nextIdx !== idx) {
      const next = GOAL_OPTIONS[nextIdx];
      handleSelect(next.id);
      pillRefs.current.get(next.id)?.focus();
    }
  };

  const handleResultLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
      id="pick-your-goal"
      className="relative z-20 -mt-[80px] px-3 sm:px-5 md:px-6"
    >
      <div
        className="grain-surface mx-auto max-w-[1280px] overflow-hidden rounded-[36px] border border-[var(--hairline)] bg-[var(--oat)] px-6 py-12 sm:px-10 md:px-14 md:py-16"
      >
        <div ref={stageRef} className="relative z-10">
          {/* Arc-moving tangerine sun pointer */}
          <div
            ref={sunPointerRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full sm:block"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #F7D774 0%, var(--tangerine) 68%)",
              boxShadow: "0 4px 16px rgba(242, 140, 56, 0.45)",
              opacity: 0,
            }}
          />

          <div className="max-w-[780px]">
            <h2 className="type-h2 text-[var(--ink)]">
              What do you want to get better at?
            </h2>
            <p className="mt-4 max-w-[56ch] font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
              Pick one focus below and I&apos;ll point you to the single best place to start.
            </p>
          </div>

          {/* Interactive Goal Pills */}
          <div
            ref={pillGroupRef}
            role="radiogroup"
            aria-label="Choose your goal"
            onKeyDown={handleKeyDown}
            className="relative z-10 mt-9 flex flex-wrap gap-3"
          >
            {GOAL_OPTIONS.map((goal) => {
              const isSelected = goal.id === selectedId;
              return (
                <button
                  key={goal.id}
                  ref={(el) => {
                    if (el) pillRefs.current.set(goal.id, el);
                    else pillRefs.current.delete(goal.id);
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(goal.id)}
                  className={`relative min-h-[50px] overflow-hidden rounded-full border px-5 py-3 text-left font-body text-[16px] font-medium transition-colors duration-200 md:px-6 ${
                    isSelected
                      ? "border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]"
                      : "border-[var(--hairline-strong)] bg-transparent text-[var(--ink)] hover:bg-[var(--paper)]/70"
                  }`}
                >
                  {/* Butter marker backing behind active pill text */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-2 h-[14px] rounded-full bg-[var(--butter)] transition-[clip-path,opacity] duration-500 ease-out"
                    style={{
                      clipPath: isSelected ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                      opacity: isSelected ? 0.92 : 0,
                    }}
                  />
                  <span className="relative z-10">{goal.label}</span>
                </button>
              );
            })}
          </div>

          {/* Unfolding Result Card via GSAP Flip */}
          <div
            ref={cardRef}
            aria-live="polite"
            className="mt-10 rounded-[28px] border border-[var(--hairline)] bg-[var(--paper)] p-7 sm:p-9 md:p-10"
            style={{ boxShadow: "0 14px 40px rgba(28, 24, 20, 0.05)" }}
          >
            <div className="editorial-grid items-center gap-y-6">
              <div className="col-span-12 lg:col-span-8">
                <p className="router-card-content font-body text-[15px] font-medium text-[var(--cocoa)]">
                  Best match · {activeGoal.price}
                </p>
                <h3 className="router-card-content mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] md:text-[2.6rem] md:leading-[1.05]">
                  {activeGoal.product}
                </h3>
                <p className="router-card-content mt-3 max-w-[58ch] font-body text-[18px] leading-[1.6] text-[var(--ink)]">
                  {activeGoal.promise}
                </p>
                <p className="router-card-content mt-2 font-body text-[16px] text-[var(--cocoa)]">
                  {activeGoal.audience}
                </p>
              </div>

              <div className="col-span-12 lg:col-span-4 flex flex-col items-start lg:items-end justify-center gap-3">
                <a
                  href={activeGoal.href}
                  target={activeGoal.href.startsWith("http") ? "_blank" : undefined}
                  rel={activeGoal.href.startsWith("http") ? "noreferrer" : undefined}
                  onClick={(e) => handleResultLink(e, activeGoal.href)}
                  className="router-card-content btn-ink w-full sm:w-auto"
                >
                  <span>{activeGoal.ctaLabel}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <span className="router-card-content font-body text-[14px] text-[var(--cocoa)]">
                  {activeGoal.href.startsWith("http")
                    ? "Opens official page in new tab"
                    : "Scrolls to LifeNotes below"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 font-body text-[16px] text-[var(--cocoa)]">
            <span>Not sure?</span>
            <a
              href="#lifenotes"
              onClick={(e) => handleResultLink(e, "#lifenotes")}
              className="font-medium text-[var(--ink)] underline decoration-[var(--tangerine)] decoration-2 underline-offset-4 hover:opacity-80"
            >
              Start with the free newsletter.
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
