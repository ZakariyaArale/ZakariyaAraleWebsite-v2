export function artifactPlaybackPolicy({ active, inView, reducedMotion, manuallyPlaying }: {
  active: boolean;
  inView: boolean;
  reducedMotion: boolean | null;
  manuallyPlaying: boolean;
}) {
  return {
    autoPlay: false,
    shouldPlay: active && inView && manuallyPlaying,
  };
}