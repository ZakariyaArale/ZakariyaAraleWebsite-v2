import { motion, useReducedMotion } from "framer-motion";
import { publicAsset } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 md:pt-24">
      <div className="max-w-3xl">
        <motion.p {...fade(0.4)} className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Software Engineer · Android / Mobile
        </motion.p>
        <motion.h1 {...fade(0.5)} id="hero-title" className="text-shimmer mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Hi I'm Zakariya Arale
        </motion.h1>
        <motion.p {...fade(0.65)} className="mt-6 max-w-3xl text-base text-muted-foreground sm:text-lg">
          I’m a third year Computer Science (Software Engineering) student at the University of Toronto Scarborough and an Android Engineering Intern at Wattpad, passionate about building impactful, reliable, and accessible software.
          <br />
          <br />
          At Wattpad, I’m improving how the app works with assistive technology like TalkBack. See one of those fixes and what I learned from it in my <a href="#artifact" className="text-foreground underline underline-offset-4 transition-colors hover:text-silver-300 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">featured artifact</a>.
          <br />
          <br />
          Before Wattpad, I contributed to team and independent software projects, including SmartAir, an app that helps parents manage their child’s health data, and an asynchronous Battleship gaming server. Beyond coding, I’ve been active in extracurriculars and community initiatives across Toronto, and I’m a TA at UofT, where I enjoy helping others with course material.
          <br />
          <br />
          Looking ahead, I’m continuing to grow as a mobile engineer, building and maintaining apps that are accessible and reliable for everyone.
        </motion.p>
        <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap gap-4">
          <a href={publicAsset("resume.pdf")} download className="border-gradient rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2">
            Download Résumé
          </a>
        </motion.div>
      </div>
    </section>
  );
}
