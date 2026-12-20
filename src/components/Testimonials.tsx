import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Testimonials from former collaborators and classmates.
const testimonials = [
  {
    quote: "Zak is probably the smartest and most hardworking person I know. Super passionate and knowledgeable about anything CS. It was an honour to work with him while taking Theory of Computation.",
    name: "Kevin Yu",
    role: "CS (SWE Co-op) + Math Student @ UTSC",
    avatar: "/avatar/kevinpfp.png",
  },
  {
    quote: "Zak is genuinely one of the most outstanding people I know, possessing exceptional intelligence and a constant willingness to help others. He was incredibly helpful during the CS and math courses we took together, and he would always take the time to help clarify concepts I didn't initially understand. It truly was a privilege to work with him.",
    name: "Michael Lee",
    role: "CS (Entrepreneurship Co-op) + Stats Student @ UTSC",
    avatar: "/avatar/michaelpfp.jpg",
  },
];

export function Testimonials() {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () =>
      setPosition({
        atStart: track.scrollLeft <= 2,
        atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 2,
      });
    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !(firstCard instanceof HTMLElement)) return;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24 sm:px-8 md:scroll-mt-20"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Kind words
            </p>
            <h2
              id="testimonials-title"
              className="text-silver mt-4 text-4xl font-semibold sm:text-5xl"
            >
              Testimonials
            </h2>
          </div>
          <div className="hidden shrink-0 gap-3 md:flex">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-surface focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              onClick={() => move(-1)}
              disabled={position.atStart}
              aria-label="Previous testimonial"
              aria-controls="testimonials-track"
              title="Previous testimonial"
            >
              <ArrowLeft aria-hidden />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-surface focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              onClick={() => move(1)}
              disabled={position.atEnd}
              aria-label="Next testimonial"
              aria-controls="testimonials-track"
              title="Next testimonial"
            >
              <ArrowRight aria-hidden />
            </Button>
          </div>
        </div>
        <div
          id="testimonials-track"
          ref={trackRef}
          role="region"
          aria-label="Testimonials"
          tabIndex={0}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              aria-label={`Testimonial ${index + 1} of ${testimonials.length}`}
              className="border-gradient relative flex min-h-96 w-full shrink-0 snap-start flex-col justify-between rounded-3xl bg-surface p-6 transition-transform duration-300 motion-safe:hover:-translate-y-1 sm:p-10 md:w-[78%] lg:w-[72%]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute right-6 top-1 select-none font-serif text-[160px] leading-none text-silver-300 opacity-10 sm:right-10"
              >
                “
              </span>
              <blockquote className="relative z-10">
                <p className="font-display text-2xl font-medium leading-relaxed sm:text-3xl">
                  “{testimonial.quote}”
                </p>
              </blockquote>
              <footer className="relative z-10 mt-10 border-t border-border pt-5">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt=""
                    className="size-14 rounded-full object-cover ring-2 ring-silver-300/20"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 font-mono text-xs leading-5 text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}