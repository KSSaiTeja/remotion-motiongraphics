import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { drawDashOffset } from "./motion-engine";
import { SPRING_PREMIUM } from "./motion-presets";

type MotionPathConnectorsProps = {
  color?: string;
};

export const MotionPathConnectors: React.FC<MotionPathConnectorsProps> = ({
  color = "#93C5FD",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_PREMIUM });
  const path1 = drawDashOffset(frame, 280, 3.2);
  const path2 = drawDashOffset(frame - 8, 240, 3);
  const ring = drawDashOffset(frame - 4, 1600, 1.8);

  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 2,
        opacity: interpolate(enter, [0, 1], [0, 0.75]),
      }}
    >
      <circle
        cx="540"
        cy="860"
        r="360"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="8 14"
        strokeDashoffset={ring.strokeDashoffset}
        opacity="0.45"
      />

      <path
        d="M 180 420 Q 320 620 420 980"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="7 10"
        strokeDashoffset={path1.strokeDashoffset}
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M 900 400 Q 760 640 660 960"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="7 10"
        strokeDashoffset={path2.strokeDashoffset}
        strokeLinecap="round"
        opacity="0.7"
      />

      <path
        d="M 120 760 Q 540 680 960 820"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="5 8"
        strokeDashoffset={path1.strokeDashoffset * 0.8}
        opacity="0.35"
      />
    </svg>
  );
};

export const CardInnerGrid: React.FC<{ color?: string }> = ({
  color = "rgba(15,23,42,0.05)",
}) => (
  <div
    style={{
      position: "absolute",
      inset: 12,
      borderRadius: 16,
      backgroundImage: `
        linear-gradient(to right, ${color} 1px, transparent 1px),
        linear-gradient(to bottom, ${color} 1px, transparent 1px)
      `,
      backgroundSize: "22px 22px",
      pointerEvents: "none",
      opacity: 0.55,
    }}
  />
);
