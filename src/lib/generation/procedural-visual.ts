import { createHash } from "crypto";
import { saveGeneratedAsset } from "./asset-store";

/** Unique procedural PNG-like SVG hero when no image API key is configured. */
export const generateProceduralHero = async (
  jobId: string,
  sceneId: number,
  prompt: string,
): Promise<string> => {
  const hash = createHash("md5").update(prompt).digest("hex");
  const hue = parseInt(hash.slice(0, 2), 16) * 1.4;
  const hue2 = (hue + 40) % 360;
  const shape = parseInt(hash.slice(2, 4), 16) % 4;

  const shapes = [
    `<ellipse cx="540" cy="520" rx="220" ry="260" fill="url(#g)" />`,
    `<polygon points="540,220 760,420 540,780 320,420" fill="url(#g)" />`,
    `<rect x="320" y="320" width="440" height="440" rx="80" fill="url(#g)" />`,
    `<path d="M540 240 C720 360 720 680 540 780 C360 680 360 360 540 240 Z" fill="url(#g)" />`,
  ];

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="hsl(${hue}, 55%, 72%)"/>
      <stop offset="55%" stop-color="hsl(${hue}, 65%, 48%)"/>
      <stop offset="100%" stop-color="hsl(${hue2}, 70%, 32%)"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="28" stdDeviation="24" flood-opacity="0.25"/>
    </filter>
  </defs>
  <rect width="1080" height="1080" fill="#FFFFFF"/>
  <g filter="url(#shadow)">${shapes[shape]}</g>
  <ellipse cx="540" cy="860" rx="180" ry="24" fill="#000" opacity="0.08"/>
</svg>`;

  return saveGeneratedAsset(jobId, `scene-${sceneId}-hero.svg`, svg);
};

export const generateProceduralSecondary = async (
  jobId: string,
  sceneId: number,
  prompt: string,
): Promise<string> => {
  const hash = createHash("md5").update(`${prompt}-secondary`).digest("hex");
  const hue = parseInt(hash.slice(4, 6), 16) * 1.4;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
  <rect width="600" height="400" fill="none"/>
  <rect x="40" y="80" width="200" height="120" rx="8" fill="hsl(${hue},45%,42%)" opacity="0.9" transform="rotate(-12 140 140)"/>
  <rect x="220" y="120" width="220" height="130" rx="8" fill="hsl(${(hue + 30) % 360},50%,38%)" opacity="0.85" transform="rotate(8 330 185)"/>
  <rect x="120" y="200" width="180" height="110" rx="8" fill="hsl(${(hue + 60) % 360},40%,35%)" opacity="0.8" transform="rotate(-5 210 255)"/>
</svg>`;

  return saveGeneratedAsset(jobId, `scene-${sceneId}-secondary.svg`, svg);
};
