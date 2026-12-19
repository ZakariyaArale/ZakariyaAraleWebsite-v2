import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export function Footer() {
    const reducedMotion = useReducedMotion();

    return (
        <footer className="relative z-10 border-t border-border">
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="text-muted-foreground">[YOUR NAME] <span aria-hidden="true">/</span> {new Date().getFullYear()}</p>
                <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
                    className="inline-flex min-h-10 items-center gap-2 self-start text-foreground transition-colors hover:text-silver-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:self-auto"
                >
                    Back to top <ArrowUp size={16} aria-hidden />
                </button>
            </div>
        </footer>
    );
}