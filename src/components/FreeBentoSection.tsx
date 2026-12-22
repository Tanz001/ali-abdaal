import { useRef } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { ARTICLE_HEADLINES, BOOK_NOTES_SPINES } from "@/src/data/content";
import { useReducedMotion } from "@/src/lib/motion";
import { MarkerHighlight } from "./Sparkle";

interface TiltTileProps {
  children: React.ReactNode;
  className?: string;
  href: string;
  external?: boolean;
  cursorLabel?: string;
  onNavigate?: (href: string) => void;
}

function TiltTile({
  children,
  className = "",
  href,
  external = true,
  cursorLabel = "View",
  onNavigate,
}: TiltTileProps) {
  const reducedMotion = useReducedMotion();
  const tileRef = useRef<HTMLAnchorElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !tileRef.current) return;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;

    const rect = tileRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 6; // max 3deg tilt
    const ry = (px - 0.5) * 6;

    tileRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    if (shineRef.current) {
      shineRef.current.style.opacity = "1";
      shineRef.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 255, 255, 0.34), transparent 58%)`;
    }
  };

  const handleLeave = () => {
    if (!tileRef.current) return;
    tileRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    if (shineRef.current) {
      shineRef.current.style.opacity = "0";
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!external && href.startsWith("#")) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    }
  };

  return (
    <a
      ref={tileRef}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--hairline)] p-7 transition-transform duration-200 ease-out sm:p-8 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={shineRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-200"
      />
      {children}
    </a>
  );
}

interface FreeBentoSectionProps {
  onNavigate?: (href: string) => void;
}

export function FreeBentoSection({ onNavigate }: FreeBentoSectionProps) {
  return (
    <section
      id="free-resources"
      className="grain-surface bg-[var(--beige)] py-24 md:py-32"
    >
      <div className="editorial-container relative z-10">
        <div className="mb-12 max-w-[760px] md:mb-16">
          <h2 className="type-h2 text-[var(--ink)]">
            Start with something{" "}
            <MarkerHighlight>free</MarkerHighlight>.
          </h2>
          <p className="mt-4 max-w-[54ch] font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
            Hundreds of videos, conversations, articles and book summaries you can explore today.
          </p>
        </div>

        {/* Unequal Bento Grid */}
        <div className="editorial-grid gap-6">
          {/* Tile 1: Large Videos (7 cols) */}
          <TiltTile
            href="https://www.youtube.com/@aliabdaal"
            cursorLabel="Watch"
            className="col-span-12 lg:col-span-7 min-h-[340px] bg-[var(--oat)]"
          >
            <div className="relative z-20 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Videos
                </h3>
                <p className="mt-2 max-w-[42ch] font-body text-[17px] text-[var(--cocoa)]">
                  Evidence-based videos on productivity, studying, work and building a calmer life.
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-[var(--ink)]" size={22} aria-hidden="true" />
            </div>

            <div
              className="relative z-20 mt-8 flex aspect-[16/8.2] w-full items-center justify-center overflow-hidden rounded-[16px] border border-[var(--hairline)]"
              style={{
                background:
                  "linear-gradient(135deg, #27483D 0%, #3E5B4D 45%, #D99B58 100%)",
              }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--paper)] text-[var(--ink)] transition-transform duration-300 group-hover:scale-105">
                <Play size={22} fill="currentColor" className="translate-x-[1px]" aria-hidden="true" />
              </div>
              <span className="absolute bottom-3 left-4 font-body text-[13px] font-medium text-[var(--paper)]">
                Photo: Looping video thumbnail placeholder
              </span>
            </div>
          </TiltTile>

          {/* Tile 2: Podcast (5 cols) */}
          <TiltTile
            href="https://aliabdaal.com/podcast/"
            cursorLabel="View"
            className="col-span-12 lg:col-span-5 min-h-[340px] bg-[var(--sage)]/65"
          >
            <div className="relative z-20 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Podcast
                </h3>
                <p className="mt-2 max-w-[34ch] font-body text-[17px] text-[var(--ink)]/80">
                  Deep Dive conversations with thoughtful entrepreneurs, authors and creators.
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-[var(--ink)]" size={22} aria-hidden="true" />
            </div>

            {/* Animated waveform */}
            <div
              aria-hidden="true"
              className="relative z-20 mt-10 flex h-24 items-end justify-between gap-2 rounded-[16px] bg-[var(--paper)]/70 px-6 py-5"
            >
              {[0.55, 0.9, 0.4, 0.78, 1, 0.62, 0.85, 0.48, 0.92, 0.66, 0.75, 0.42, 0.88, 0.6].map(
                (h, idx) => (
                  <div
                    key={idx}
                    className="wave-bar w-full rounded-full bg-[var(--forest)]"
                    style={{
                      height: `${Math.round(h * 100)}%`,
                      animationDelay: `${idx * 0.11}s`,
                    }}
                  />
                ),
              )}
            </div>
          </TiltTile>

          {/* Tile 3: Articles (5 cols) */}
          <TiltTile
            href="https://aliabdaal.com/articles/"
            cursorLabel="View"
            className="col-span-12 md:col-span-5 min-h-[300px] bg-[var(--paper)]"
          >
            <div className="relative z-20 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Articles
                </h3>
                <p className="mt-2 font-body text-[17px] text-[var(--cocoa)]">
                  Long-form guides you can read at your own pace.
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-[var(--ink)]" size={22} aria-hidden="true" />
            </div>

            <div className="relative z-20 mt-7 space-y-2.5">
              {ARTICLE_HEADLINES.map((article, idx) => (
                <div
                  key={article.title}
                  className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--hairline)] bg-[var(--beige)] px-4 py-3 text-[15px] text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-1"
                  style={{ transitionDelay: `${idx * 35}ms` }}
                >
                  <span className="font-medium truncate">{article.title}</span>
                  <span className="shrink-0 text-[13px] text-[var(--cocoa)]">{article.topic}</span>
                </div>
              ))}
            </div>
          </TiltTile>

          {/* Tile 4: Book Notes (7 cols) */}
          <TiltTile
            href="https://aliabdaal.com/book-notes/"
            cursorLabel="View"
            className="col-span-12 md:col-span-7 min-h-[300px] bg-[var(--oat)]"
          >
            <div className="relative z-20 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Book Notes
                </h3>
                <p className="mt-2 max-w-[44ch] font-body text-[17px] text-[var(--cocoa)]">
                  Key takeaways and highlights from the non-fiction books that shaped my thinking.
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-[var(--ink)]" size={22} aria-hidden="true" />
            </div>

            {/* Spines that lean on hover */}
            <div className="relative z-20 mt-8 flex h-[148px] items-end justify-start gap-2.5 sm:gap-3.5 overflow-hidden px-1">
              {BOOK_NOTES_SPINES.map((spine, idx) => (
                <div
                  key={spine.title}
                  className="flex h-[126px] w-[48px] sm:w-[68px] shrink-0 items-center justify-center rounded-t-[10px] rounded-b-[4px] border border-[var(--hairline)] px-1 transition-transform duration-300 ease-out origin-bottom group-hover:rotate-[7deg]"
                  style={{
                    backgroundColor: spine.bg,
                    color: spine.text,
                    height: `${112 + ((idx * 17) % 32)}px`,
                    transitionDelay: `${idx * 30}ms`,
                  }}
                >
                  <span
                    className="font-display text-[13px] font-semibold tracking-tight whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {spine.title}
                  </span>
                </div>
              ))}
            </div>
          </TiltTile>

          {/* Tile 5: Wide LifeNotes (12 cols) */}
          <TiltTile
            href="#lifenotes"
            external={false}
            onNavigate={onNavigate}
            cursorLabel="View"
            className="col-span-12 bg-[var(--paper)]"
          >
            <div className="relative z-20 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
                  LifeNotes
                </h3>
                <p className="mt-2 max-w-[60ch] font-body text-[17px] text-[var(--cocoa)]">
                  Join 443,000+ readers getting one friendly email each week(ish) with ideas worth trying.
                </p>
              </div>
              <span className="btn-ink self-start sm:self-center">
                <span>Read the preview</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </div>
          </TiltTile>
        </div>
      </div>
    </section>
  );
}
