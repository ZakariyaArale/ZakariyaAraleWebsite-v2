import { describe, expect, it } from "vitest";
import { artifactPlaybackPolicy } from "@/lib/artifact-playback";

describe("Artifact video playback", () => {
  it("does not autoplay when reduced motion is enabled", () => {
    expect(artifactPlaybackPolicy({ active: true, inView: true, reducedMotion: true, manuallyPlaying: false })).toEqual({ autoPlay: false, shouldPlay: false });
  });
  it("allows explicit playback when reduced motion is enabled", () => {
    expect(artifactPlaybackPolicy({ active: true, inView: true, reducedMotion: true, manuallyPlaying: true })).toEqual({ autoPlay: false, shouldPlay: true });
  });
  it("pauses the inactive video even after manual playback", () => {
    expect(artifactPlaybackPolicy({ active: false, inView: true, reducedMotion: false, manuallyPlaying: true }).shouldPlay).toBe(false);
  });
  it("autoplays the visible active video without reduced motion", () => {
    expect(artifactPlaybackPolicy({ active: true, inView: true, reducedMotion: false, manuallyPlaying: false })).toEqual({ autoPlay: true, shouldPlay: true });
  });
  it("pauses when the card leaves the viewport", () => {
    expect(artifactPlaybackPolicy({ active: true, inView: false, reducedMotion: false, manuallyPlaying: true }).shouldPlay).toBe(false);
  });
});