import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { gsap, useReducedMotion } from "@/src/lib/motion";

interface DemoEmailFormProps {
  buttonLabel?: string;
  variant?: "light" | "forest";
  inputId: string;
}

export function DemoEmailForm({
  buttonLabel = "Join LifeNotes, free",
  variant = "light",
  inputId,
}: DemoEmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const reducedMotion = useReducedMotion();
  const burstRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitted");
    setErrorMsg("");

    // Pure demo burst — no data is saved or transmitted anywhere
    if (!reducedMotion && burstRef.current) {
      const particles = burstRef.current.querySelectorAll(".burst-dot");
      gsap.fromTo(
        particles,
        { x: 0, y: 0, scale: 0, opacity: 1 },
        {
          x: (i) => Math.cos((i / particles.length) * Math.PI * 2) * (36 + (i % 2) * 18),
          y: (i) => Math.sin((i / particles.length) * Math.PI * 2) * (28 + (i % 3) * 14),
          scale: 1,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.02,
        },
      );
    }
  };

  const isForest = variant === "forest";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-[500px]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          disabled={status === "submitted"}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setErrorMsg("");
            }
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? `${inputId}-error` : undefined}
          className={`min-h-[50px] flex-1 rounded-full border px-5 font-body text-[16px] transition-colors ${
            isForest
              ? "border-[var(--hairline-forest)] bg-white/10 text-[var(--paper)] placeholder:text-white/55 focus:border-[var(--butter)]"
              : "border-[var(--hairline-strong)] bg-[var(--paper)] text-[var(--ink)] placeholder:text-[var(--cocoa)]/75 focus:border-[var(--ink)]"
          } disabled:opacity-70`}
        />

        <div className="relative shrink-0">
          <button
            type="submit"
            disabled={status === "submitted"}
            className={`${
              isForest ? "btn-forest-light" : "btn-ink"
            } w-full sm:w-auto !min-h-[50px] !px-6 transition-all duration-300 ${
              status === "submitted"
                ? "!bg-[var(--butter)] !border-[var(--butter)] !text-[var(--ink)]"
                : ""
            }`}
          >
            {status === "submitted" ? (
              <>
                <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                <span>Joined (demo)</span>
              </>
            ) : (
              <span>{buttonLabel}</span>
            )}
          </button>

          {/* Transient sparkle burst */}
          <div
            ref={burstRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <svg
                key={i}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                className="burst-dot absolute -left-[7px] -top-[7px] opacity-0"
              >
                <path
                  d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z"
                  fill={i % 2 === 0 ? "var(--tangerine)" : "var(--butter)"}
                />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {status === "error" ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className={`mt-2.5 text-[14px] font-medium ${
            isForest ? "text-[var(--butter)]" : "text-[#8A2F1C]"
          }`}
        >
          {errorMsg}
        </p>
      ) : status === "submitted" ? (
        <p
          role="status"
          aria-live="polite"
          className={`mt-2.5 text-[14px] ${
            isForest ? "text-[var(--on-forest)]" : "text-[var(--cocoa)]"
          }`}
        >
          Demo only — no email address was stored or sent.
        </p>
      ) : (
        <p
          className={`mt-2.5 text-[14px] ${
            isForest ? "text-[var(--on-forest)]" : "text-[var(--cocoa)]"
          }`}
        >
          Demo form only. Nothing is stored.
        </p>
      )}
    </form>
  );
}
