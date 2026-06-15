import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

export const SideRailLabels: React.FC<{ color?: string }> = ({
  color = "#A1A1AA",
}) => {
  const label = "Now + Stop + Now + Stop";
  const railStyle: React.CSSProperties = {
    position: "absolute",
    top: 52,
    fontSize: 10,
    letterSpacing: 4,
    color,
    fontFamily: "ui-monospace, monospace",
    opacity: 0.72,
    writingMode: "vertical-rl",
    textTransform: "uppercase",
    zIndex: 3,
  };

  return (
    <>
      <div style={{ ...railStyle, left: 28 }}>{label}</div>
      <div style={{ ...railStyle, right: 28 }}>{label}</div>
    </>
  );
};

export const WatermarkWord: React.FC<{
  word: string;
  color?: string;
}> = ({ word, color = "rgba(0,0,0,0.035)" }) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top: "46%",
      transform: "translate(-50%, -50%) rotate(-12deg)",
      fontFamily: "Georgia, serif",
      fontSize: 190,
      fontWeight: 700,
      color,
      whiteSpace: "nowrap",
      pointerEvents: "none",
      userSelect: "none",
      zIndex: 1,
    }}
  >
    {word}
  </div>
);

export const BarcodeAccent: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 28,
      right: 44,
      width: 58,
      height: 28,
      backgroundImage:
        "repeating-linear-gradient(90deg, #111 0, #111 2px, transparent 2px, transparent 4px)",
      opacity: 0.16,
      zIndex: 3,
    }}
  />
);

export const BottomAccentBar: React.FC<{ color?: string; height?: number }> = ({
  color = "#9333EA",
  height = 96,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height,
      background: color,
      zIndex: 2,
    }}
  />
);

export const QuoteLine: React.FC<{
  text: string;
  position: "top" | "bottom";
  color?: string;
}> = ({ text, position, color = "#52525B" }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      [position]: position === "top" ? 118 : 118,
      textAlign: "center",
      padding: "0 56px",
      fontFamily: "Inter, sans-serif",
      fontSize: 13,
      lineHeight: 1.45,
      color,
      opacity: 0.72,
      zIndex: 5,
    }}
  >
    {text}
  </div>
);

export const PremiumChrome: React.FC<{
  watermark?: string;
  quoteTop?: string;
  quoteBottom?: string;
  showSideRails?: boolean;
  showBarcode?: boolean;
  showAccentBar?: boolean;
  accentBarColor?: string;
  dark?: boolean;
}> = ({
  watermark = "Create",
  quoteTop,
  quoteBottom,
  showSideRails = true,
  showBarcode = true,
  showAccentBar = false,
  accentBarColor,
  dark = false,
}) => (
  <>
    {showSideRails ? (
      <SideRailLabels color={dark ? "#71717A" : "#A1A1AA"} />
    ) : null}
    {showBarcode ? <BarcodeAccent /> : null}
    <WatermarkWord
      word={watermark}
      color={dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.035)"}
    />
    {quoteTop ? <QuoteLine text={quoteTop} position="top" /> : null}
    {quoteBottom ? <QuoteLine text={quoteBottom} position="bottom" /> : null}
    {showAccentBar ? <BottomAccentBar color={accentBarColor} /> : null}
  </>
);

export const CurvedPathBand: React.FC<{ color?: string }> = ({
  color = "#D4D4D8",
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 24], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width="720"
      height="280"
      viewBox="0 0 720 280"
      style={{
        position: "absolute",
        left: "50%",
        top: "54%",
        transform: "translate(-50%, -50%)",
        opacity: 0.55,
        zIndex: 2,
      }}
    >
      <path
        d="M -20 170 Q 260 40 520 150 T 760 130"
        fill="none"
        stroke={color}
        strokeWidth="48"
        strokeLinecap="round"
        opacity="0.35"
        strokeDasharray={900}
        strokeDashoffset={900 - draw * 900}
      />
    </svg>
  );
};
