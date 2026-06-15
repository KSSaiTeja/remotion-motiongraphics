import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type KineticTypographyProps = {
  text: string;
  highlights: string[];
  textColor?: string;
  highlightColor?: string;
  fontSize?: number;
  align?: "center" | "left";
};

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const KineticTypography: React.FC<KineticTypographyProps> = ({
  text,
  highlights,
  textColor = "#111",
  highlightColor = "#EF4444",
  fontSize = 52,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const words = text.split(/\s+/).filter(Boolean);
  const highlightSet = new Set(highlights.map((h) => h.toLowerCase()));

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        gap: "0.2em 0.35em",
        maxWidth: 860,
        padding: "0 48px",
        textAlign: align,
      }}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^\w']/g, "");
        const isHighlight = highlightSet.has(cleanWord.toLowerCase());
        const delay = index * 4;
        const progress = interpolate(frame - delay, [0, 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(progress, [0, 1], [24, 0]);

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: "inline-block",
              fontFamily: "Inter, sans-serif",
              fontSize: isHighlight ? fontSize * 1.15 : fontSize * 0.72,
              fontWeight: isHighlight ? 800 : 500,
              color: isHighlight ? highlightColor : textColor,
              opacity: progress,
              transform: `translateY(${translateY}px)`,
              lineHeight: 1.1,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const buildHighlightedParts = (
  text: string,
  highlights: string[],
): { text: string; highlight: boolean }[] => {
  if (highlights.length === 0) {
    return [{ text, highlight: false }];
  }

  const pattern = new RegExp(
    `(${highlights.map(escapeRegExp).join("|")})`,
    "gi",
  );
  const parts = text.split(pattern).filter(Boolean);

  return parts.map((part) => ({
    text: part,
    highlight: highlights.some(
      (h) => h.toLowerCase() === part.toLowerCase(),
    ),
  }));
};
