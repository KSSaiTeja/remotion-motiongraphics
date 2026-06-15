import { z } from "zod";
import { TimelineSchema } from "./timeline";

export const COMP_NAME = "RealVibeVideo";

export const CompositionProps = z.object({
  timeline: TimelineSchema,
});

export const defaultTimeline = {
  voiceoverScript:
    "True luxury isn't decoration. It is built from precision structural engineering. 1.4 billion dollar brand in under 6 years. Introducing the sprawling Gachibowli triplex.",
  scenes: [],
};

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  timeline: defaultTimeline,
};

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

export const getTimelineDurationInFrames = (
  timeline: z.infer<typeof TimelineSchema>,
): number => {
  const totalSeconds = timeline.scenes.reduce(
    (acc, scene) => acc + scene.durationSeconds,
    0,
  );
  return Math.max(Math.ceil(totalSeconds * VIDEO_FPS), VIDEO_FPS);
};

export const DURATION_IN_FRAMES = VIDEO_FPS * 10;
