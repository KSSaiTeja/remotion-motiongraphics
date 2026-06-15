import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type AmbientBackgroundProps = {
  accentColor?: string;
  highlightColor?: string;
  dark?: boolean;
};

export const AmbientBackground: React.FC<AmbientBackgroundProps> = ({
  accentColor = "#BFDBFE",
  highlightColor = "#9333EA",
  dark = false,
}) => {
  const frame = useCurrentFrame();
  const drift1 = interpolate(frame, [0, 120], [0, 1], {
    extrapolateRight: "extend",
  });
  const drift2 = interpolate(frame, [0, 90], [0, 1], {
    extrapolateRight: "extend",
  });

  const orb1X = 20 + Math.sin(drift1 * Math.PI * 2) * 8;
  const orb1Y = 18 + Math.cos(drift1 * Math.PI * 2) * 6;
  const orb2X = 72 + Math.cos(drift2 * Math.PI * 2) * 10;
  const orb2Y = 62 + Math.sin(drift2 * Math.PI * 2) * 8;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: 520,
          height: 520,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${accentColor}${dark ? "33" : "55"} 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 440,
          height: 440,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${highlightColor}${dark ? "28" : "40"} 0%, transparent 72%)`,
          filter: "blur(48px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 35%, transparent 65%, rgba(0,0,0,0.04) 100%)",
          mixBlendMode: dark ? "screen" : "multiply",
          opacity: 0.8,
        }}
      />
    </AbsoluteFill>
  );
};
