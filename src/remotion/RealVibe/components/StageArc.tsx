import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING_PREMIUM } from "./motion-presets";

type StageArcProps = {
  color?: string;
  width?: number;
};

export const StageArc: React.FC<StageArcProps> = ({
  color = "#BFDBFE",
  width = 460,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_PREMIUM });
  const scale = interpolate(enter, [0, 1], [0.7, 1]);
  const glow = 0.35 + Math.sin(frame / 20) * 0.08;
  const dashDraw = interpolate(frame, [0, 28], [120, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        filter: `drop-shadow(0 20px 30px ${color}66)`,
      }}
    >
      <svg width={width} height={width * 0.42} viewBox="0 0 460 193">
        <defs>
          <linearGradient id="stageFill" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="50%" stopColor={color} stopOpacity="0.45" />
            <stop offset="100%" stopColor={color} stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <ellipse
          cx="230"
          cy="150"
          rx="195"
          ry="34"
          fill="url(#stageFill)"
          opacity={glow}
        />
        <path
          d="M 24 132 Q 230 28 436 132"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeDasharray="5 9"
          strokeDashoffset={dashDraw}
          opacity="0.85"
        />
        <ellipse
          cx="230"
          cy="132"
          rx="170"
          ry="22"
          fill={color}
          opacity="0.22"
        />
      </svg>
    </div>
  );
};
