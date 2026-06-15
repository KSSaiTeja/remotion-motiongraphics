export const SPRING_PREMIUM = { damping: 14, stiffness: 95, mass: 0.9 };
export const SPRING_PUNCH = { damping: 12, stiffness: 140, mass: 0.75 };
export const SPRING_SOFT = { damping: 20, stiffness: 80, mass: 1.1 };

export const floatY = (frame: number, speed = 18, amplitude = 16) =>
  Math.sin(frame / speed) * amplitude;

export const floatRotate = (frame: number, speed = 32, amplitude = 2.5) =>
  Math.cos(frame / speed) * amplitude;

export const breatheScale = (frame: number, speed = 45, amount = 0.018) =>
  1 + Math.sin(frame / speed) * amount;
