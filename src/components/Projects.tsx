import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { PhoneMockup } from "./PhoneMockup";

type Project = { title: string; description: string; tags: string[]; github: string; demo: string; screen: "feed" | "stats" | "chat" };

const projects: Project[] = [
  { title: "Pulse Fitness", description: "Placeholder — a workout tracker with live heart-rate sync and offline-first data.", tags: ["Kotlin", "Compose", "Room", "Wear OS"], github: "#", demo: "#", screen: "stats" },
  { title: "Driftwood", description: "Placeholder — a minimal journaling app with on-device ML mood insights.", tags: ["Kotlin", "ML Kit", "Hilt", "Coroutines"], github: "#", demo: "#", screen: "feed" },
  { title: "Relay Chat", description: "Placeholder — real-time encrypted messaging built for low-bandwidth networks.", tags: ["KMP", "Ktor", "WebSockets", "SQLDelight"], github: "#", demo: "#", screen: "chat" },
];

function Screen({ kind, title }: { kind: Project["screen"]; title: string }) {
  return (
    <div className="flex h-full flex-col gap-3 p-5 pt-14" role="img" aria-label={`${title} app screen placeholder`}>
      <div className="h-3 w-16 rounded bg-surface-2" />
      <div className="text-silver font-display text-xl font-semibold">{title}</div>
      {kind === "stats" && (
        <>
          <div className="border-gradient flex h-28 items-end gap-2 rounded-2xl bg-surface p-3">
            {[40, 70, 55, 90, 65, 80].map((h, i) => <div key={i} className="bg-silver flex-1 rounded-sm opacity-80" style={{ height: `${h}%` }} />)}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="border-gradient h-16 rounded-xl bg-surface" /><div className="border-gradient h-16 rounded-xl bg-surface" />
          </div>
        </>
      )}
      {kind === "feed" && [0, 1, 2].map((i) => (
        <div key={i} className="border-gradient space-y-2 rounded-xl bg-surface p-3">
          <div className="h-2 w-1/2 rounded bg-surface-2" /><div className="h-2 w-full rounded bg-surface-2" /><div className="h-2 w-3/4 rounded bg-surface-2" />
        </div>
      ))}
      {kind === "chat" && (
        <div className="flex flex-1 flex-col justify-end gap-2">
          {[["w-3/4", "self-start bg-surface-2"], ["w-2/3", "self-end bg-silver opacity-80"], ["w-1/2", "self-start bg-surface-2"], ["w-3/5", "self-end bg-silver opacity-80"]].map(([w, c], i) => (
            <div key={i} className={`h-7 rounded-2xl ${w} ${c}`} />
          ))}
          <div className="border-gradient mt-2 h-9 rounded-full bg-surface" />
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p, index, onActive }: { p: Project; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const reduce = useReducedMotion();
  useEffect(() => { if (inView) onActive(index); }, [inView, index, onActive]);

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="lg:flex lg:min-h-[80vh] lg:items-center"
      style={{ perspective: 1000 }}
    >
      <div className="group border-gradient w-full rounded-3xl bg-surface p-6 transition-[transform,box-shadow] duration-500 ease-out hover:shadow-[0_0_60px_-10px_var(--silver-300)] motion-safe:hover:[transform:rotateX(3deg)_rotateY(-4deg)_translateY(-4px)] sm:p-8">
        <div className="mb-8 lg:hidden">
          <PhoneMockup><Screen kind={p.screen} title={p.title} /></PhoneMockup>
        </div>
        <p className="font-mono text-xs text-muted-foreground">0{index + 1}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-3 text-muted-foreground">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {p.tags.map((t) => <li key={t} className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{t}</li>)}
        </ul>
        <div className="mt-6 flex gap-5 text-sm font-semibold">
          <a href={p.github} className="text-foreground underline-offset-4 hover:underline" aria-label={`${p.title} on GitHub`}>GitHub ↗</a>
          <a href={p.demo} className="text-foreground underline-offset-4 hover:underline" aria-label={`${p.title} demo`}>Demo ↗</a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [active, setActive] = useState(0);
  const p = projects[active] ?? projects[0]!;
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Selected work</p>
      <h2 id="projects-title" className="text-silver mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Projects</h2>
      <div className="mt-12 grid gap-10 lg:mt-0 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="space-y-10 lg:space-y-0">
          {projects.map((proj, i) => <ProjectCard key={proj.title} p={proj} index={i} onActive={setActive} />)}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-screen items-center justify-center">
            <PhoneMockup>
              <AnimatePresence mode="wait">
                <motion.div key={p.title} className="h-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                  <Screen kind={p.screen} title={p.title} />
                </motion.div>
              </AnimatePresence>
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
