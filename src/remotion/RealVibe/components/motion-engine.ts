import { interpolate, spring } from "remotion";
import { SPRING_PREMIUM, SPRING_PUNCH, SPRING_SOFT } from "./motion-presets";

export const staggerSpring = (
  frame: number,
  fps: number,
  index: number,
  delayPerItem = 8,
  config = SPRING_PREMIUM,
) =>
  spring({
    frame: frame - index * delayPerItem,
    fps,
    config,
  });

export const staggerFadeUp = (
  progress: number,
  distance = 48,
): { opacity: number; translateY: number; scale: number } => ({
  opacity: progress,
  translateY: interpolate(progress, [0, 1], [distance, 0]),
  scale: interpolate(progress, [0, 1], [0.92, 1]),
});

export const parallaxDrift = (
  frame: number,
  depth = 1,
  amplitude = 12,
  speed = 90,
) => ({
  x: Math.sin((frame + depth * 20) / speed) * amplitude * depth,
  y: Math.cos((frame + depth * 14) / (speed * 1.2)) * amplitude * 0.35 * depth,
});

export const cameraPush = (frame: number, fps: number, amount = 0.08) => {
  const progress = spring({ frame, fps, config: SPRING_SOFT });
  return interpolate(progress, [0, 1], [1, 1 + amount]);
};

export const drawDashOffset = (frame: number, length = 420, speed = 2.4) => {
  const drawn = Math.min(length, frame * speed);
  return { strokeDashoffset: length - drawn, drawnProgress: drawn / length };
};

export const cardTilt = (frame: number, index: number) => ({
  rotateX: 10 + Math.sin((frame + index * 18) / 34) * 2.5,
  rotateY: -8 + index * 4 + Math.sin((frame + index * 12) / 28) * 3,
  rotateZ: -1.5 + index * 0.5,
});

export { SPRING_PREMIUM, SPRING_PUNCH, SPRING_SOFT };
