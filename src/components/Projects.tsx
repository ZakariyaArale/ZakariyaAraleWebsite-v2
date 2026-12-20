import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Project = { title: string; description: string; tags: string[]; github: string; image: string };

const projects: Project[] = [
  {
    title: "SmartAir",
    description: "Collaborated with a team of five to build an app that securely helps parents manage their asthmatic child's healthcare data while enabling children to interactively learn and track their lung performance.",
    tags: ["Android", "Java", "XML", "Scrum", "Firebase", "OOP"],
    github: "https://github.com/ZakariyaArale/SmartAir",
    image: "/projects/project1.png",
  },
  {
    title: "Async_Battleship",
    description: "Built a high-performance asynchronous server that manages client connections and synchronizes gameplay to simulate the classic Battleship experience.",
    tags: ["C", "Linux", "Makefile"],
    github: "https://github.com/ZakariyaArale/Async_Battleship",
    image: "/projects/project2.png",
  },
  {
    title: "Cardio_Predictor",
    description: "Engineered a Random Forest machine learning model with scikit-learn to accurately predict cardiovascular disease risk from patient health data.",
    tags: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
    github: "https://github.com/ZakariyaArale/Cardio_Predictor",
    image: "/projects/project3.png",
  },
  {
    title: "AccountSim",
    description: "Developed an interactive Java program that simulates secure bank account transactions, including account creation, deposits, withdrawals, interest calculation, and login authentication.",
    tags: ["Java", "OOP"],
    github: "https://github.com/ZakariyaArale/AccountSim",
    image: "/projects/project4.png",
  },
];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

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
        <div className="mb-6 overflow-hidden rounded-2xl border border-border bg-background">
          <img src={p.image} alt={`${p.title} preview`} className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <p className="font-mono text-xs text-muted-foreground">0{index + 1}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
        <p className="mt-3 text-muted-foreground">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-foreground underline-offset-4 hover:underline" aria-label={`${p.title} on GitHub`}>
            View on GitHub ↗
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Selected work</p>
      <h2 id="projects-title" className="text-silver mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        Projects
      </h2>
      <div className="mt-12 space-y-10 lg:mt-0 lg:space-y-0">
        {projects.map((proj, i) => (
          <ProjectCard key={proj.title} p={proj} index={i} />
        ))}
      </div>
    </section>
  );
}
