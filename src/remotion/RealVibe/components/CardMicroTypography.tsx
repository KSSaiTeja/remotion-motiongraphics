import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { cormorantItalicFont, interFont, playfairItalicFont } from "../fonts";
import { staggerSpring } from "./motion-engine";

type CardMicroTypographyProps = {
  label: string;
  highlightWord?: string;
  textColor?: string;
  highlightColor?: string;
  variant?: "sans" | "split" | "stat";
  delay?: number;
  align?: "left" | "center";
};

export const CardMicroTypography: React.FC<CardMicroTypographyProps> = ({
  label,
  highlightWord,
  textColor = "#111827",
  highlightColor = "#2563EB",
  variant = "split",
  delay = 0,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = staggerSpring(frame, fps, 0, 0);
  const delayed = interpolate(frame - delay, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = label.split(/\s+/).filter(Boolean);
  const accent = highlightWord ?? words.find((w) => /\d/.test(w)) ?? words[words.length - 1] ?? "";
  const lead = words.filter((w) => w !== accent).join(" ");

  if (variant === "sans") {
    return (
      <div
        style={{
          fontFamily: interFont,
          fontSize: 22,
          fontWeight: 600,
          color: textColor,
          textAlign: align,
          opacity: progress * delayed,
          transform: `translateY(${interpolate(progress, [0, 1], [10, 0])}px)`,
          lineHeight: 1.15,
        }}
      >
        {label}
      </div>
    );
  }

  if (variant === "stat") {
    const stat = label.match(/[\d,.]+(?:\s*(?:bhk|acres?|towers?|floors?|cr|crore|million|billion))?/i)?.[0] ?? label;
    return (
      <div style={{ textAlign: align, opacity: progress * delayed }}>
        <div
          style={{
            fontFamily: interFont,
            fontSize: 18,
            fontWeight: 500,
            color: textColor,
            opacity: 0.72,
          }}
        >
          {lead || "at"}
        </div>
        <div
          style={{
            fontFamily: interFont,
            fontSize: 34,
            fontWeight: 700,
            color: highlightColor,
            letterSpacing: "-0.02em",
          }}
        >
          {stat}
        </div>
      </div>
    );
  }

  return (
    <div style={{ textAlign: align, opacity: progress * delayed }}>
      {lead ? (
        <div
          style={{
            fontFamily: interFont,
            fontSize: 16,
            fontWeight: 500,
            color: textColor,
            opacity: 0.82,
            marginBottom: 2,
          }}
        >
          {lead}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: playfairItalicFont,
          fontSize: 28,
          fontStyle: "italic",
          fontWeight: 700,
          color: highlightColor,
          lineHeight: 1,
        }}
      >
        {accent}
      </div>
    </div>
  );
};

export const AccentCornerText: React.FC<{
  text: string;
  highlight?: string;
  textColor?: string;
  highlightColor?: string;
}> = ({ text, highlight, textColor = "#111", highlightColor = "#9333EA" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = staggerSpring(frame, fps, 0);

  const words = text.split(/\s+/).filter(Boolean);
  const accent = highlight ?? words[words.length - 1] ?? text;
  const lead = words.slice(0, -1).join(" ");

  return (
    <div
      style={{
        position: "absolute",
        left: 36,
        bottom: 120,
        maxWidth: 280,
        zIndex: 8,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [16, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: interFont,
          fontSize: 18,
          color: textColor,
          opacity: 0.75,
          marginBottom: 4,
        }}
      >
        {lead}
      </div>
      <div
        style={{
          fontFamily: cormorantItalicFont,
          fontSize: 42,
          fontStyle: "italic",
          color: highlightColor,
          lineHeight: 0.95,
        }}
      >
        {accent}
      </div>
    </div>
  );
};
