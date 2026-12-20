import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export function Footer() {
    const reducedMotion = useReducedMotion();

    return (
        <footer className="relative z-10 border-t border-border">
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="text-muted-foreground">Zakariya Arale <span aria-hidden="true">/</span> {new Date().getFullYear()}</p>
            </div>
        </footer>
    );
}