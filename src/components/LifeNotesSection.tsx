import { Mail } from "lucide-react";
import { LIFENOTES_INBOX_TITLES } from "@/src/data/content";
import { DemoEmailForm } from "./DemoEmailForm";
import { MarkerHighlight } from "./Sparkle";

export function LifeNotesSection() {
  // Duplicate inbox entries for smooth continuous loop inside the phone mockup
  const repeatedInbox = [
    ...LIFENOTES_INBOX_TITLES,
    ...LIFENOTES_INBOX_TITLES,
    ...LIFENOTES_INBOX_TITLES,
    ...LIFENOTES_INBOX_TITLES,
  ];

  return (
    <section
      id="lifenotes"
      className="grain-surface bg-[var(--oat)] py-24 md:py-32 overflow-x-clip"
    >
      <div className="editorial-container relative z-10">
        <div className="editorial-grid items-center gap-y-14">
          {/* Left: Copy & Demo Form */}
          <div className="col-span-12 lg:col-span-7">
            <h2 className="type-h2 text-[var(--ink)]">
              A friendly email, once a{" "}
              <MarkerHighlight>week(ish)</MarkerHighlight>.
            </h2>
            <p className="mt-6 max-w-[54ch] font-body text-[18px] leading-[1.65] text-[var(--cocoa)]">
              Actionable productivity tips, practical life advice and highlights from my favourite books. Free, and always will be.
            </p>

            <div className="mt-9">
              <DemoEmailForm inputId="lifenotes-email" variant="light" />
            </div>
          </div>

          {/* Right: Phone mockup with slowly scrolling inbox */}
          <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="phone-mockup relative w-full max-w-[330px] rounded-[40px] border-[8px] border-[var(--ink)] bg-[var(--paper)] p-5 shadow-[0_24px_56px_rgba(28,24,20,0.14)]">
              {/* Top speaker bar */}
              <div
                aria-hidden="true"
                className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[var(--ink)]/15"
              />

              <div className="mb-4 flex items-center justify-between border-b border-[var(--hairline)] pb-3">
                <div className="flex items-center gap-2 text-[var(--ink)]">
                  <Mail size={16} aria-hidden="true" />
                  <span className="font-display text-[17px] font-bold">Inbox</span>
                </div>
                <span className="font-body text-[13px] text-[var(--cocoa)]">
                  Ali Abdaal
                </span>
              </div>

              {/* Scrolling inbox viewport */}
              <div className="relative h-[300px] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-[var(--paper)] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-[var(--paper)] to-transparent"
                />

                <div className="inbox-scroll-track space-y-3">
                  {repeatedInbox.map((mail, idx) => (
                    <div
                      key={`${mail.title}-${idx}`}
                      className="rounded-[14px] border border-[var(--hairline)] bg-[var(--beige)] px-4 py-3.5"
                    >
                      <p className="font-display text-[16px] font-semibold leading-snug text-[var(--ink)]">
                        {mail.title}
                      </p>
                      <p className="mt-1 font-body text-[13px] text-[var(--cocoa)]">
                        {mail.meta}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
