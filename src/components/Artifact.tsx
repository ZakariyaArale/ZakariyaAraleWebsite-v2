import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FileVideo, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { artifactPlaybackPolicy } from "@/lib/artifact-playback";
import { PhoneMockup } from "./PhoneMockup";

type Comparison = "before" | "after";
type ArtifactMedia = { src: string; poster: string };
const skills = ["Kotlin", "Android SDK", "Jetpack Compose", "TalkBack", "Accessibility", "Git"];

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
    <div className="relative h-full overflow-hidden rounded-[2.3rem] bg-background">
      {media ? (
        <>
          <video
            ref={videoRef}
            src={media.src}
            poster={media.poster}
            aria-label={`${label}: Wattpad with TalkBack`}
            autoPlay={policy.autoPlay}
            muted loop playsInline preload="metadata"
            className="h-full w-full rounded-[2.3rem] object-contain"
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
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-7 text-center" role="status">
          <FileVideo aria-hidden className="size-9 text-silver-300" strokeWidth={1} />
          <span className="font-display text-xl text-foreground">{label}</span>
          <span className="font-mono text-xs leading-6 text-muted-foreground">Video awaiting upload</span>
        </div>
      )}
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
        <h2 id="artifact-title" className="text-silver mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Making Wattpad work with TalkBack</h2>
        <Tabs value={active} onValueChange={(value) => { if (value === "before" || value === "after") setActive(value); }} className="mt-8">
          <TabsList aria-label="Wattpad accessibility comparison" className="h-11 rounded-full border border-border bg-surface-2 p-1">
            {(["before", "after"] as const).map((value) => (
              <TabsTrigger key={value} value={value} className="h-9 w-28 rounded-full font-mono text-xs data-[state=active]:bg-silver data-[state=active]:text-primary-foreground data-[state=active]:shadow-none">
                {value === "before" ? "Before" : "After"}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <PhoneMockup>
              {(["before", "after"] as const).map((value) => {
                const media = value === "before" ? before : after;
                return (
                  <TabsContent key={value} value={value} forceMount hidden={active !== value} className="m-0 h-full data-[state=inactive]:hidden">
                    <VideoPreview {...(media ? { media } : {})} label={value === "before" ? "Before" : "After"} active={active === value} inView={inView} reducedMotion={reducedMotion} />
                  </TabsContent>
                );
              })}
            </PhoneMockup>
            <div>
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">[Placeholder: what was wrong, what I changed, and why it matters for users who rely on screen readers.]</p>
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