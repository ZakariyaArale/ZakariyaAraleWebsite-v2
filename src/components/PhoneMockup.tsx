import type { ReactNode } from "react";

/** CSS-built phone frame. */
export function PhoneMockup({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]">
      <div aria-hidden className="glow-silver absolute -inset-24 -z-10 blur-2xl" />
      <div className="animate-float">
        <div className="bg-silver shadow-chrome rounded-[3rem] p-[3px]">
          <div className="rounded-[2.85rem] bg-surface p-[10px]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.3rem] bg-background">
              <div aria-hidden className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-background ring-1 ring-border" />
              {children}
            </div>
          </div>
        </div>
        <span aria-hidden className="bg-silver absolute -right-[3px] top-28 h-16 w-[3px] rounded-r" />
        <span aria-hidden className="bg-silver absolute -left-[3px] top-24 h-10 w-[3px] rounded-l" />
        <span aria-hidden className="bg-silver absolute -left-[3px] top-40 h-10 w-[3px] rounded-l" />
      </div>
    </div>
  );
}
