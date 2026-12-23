import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
    const [gojoTheme, setGojoTheme] = useState(false);
    const [showHollowPurple, setShowHollowPurple] = useState(false);

    useEffect(() => {
        if (gojoTheme) document.documentElement.dataset["theme"] = "gojo";
        else delete document.documentElement.dataset["theme"];

        return () => {
            if (document.documentElement.dataset["theme"] === "gojo") delete document.documentElement.dataset["theme"];
        };
    }, [gojoTheme]);

    useEffect(() => {
        if (!showHollowPurple) return;
        const timeout = window.setTimeout(() => setShowHollowPurple(false), 5000);
        return () => window.clearTimeout(timeout);
    }, [showHollowPurple]);

    return (
        <footer className="relative z-10 border-t border-border">
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="text-muted-foreground">Zakariya Arale <span aria-hidden="true">/</span> {new Date().getFullYear()}</p>
                <nav aria-label="Social links" className="flex items-center gap-2">
                    <a href="mailto:arale.zakariya123@gmail.com" aria-label="Email Zakariya Arale" title="Email" className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-silver-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                        <Mail size={19} aria-hidden />
                    </a>
                    <a href="https://github.com/ZakariyaArale" target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub" className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-silver-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                        <Github size={19} aria-hidden />
                    </a>
                    <a href="https://www.linkedin.com/in/zakariya-arale/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" title="LinkedIn" className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-silver-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                        <Linkedin size={19} aria-hidden />
                    </a>
                </nav>
                <button
                    type="button"
                    aria-pressed={gojoTheme}
                    aria-label={gojoTheme ? "Turn off Gojo-inspired color theme" : "Turn on Gojo-inspired color theme"}
                    title={gojoTheme ? "Switch to silver theme" : "Switch to Gojo-inspired theme"}
                    onClick={() => {
                        if (gojoTheme) {
                            setGojoTheme(false);
                            setShowHollowPurple(false);
                            return;
                        }
                        setGojoTheme(true);
                        setShowHollowPurple(true);
                    }}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 font-mono text-xs font-semibold tracking-widest transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${gojoTheme ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-silver-300 hover:text-foreground"}`}
                >
                    Gojo
                </button>
            </div>
            {showHollowPurple && (
                <div aria-hidden="true" className="hollow-purple-burst">
                    <span className="hollow-purple-energy hollow-purple-energy--red" />
                    <span className="hollow-purple-energy hollow-purple-energy--blue" />
                    <span className="hollow-purple-fusion" />
                </div>
            )}
        </footer>
    );
}