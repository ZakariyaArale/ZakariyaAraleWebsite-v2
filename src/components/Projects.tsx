import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Project = { title: string; description: string; tags: string[]; github: string; demo: string };

const projects: Project[] = [
	{
		title: "Pulse Fitness",
		description: "A workout tracker with live heart-rate sync and offline-first data.",
		tags: ["Kotlin", "Compose", "Room", "Wear OS"],
		github: "#",
		demo: "#",
	},
	{
		title: "Driftwood",
		description: "A minimal journaling app with on-device ML mood insights.",
		tags: ["Kotlin", "ML Kit", "Hilt", "Coroutines"],
		github: "#",
		demo: "#",
	},
	{
		title: "Relay Chat",
		description: "Real-time encrypted messaging built for low-bandwidth networks.",
		tags: ["KMP", "Ktor", "WebSockets", "SQLDelight"],
		github: "#",
		demo: "#",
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
				<div className="mt-6 flex gap-5 text-sm font-semibold">
					<a href={p.github} className="text-foreground underline-offset-4 hover:underline" aria-label={`${p.title} on GitHub`}>
						GitHub ↗
					</a>
					<a href={p.demo} className="text-foreground underline-offset-4 hover:underline" aria-label={`${p.title} demo`}>
						Demo ↗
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
