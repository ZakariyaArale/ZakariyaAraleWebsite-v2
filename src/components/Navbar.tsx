import { motion, useReducedMotion } from "framer-motion";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#artifact", label: "Artifact" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const reduce = useReducedMotion();
  return (
    <motion.header
      initial={reduce ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass sticky top-0 z-50 border-b border-border"
    >
      <nav aria-label="Primary" className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-y-3 px-5 py-3 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold text-silver">
          [YOUR NAME]
        </a>
        <ul className="order-3 flex w-full items-center justify-between gap-3 md:order-none md:w-auto md:gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="border-gradient rounded-full bg-surface-2 px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-surface"
        >
          Contact
        </a>
      </nav>
    </motion.header>
  );
}
