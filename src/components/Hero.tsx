import { motion, useReducedMotion } from "framer-motion";
import { PhoneMockup } from "./PhoneMockup";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pb-24 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <motion.p {...fade(0.4)} className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Software Engineer · Android / Mobile
        </motion.p>
        <motion.h1 {...fade(0.5)} id="hero-title" className="text-shimmer mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          I build mobile apps people love.
        </motion.h1>
        <motion.p {...fade(0.65)} className="mt-6 max-w-lg text-base text-muted-foreground sm:text-lg">
          Placeholder intro — crafting fast, polished Android and cross-platform experiences with Kotlin, Compose and a love for detail.
        </motion.p>
        <motion.div {...fade(0.8)} className="mt-10 flex flex-wrap gap-4">
          <a href="#projects" className="bg-silver rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
            View Projects
          </a>
          <a href="/resume.pdf" download className="border-gradient rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2">
            Download Résumé
          </a>
        </motion.div>
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.92, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease }}
      >
        <PhoneMockup />
      </motion.div>
    </section>
  );
}
