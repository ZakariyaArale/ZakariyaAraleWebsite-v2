import type { ReactNode } from "react";

/** CSS-built phone. Pass `children` (e.g. a <video autoPlay loop muted playsInline />) to replace the placeholder screen. */
export function PhoneMockup({ children }: { children?: ReactNode }) {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]">
      <div aria-hidden className="glow-silver absolute -inset-24 -z-10 blur-2xl" />
      <div className="animate-float">
        <div className="bg-silver shadow-chrome rounded-[3rem] p-[3px]">
          <div className="rounded-[2.85rem] bg-surface p-[10px]">
            <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.3rem] bg-background">
              <div aria-hidden className="absolute left-1/2 top-3 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-background ring-1 ring-border" />
              {children ?? <PlaceholderScreen />}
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

function PlaceholderScreen() {
  return (
    <div className="flex h-full flex-col gap-3 p-5 pt-14" role="img" aria-label="App preview placeholder">
      <div className="h-3 w-20 rounded bg-surface-2" />
      <div className="text-silver font-display text-2xl font-semibold">Hello.</div>
      <div className="border-gradient h-32 rounded-2xl bg-surface" />
      <div className="grid grid-cols-2 gap-3">
        <div className="border-gradient h-20 rounded-xl bg-surface" />
        <div className="border-gradient h-20 rounded-xl bg-surface" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-surface-2" />
          <div className="h-2 flex-1 rounded bg-surface-2" />
        </div>
      ))}
      <div className="mt-auto font-mono text-[10px] uppercase tracking-widest text-muted-foreground">video placeholder</div>
    </div>
  );
}
