import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/src/data/content";
import { gsap, MOTION, useReducedMotion } from "@/src/lib/motion";
import { Sparkle } from "./Sparkle";

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);

  const pillRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksContainerRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 60);

      if (menuOpen) {
        setHidden(false);
        lastScrollY.current = y;
        return;
      }

      if (y > 180 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y < 120) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!pillRef.current || reducedMotion) return;
    gsap.to(pillRef.current, {
      y: hidden ? -100 : 0,
      scale: compact ? 0.96 : 1,
      duration: 0.38,
      ease: MOTION.ease.ui,
    });
  }, [hidden, compact, reducedMotion]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMenuOpen(false);
      };
      window.addEventListener("keydown", onKey);

      if (!reducedMotion && linksContainerRef.current) {
        gsap.fromTo(
          linksContainerRef.current.querySelectorAll("a, button"),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.45,
            ease: MOTION.ease.entrance,
          },
        );
      }

      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen, reducedMotion]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMenuOpen(false);
      if (onNavigate) {
        onNavigate(href);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <div
          ref={pillRef}
          className="pointer-events-auto flex w-full max-w-[880px] items-center justify-between gap-4 rounded-full border border-[var(--hairline)] bg-[var(--paper)] px-4 py-2 transition-shadow duration-300 md:gap-8 md:px-5"
          style={{
            boxShadow: compact
              ? "0 10px 30px rgba(28, 24, 20, 0.08)"
              : "0 4px 18px rgba(28, 24, 20, 0.04)",
          }}
        >
          {/* Zone 1: Brand wordmark + sparkle */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, "#top")}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-[19px] font-bold tracking-tight text-[var(--ink)] min-h-[44px]"
          >
            <Sparkle size={18} color="var(--tangerine)" />
            <span>Ali Abdaal</span>
          </a>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="shrink-0 whitespace-nowrap font-body text-[15px] font-medium text-[var(--cocoa)] transition-colors duration-200 hover:text-[var(--ink)] hover:underline underline-offset-4 decoration-[var(--tangerine)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action / Mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#lifenotes"
              onClick={(e) => handleLinkClick(e, "#lifenotes")}
              className="hidden md:inline-flex btn-ink !min-h-[44px] !px-5 !py-2.5 !text-[14px]"
            >
              Join LifeNotes, free
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--beige)] text-[var(--ink)] md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen beige overlay */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--beige)] px-6 pb-10 pt-28 md:hidden grain-surface"
      >
        <div ref={linksContainerRef} className="relative z-10 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display text-4xl font-bold tracking-tight text-[var(--ink)] py-2 border-b border-[var(--hairline)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#lifenotes"
            onClick={(e) => handleLinkClick(e, "#lifenotes")}
            className="btn-ink mt-6 w-full !py-4 !text-[17px]"
          >
            Join LifeNotes, free
          </a>
        </div>

        <p className="relative z-10 font-body text-sm text-[var(--cocoa)]">
          Unofficial concept homepage. Not affiliated with Ali Abdaal or Superfocus.
        </p>
      </div>
    </>
  );
}
