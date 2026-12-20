import { useRef, useState, type FormEvent, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Github, Linkedin, Mail } from "lucide-react";

const emailAddress = "arale.zakariya123@gmail.com";

type ContactFormData = {
    name: string;
    email: string;
    message: string;
};

type ContactErrors = Partial<Record<keyof ContactFormData, string>>;

async function submitContactForm(data: ContactFormData): Promise<void> {
    const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
}

export function Contact() {
    const reducedMotion = useReducedMotion();
    const emailButtonRef = useRef<HTMLButtonElement>(null);
    const [values, setValues] = useState<ContactFormData>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<ContactErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleMagneticMove = (event: PointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "touch" || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left - bounds.width / 2;
        const y = event.clientY - bounds.top - bounds.height / 2;
        event.currentTarget.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    };

    const handleMagneticLeave = () => {
        if (emailButtonRef.current) emailButtonRef.current.style.transform = "translate(0, 0)";
    };

    const handleEmailClick = async () => {
        try {
            if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
            await navigator.clipboard.writeText(emailAddress);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${emailAddress}`;
        }
    };

    const updateField = (field: keyof ContactFormData, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
        setIsSubmitted(false);
    };

    const validate = (): ContactErrors => {
        const nextErrors: ContactErrors = {};
        if (!values.name.trim()) nextErrors.name = "Please enter your name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = "Enter a valid email address.";
        if (!values.message.trim()) nextErrors.message = "Please add a message.";
        return nextErrors;
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) return;

        setIsSubmitting(true);
        try {
            await submitContactForm(values);
            setIsSubmitted(true);
            setValues({ name: "", email: "", message: "" });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-6xl scroll-mt-20 overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
            <div aria-hidden className="glow-silver pointer-events-none absolute left-1/2 top-24 z-0 h-[30rem] w-[min(90vw,58rem)] -translate-x-1/2 opacity-70" />
            <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
            >
                <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
                        <h2 id="contact-title" className="text-silver mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                            Let's build something.
                        </h2>
                        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                            Open to internships, full-time roles, and collaborations.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-5">
                            <button
                                ref={emailButtonRef}
                                type="button"
                                onClick={handleEmailClick}
                                onPointerMove={handleMagneticMove}
                                onPointerLeave={handleMagneticLeave}
                                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-[transform,background-color] duration-200 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                aria-label={`Copy ${emailAddress} to clipboard`}
                            >
                                <Mail size={17} aria-hidden />
                                {emailAddress}
                            </button>
                            <nav aria-label="Social links" className="flex items-center gap-2">
                                <a href="https://github.com/ZakariyaArale" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-silver-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                                    <Github size={19} aria-hidden />
                                </a>
                                <a href="https://www.linkedin.com/in/zakariya-arale/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-silver-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                                    <Linkedin size={19} aria-hidden />
                                </a>
                            </nav>
                        </div>
                    </div>

                    <div className="border-gradient relative rounded-2xl bg-background/80 p-5 sm:p-7">
                        <form noValidate onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">Name</label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    autoComplete="name"
                                    value={values.name}
                                    onChange={(event) => updateField("name", event.target.value)}
                                    aria-invalid={Boolean(errors.name)}
                                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                                    className="min-h-11 w-full rounded-md border border-input bg-surface px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-silver-300 focus-visible:ring-2 focus-visible:ring-ring/40"
                                />
                                {errors.name && <p id="contact-name-error" className="mt-1.5 text-sm text-red-300" role="alert">{errors.name}</p>}
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">Email</label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={values.email}
                                    onChange={(event) => updateField("email", event.target.value)}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                                    className="min-h-11 w-full rounded-md border border-input bg-surface px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-silver-300 focus-visible:ring-2 focus-visible:ring-ring/40"
                                />
                                {errors.email && <p id="contact-email-error" className="mt-1.5 text-sm text-red-300" role="alert">{errors.email}</p>}
                            </div>
                            <div>
                                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={4}
                                    value={values.message}
                                    onChange={(event) => updateField("message", event.target.value)}
                                    aria-invalid={Boolean(errors.message)}
                                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                                    className="w-full resize-y rounded-md border border-input bg-surface px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-silver-300 focus-visible:ring-2 focus-visible:ring-ring/40"
                                />
                                {errors.message && <p id="contact-message-error" className="mt-1.5 text-sm text-red-300" role="alert">{errors.message}</p>}
                            </div>
                            <div className="flex flex-wrap items-center gap-4 pt-1">
                                <button type="submit" disabled={isSubmitting} className="inline-flex min-h-11 items-center justify-center rounded-full border border-silver-300/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                                    {isSubmitting ? "Sending..." : "Send message"}
                                </button>
                                {isSubmitted && <p role="status" className="text-sm text-silver-300">Thanks for reaching out. Your email app should open with your message ready to send.</p>}
                            </div>
                        </form>
                    </div>
                </div>
            </motion.div>
            <div aria-live="polite" aria-atomic="true" className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2">
                {copied && (
                    <span className="inline-flex animate-in fade-in slide-in-from-bottom-2 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-foreground shadow-chrome">
                        <Check size={15} aria-hidden /> Copied
                    </span>
                )}
            </div>
        </section>
    );
}