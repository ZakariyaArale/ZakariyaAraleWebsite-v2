export function artifactPlaybackPolicy({ active, inView, reducedMotion, manuallyPlaying }: {
  active: boolean;
  inView: boolean;
  reducedMotion: boolean | null;
  manuallyPlaying: boolean;
}) {
  return {
    autoPlay: active && inView && reducedMotion === false,
    shouldPlay: active && inView && (reducedMotion === false || manuallyPlaying),
  };
}