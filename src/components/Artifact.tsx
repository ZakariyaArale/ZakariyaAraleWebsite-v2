import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { artifactPlaybackPolicy } from "@/lib/artifact-playback";

type Comparison = "before" | "after";
type ArtifactMedia = { src: string; poster: string };
const skills = ["Kotlin", "Jetpack Compose", "Android Accessibility (TalkBack)", "Android Studio", "Jira"];

function VideoPreview({ media, label, active, inView, reducedMotion }: {
  media?: ArtifactMedia;
  label: string;
  active: boolean;
  inView: boolean;
  reducedMotion: boolean | null;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manuallyPlaying, setManuallyPlaying] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const policy = artifactPlaybackPolicy({ active, inView, reducedMotion, manuallyPlaying });

  useEffect(() => {
    if (!active || !inView) setManuallyPlaying(false);
  }, [active, inView]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (policy.shouldPlay) void video.play().catch(() => setPlaying(false));
    else video.pause();
    return () => video.pause();
  }, [policy.shouldPlay, media?.src]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-background">
      {media ? (
        <>
          <video
            ref={videoRef}
            src={media.src}
            poster={media.poster}
            aria-label={`${label}: Wattpad with TalkBack`}
            autoPlay={policy.autoPlay}
            muted loop playsInline preload="metadata"
            className="h-full w-full rounded-2xl object-contain"
            onLoadedData={() => setLoading(false)}
            onPlaying={() => { setPlaying(true); setLoading(false); }}
            onPause={() => setPlaying(false)}
            onError={() => { setFailed(true); setLoading(false); }}
          />
          {loading && <span role="status" className="absolute inset-x-0 bottom-20 text-center font-mono text-xs text-muted-foreground">Loading video…</span>}
          {failed ? (
            <p role="status" className="absolute inset-x-4 bottom-20 text-center text-sm text-muted-foreground">Video unavailable</p>
          ) : (
            <Button
              variant="secondary" size="icon"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-border"
              aria-label={`${playing ? "Pause" : "Play"} ${label.toLowerCase()} video`}
              title={`${playing ? "Pause" : "Play"} video`}
              onClick={() => {
                const video = videoRef.current;
                if (!video) return;
                if (playing) { setManuallyPlaying(false); video.pause(); }
                else { setManuallyPlaying(true); void video.play().catch(() => setPlaying(false)); }
              }}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
          )}
        </>
      ) : null}
    </div>
  );
}

export function Artifact({ before, after }: { before?: ArtifactMedia; after?: ArtifactMedia }) {
  const [active, setActive] = useState<Comparison>("before");
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.15 });

  return (
    <section id="artifact" aria-labelledby="artifact-title" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24 sm:px-8 md:scroll-mt-20">
      <motion.div
        ref={cardRef}
        initial={reducedMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="border-gradient shadow-artifact rounded-3xl bg-surface p-6 sm:p-10 lg:p-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Artifact</p>
        <h2 id="artifact-title" className="text-silver mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Making Wattpad's Android App Work with TalkBack</h2>
        <p className="mt-3 font-mono text-xs text-muted-foreground sm:text-sm">Android Engineering Intern · Wattpad · Sep 2026 – Aug 2027 · Last updated Nov 2026</p>
        <Tabs value={active} onValueChange={(value) => { if (value === "before" || value === "after") setActive(value); }} className="mt-8">
          <TabsList aria-label="Wattpad accessibility comparison" className="h-11 rounded-full border border-border bg-surface-2 p-1">
            {(["before", "after"] as const).map((value) => (
              <TabsTrigger key={value} value={value} className="h-9 w-28 rounded-full font-mono text-xs data-[state=active]:bg-silver data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">
                {value === "before" ? "Before" : "After"}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className={`mt-10 grid items-start gap-10 ${before || after ? "lg:grid-cols-[1.25fr_0.75fr] lg:gap-12" : ""}`}>
            {before || after ? (
              <div>
                {(["before", "after"] as const).map((value) => {
                  const media = value === "before" ? before : after;
                  return (
                    <TabsContent key={value} value={value} forceMount hidden={active !== value} className="m-0 data-[state=inactive]:hidden">
                      <VideoPreview {...(media ? { media } : {})} label={value === "before" ? "Before" : "After"} active={active === value} inView={inView} reducedMotion={reducedMotion} />
                    </TabsContent>
                  );
                })}
              </div>
            ) : null}
            <div className="space-y-5">
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                As an Android engineering intern at Wattpad, I helped make the app work better with assistive technology. My manager audited the app and logged accessibility issues as Jira tickets, and I volunteered to take on about 10 of them, finishing in roughly two weeks alongside other priority projects. Across four screens (login, home, filter stories list, report user/story forms), some UI elements lacked content descriptions, so assistive technologies like TalkBack announced nothing useful. In the video, the create password screen's show/hide password button is read as “unlabeled” before my fix and “show/hide button” after. The fix was one line, pulling a string resource into the button's content description.
              </p>
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                The hard part of completing those tickets was the codebase. I had learned Jetpack Compose/Kotlin only three weeks earlier, and Wattpad's codebase was far larger than my previous Android project, SmartAir. To locate UI elements quickly, I traced each user path to its screen (starting from the login screen's buttons instead of blindly searching file names), used an AI tool to find the element in that screen's file, and verified every fix on a physical tablet with TalkBack. A senior engineer approved the changes and they shipped in version 11.42.
              </p>
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                This work showed me that a one-line change can decide whether someone can use an app at all. I learned to use AI to navigate large codebases and grew more confident with Jetpack Compose. I also learned to reproduce each bug with TalkBack before fixing it, since a few issues were already resolved and searching first cost me time. I want to carry these habits forward as an Android engineer, maintaining apps that are accessible for everyone.
              </p>
              <ul aria-label="Artifact skills" className="mt-7 flex flex-wrap gap-2">
                {skills.map((skill) => <li key={skill} className="skill-shine rounded-full border border-border bg-surface-2 px-3 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground">{skill}</li>)}
              </ul>
            </div>
          </div>
        </Tabs>
      </motion.div>
    </section>
  );
}