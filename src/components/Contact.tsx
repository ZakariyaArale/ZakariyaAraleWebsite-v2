import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import emailjs from "@emailjs/browser";

const emailAddress = "arale.zakariya123@gmail.com";

type ContactFormData = {
    name: string;
    email: string;
    message: string;
};

type ContactErrors = Partial<Record<keyof ContactFormData, string>>;

async function submitContactForm(data: ContactFormData): Promise<void> {
    const serviceId = import.meta.env["VITE_EMAILJS_SERVICE_ID"];
    const templateId = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"];
    const publicKey = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"];

    if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS configuration is missing.");
    }

    await emailjs.send(serviceId, templateId, {
        name: data.name,
        email: data.email,
        message: data.message,
    }, publicKey);
}

export function Contact() {
    const reducedMotion = useReducedMotion();
    const [values, setValues] = useState<ContactFormData>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<ContactErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState(false);
    const updateField = (field: keyof ContactFormData, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
        setIsSubmitted(false);
        setSubmitError(false);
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
            setSubmitError(false);
            setValues({ name: "", email: "", message: "" });
        } catch {
            setIsSubmitted(false);
            setSubmitError(true);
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
                <h2 id="contact-title" className="text-silver text-4xl font-semibold tracking-tight sm:text-5xl">
                    Get In Touch
                </h2>
                <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(16rem,0.8fr)]">
                    <div className="border-gradient relative rounded-2xl bg-background/80 p-5 sm:p-7">
                        <form noValidate onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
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
                            <div className="md:col-span-2">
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
                            <div className="flex flex-wrap items-center gap-4 pt-1 md:col-span-2">
                                <button type="submit" disabled={isSubmitting} className="inline-flex min-h-11 items-center justify-center rounded-full border border-silver-300/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                                    {isSubmitting ? "Sending..." : "Send message"}
                                </button>
                                {isSubmitted && <p role="status" className="text-sm text-silver-300">Thanks for reaching out. Your message has been sent.</p>}
                                {submitError && <p role="alert" className="text-sm text-red-300">Could not send your message. Please try again or email me directly.</p>}
                            </div>
                        </form>
                    </div>
                    <aside aria-label="Contact information" className="border-gradient rounded-2xl bg-background/80 p-5 sm:p-7">
                        <h3 className="text-lg font-semibold text-foreground">Contact information</h3>
                        <div className="mt-6 space-y-5">
                            <a href={`mailto:${emailAddress}`} className="flex min-w-0 items-start gap-3 text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                                <Mail size={18} className="mt-0.5 shrink-0 text-silver-300" aria-hidden />
                                <span className="break-all text-sm leading-6">{emailAddress}</span>
                            </a>
                            <div className="flex items-start gap-3 text-muted-foreground">
                                <MapPin size={18} className="mt-0.5 shrink-0 text-silver-300" aria-hidden />
                                <span className="text-sm leading-6">Toronto, Ontario</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </motion.div>
        </section>
    );
}