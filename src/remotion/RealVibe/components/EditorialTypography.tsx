import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cormorantFont, interFont, playfairFont, scriptFont } from "../fonts";

type EditorialTypographyProps = {
  text: string;
  highlights: string[];
  textColor?: string;
  highlightColor?: string;
  watermark?: string;
};

const splitEditorial = (text: string, highlights: string[]) => {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 3) {
    return {
      lead: words[0] ?? "",
      main: words.slice(1).join(" "),
      script: highlights[0] ?? "",
    };
  }

  const lead = words.slice(0, 2).join(" ");
  const main = words.slice(2, Math.max(3, Math.ceil(words.length * 0.7))).join(" ");
  const script = highlights[0] ?? words[words.length - 1] ?? "";

  return { lead, main, script };
};

export const EditorialTypography: React.FC<EditorialTypographyProps> = ({
  text,
  highlights,
  textColor = "#111",
  highlightColor = "#9333EA",
  watermark = "Create",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { lead, main, script } = splitEditorial(text, highlights);

  const leadP = spring({ frame, fps, config: { damping: 18 } });
  const mainP = spring({ frame: frame - 8, fps, config: { damping: 18 } });
  const scriptP = spring({ frame: frame - 14, fps, config: { damping: 20 } });

  return (
    <div style={{ position: "relative", textAlign: "center", padding: "0 40px" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%) rotate(-10deg)",
          fontFamily: playfairFont,
          fontSize: 180,
          color: "rgba(0,0,0,0.035)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {watermark}
      </div>

      {lead ? (
        <div
          style={{
            fontFamily: interFont,
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: "0.04em",
            color: textColor,
            opacity: leadP,
            transform: `translateY(${interpolate(leadP, [0, 1], [28, 0])}px)`,
          }}
        >
          {lead}
        </div>
      ) : null}

      {main ? (
        <div
          style={{
            fontFamily: playfairFont,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.02,
            color: textColor,
            marginTop: 4,
            opacity: mainP,
            transform: `translateY(${interpolate(mainP, [0, 1], [36, 0])}px)`,
            textShadow: "0 18px 36px rgba(0,0,0,0.12), 0 2px 0 rgba(255,255,255,0.35)",
          }}
        >
          {main}
        </div>
      ) : null}

      {script ? (
        <div
          style={{
            fontFamily: scriptFont,
            fontSize: 52,
            color: highlightColor,
            marginTop: -6,
            opacity: scriptP,
            transform: `translateY(${interpolate(scriptP, [0, 1], [20, 0])}px) rotate(-3deg)`,
          }}
        >
          {script}
        </div>
      ) : null}
    </div>
  );
};

export const LayeredHeadline: React.FC<{
  topLine: string;
  mainWord: string;
  mainColor?: string;
  textColor?: string;
}> = ({ topLine, mainWord, mainColor = "#7F1D1D", textColor = "#111" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const topP = spring({ frame, fps, config: { damping: 18 } });
  const mainP = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: textColor,
          opacity: topP,
          transform: `translateY(${interpolate(topP, [0, 1], [20, 0])}px)`,
        }}
      >
        {topLine}
      </div>
      <div
        style={{
          fontFamily: playfairFont,
          fontSize: 92,
          fontWeight: 700,
          color: mainColor,
          lineHeight: 0.95,
          opacity: mainP,
          transform: `translateY(${interpolate(mainP, [0, 1], [40, 0])}px)`,
        }}
      >
        {mainWord}
      </div>
    </div>
  );
};

export const StatHeadline: React.FC<{
  pre: string;
  stat: string;
  post: string;
  textColor?: string;
  statColor?: string;
}> = ({ pre, stat, post, textColor = "#111", statColor = "#111" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame, fps, config: { damping: 18 } });
  const p2 = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const p3 = spring({ frame: frame - 12, fps, config: { damping: 18 } });

  return (
    <div style={{ textAlign: "center", padding: "0 32px" }}>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: textColor,
          opacity: p1,
        }}
      >
        {pre}
      </div>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: statColor,
          lineHeight: 1,
          opacity: p2,
          transform: `scale(${interpolate(p2, [0, 1], [0.82, 1])})`,
          textShadow: "0 24px 48px rgba(0,0,0,0.15)",
        }}
      >
        {stat}
      </div>
      <div
        style={{
          fontFamily: interFont,
          fontSize: 34,
          fontWeight: 700,
          color: textColor,
          marginTop: 8,
          opacity: p3,
        }}
      >
        {post}
      </div>
    </div>
  );
};

export { cormorantFont, interFont, playfairFont, scriptFont };
