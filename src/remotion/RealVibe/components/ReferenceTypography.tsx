import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { resolveAssetSrc } from "../assets";
import {
  cormorantItalicFont,
  interFont,
  playfairFont,
  playfairItalicFont,
  scriptFont,
} from "../fonts";
import { SPRING_PUNCH, SPRING_SOFT } from "./motion-presets";
import {
  parseLuxurySplit,
  parseSplitSerif,
  parseStatStack,
} from "./typography-parser";

export const SplitSerifScript: React.FC<{
  text: string;
  highlights: string[];
  textColor?: string;
  highlightColor?: string;
}> = ({ text, highlights, textColor = "#111", highlightColor = "#9333EA" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { lead, serif, script } = parseSplitSerif(text, highlights);
  const p1 = spring({ frame, fps, config: SPRING_SOFT });
  const p2 = spring({ frame: frame - 8, fps, config: SPRING_PUNCH });
  const p3 = spring({ frame: frame - 16, fps, config: SPRING_SOFT });

  return (
    <div style={{ textAlign: "center", padding: "0 36px", position: "relative", zIndex: 6 }}>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 42,
          fontWeight: 500,
          letterSpacing: "0.02em",
          color: textColor,
          opacity: p1,
          transform: `translateY(${interpolate(p1, [0, 1], [22, 0])}px)`,
        }}
      >
        {lead}
      </div>
      <div
        style={{
          fontFamily: playfairFont,
          fontSize: 86,
          fontWeight: 700,
          lineHeight: 0.98,
          color: textColor,
          marginTop: 2,
          opacity: p2,
          transform: `translateY(${interpolate(p2, [0, 1], [30, 0])}px)`,
          textShadow: "0 16px 32px rgba(0,0,0,0.08)",
        }}
      >
        {serif}
      </div>
      <div
        style={{
          fontFamily: scriptFont,
          fontSize: 58,
          color: highlightColor,
          marginTop: -4,
          opacity: p3,
          transform: `translateY(${interpolate(p3, [0, 1], [16, 0])}px) rotate(-4deg)`,
        }}
      >
        {script}
      </div>
    </div>
  );
};

export const LuxurySplitTitle: React.FC<{
  text: string;
  textColor?: string;
  highlightColor?: string;
}> = ({ text, textColor = "#111", highlightColor = "#9333EA" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { lead, accent } = parseLuxurySplit(text);
  const p1 = spring({ frame, fps, config: SPRING_SOFT });
  const p2 = spring({ frame: frame - 10, fps, config: SPRING_PUNCH });

  return (
    <div style={{ textAlign: "center", padding: "0 40px", zIndex: 6 }}>
      <div
        style={{
          fontFamily: playfairItalicFont,
          fontSize: 38,
          fontStyle: "italic",
          color: textColor,
          opacity: 0.88 * p1,
          transform: `translateY(${interpolate(p1, [0, 1], [18, 0])}px)`,
        }}
      >
        {lead}
      </div>
      <div
        style={{
          fontFamily: playfairItalicFont,
          fontSize: 92,
          fontWeight: 700,
          fontStyle: "italic",
          lineHeight: 0.95,
          color: highlightColor,
          opacity: p2,
          transform: `scale(${interpolate(p2, [0, 1], [0.9, 1])})`,
          textShadow: `0 24px 48px ${highlightColor}33`,
        }}
      >
        {accent}
      </div>
    </div>
  );
};

export const StatStackTitle: React.FC<{
  text: string;
  textColor?: string;
}> = ({ text, textColor = "#111" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parts = parseStatStack(text);
  const p1 = spring({ frame, fps, config: SPRING_SOFT });
  const p2 = spring({ frame: frame - 8, fps, config: SPRING_PUNCH });

  return (
    <div style={{ textAlign: "center", padding: "0 32px", zIndex: 6 }}>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: textColor,
          opacity: p1,
        }}
      >
        {parts.pre}
      </div>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 108,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          textTransform: "lowercase",
          lineHeight: 0.92,
          color: textColor,
          opacity: p2,
          transform: `scale(${interpolate(p2, [0, 1], [0.84, 1])})`,
          textShadow: "0 20px 40px rgba(0,0,0,0.12)",
        }}
      >
        {parts.heroWord}
      </div>
    </div>
  );
};

export const StatSubline: React.FC<{
  text: string;
  textColor?: string;
}> = ({ text, textColor = "#111" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const parts = parseStatStack(text);
  const p = spring({ frame: frame - 18, fps, config: SPRING_SOFT });

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: interFont,
        fontSize: 34,
        fontWeight: 700,
        fontStyle: "italic",
        color: textColor,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
        zIndex: 6,
      }}
    >
      {parts.subline}
    </div>
  );
};

export const LayeredItalicHeadline: React.FC<{
  text: string;
  highlights: string[];
  textColor?: string;
}> = ({ text, highlights, textColor = "#111" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(/\s+/);
  const lead = words.slice(0, 2).join(" ");
  const main = highlights[0] ?? words[2] ?? words[words.length - 1] ?? "";
  const tail = words.slice(3).join(" ") || "read visual";
  const p1 = spring({ frame, fps, config: SPRING_SOFT });
  const p2 = spring({ frame: frame - 8, fps, config: SPRING_PUNCH });
  const p3 = spring({ frame: frame - 16, fps, config: SPRING_SOFT });

  return (
    <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
      <div
        style={{
          fontFamily: cormorantItalicFont,
          fontSize: 34,
          fontStyle: "italic",
          color: textColor,
          opacity: p1,
        }}
      >
        {lead}
      </div>
      <div
        style={{
          fontFamily: playfairItalicFont,
          fontSize: 88,
          fontWeight: 700,
          fontStyle: "italic",
          color: textColor,
          marginTop: -8,
          opacity: p2 * 0.92,
          transform: `translateY(${interpolate(p2, [0, 1], [24, 0])}px)`,
        }}
      >
        {main}
      </div>
      <div
        style={{
          fontFamily: cormorantItalicFont,
          fontSize: 42,
          fontStyle: "italic",
          color: textColor,
          opacity: 0.42 * p3,
          marginTop: 8,
        }}
      >
        {tail}
      </div>
    </div>
  );
};

export const HighlightKineticLine: React.FC<{
  text: string;
  highlights: string[];
  textColor?: string;
  highlightColor?: string;
}> = ({ text, highlights, textColor = "#111", highlightColor = "#DC2626" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(/\s+/).filter(Boolean);
  const highlightSet = new Set(highlights.map((h) => h.toLowerCase()));

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.15em 0.32em",
        maxWidth: 820,
        padding: "0 40px",
        textAlign: "center",
        zIndex: 6,
      }}
    >
      {words.map((word, index) => {
        const clean = word.replace(/[^\w']/g, "").toLowerCase();
        const isHi = highlightSet.has(clean);
        const delay = index * 5;
        const p = spring({ frame: frame - delay, fps, config: SPRING_PUNCH });

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: "inline-block",
              fontFamily: interFont,
              fontSize: isHi ? 58 : 38,
              fontWeight: isHi ? 800 : 500,
              color: isHi ? highlightColor : textColor,
              opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
              lineHeight: 1.05,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const FooterMicroCopy: React.FC<{
  text?: string;
  color?: string;
}> = ({
  text = "Premium motion design built for narrative clarity and conversion.",
  color = "#71717A",
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 132,
      textAlign: "center",
      padding: "0 64px",
      fontFamily: interFont,
      fontSize: 12,
      lineHeight: 1.5,
      color,
      opacity: 0.55,
      zIndex: 5,
    }}
  >
    {text}
  </div>
);

export const FallingMotionLayer: React.FC<{
  src?: string;
  count?: number;
  tint?: string;
}> = ({ src, count = 5, tint = "#111" }) => {
  const frame = useCurrentFrame();

  if (!src) {
    return (
      <>
        {Array.from({ length: count }).map((_, i) => {
          const y = interpolate((frame + i * 14) % 70, [0, 70], [-80, 520]);
          const x = 8 + i * 18 + Math.sin((frame + i * 20) / 18) * 6;
          const blur = 2 + (i % 3) * 3;
          const rotate = -25 + i * 18;
          const opacity = interpolate((frame + i * 8) % 70, [0, 12, 60, 70], [0, 0.55, 0.55, 0]);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: y,
                width: 72 + i * 8,
                height: 34,
                background: tint,
                opacity: opacity * 0.12,
                transform: `rotate(${rotate}deg)`,
                filter: `blur(${blur}px)`,
                borderRadius: 4,
                zIndex: i % 2 === 0 ? 7 : 1,
              }}
            />
          );
        })}
      </>
    );
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const y = interpolate((frame + i * 12) % 65, [0, 65], [-60, 500]);
        const x = 10 + i * 17;
        const blur = 1 + (i % 4) * 2.5;
        const rotate = -20 + i * 15;
        const scale = 0.45 + (i % 3) * 0.15;
        const opacity = interpolate((frame + i * 6) % 65, [0, 10, 55, 65], [0, 0.75, 0.75, 0]);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: y,
              transform: `rotate(${rotate}deg) scale(${scale})`,
              filter: `blur(${blur}px)`,
              opacity,
              zIndex: i % 2 === 0 ? 8 : 2,
            }}
          >
            <Img
              src={resolveAssetSrc(src)}
              style={{ width: 120, height: 72, objectFit: "cover" }}
            />
          </div>
        );
      })}
    </>
  );
};
