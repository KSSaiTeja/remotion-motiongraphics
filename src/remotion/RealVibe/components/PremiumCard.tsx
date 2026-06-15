import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CutoutAsset } from "./CutoutAsset";
import { CardInnerGrid } from "./MotionPathConnectors";
import { staggerFadeUp, staggerSpring } from "./motion-engine";
import { StageArc } from "./StageArc";
import { CardMicroTypography } from "./CardMicroTypography";

type PremiumCardProps = {
  imageSrc?: string;
  label?: string;
  highlightWord?: string;
  textColor?: string;
  highlightColor?: string;
  accentColor?: string;
  width?: number;
  height?: number;
  delayIndex?: number;
  variant?: "compact" | "hero";
  showArc?: boolean;
  style?: React.CSSProperties;
};

export const PremiumCard: React.FC<PremiumCardProps> = ({
  imageSrc,
  label,
  highlightWord,
  textColor = "#111827",
  highlightColor = "#2563EB",
  accentColor = "#BFDBFE",
  width = 250,
  height = 320,
  delayIndex = 0,
  variant = "compact",
  showArc = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = staggerSpring(frame, fps, delayIndex, 9);
  const motion = staggerFadeUp(progress, variant === "hero" ? 64 : 42);
  const floatY = Math.sin((frame + delayIndex * 20) / 24) * (variant === "hero" ? 6 : 4);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        borderRadius: 24,
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.94) 100%)",
        border: "1px solid rgba(15,23,42,0.06)",
        boxShadow:
          "0 28px 60px rgba(15,23,42,0.12), 0 0 0 1px rgba(255,255,255,0.65) inset",
        overflow: "hidden",
        transform: `translateY(${motion.translateY + floatY}px) scale(${motion.scale})`,
        opacity: motion.opacity,
        padding: variant === "hero" ? 18 : 14,
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      <CardInnerGrid />

      {label ? (
        <div style={{ marginBottom: 10, minHeight: 52, position: "relative", zIndex: 2 }}>
          <CardMicroTypography
            label={label}
            highlightWord={highlightWord}
            textColor={textColor}
            highlightColor={highlightColor}
            variant={/\d/.test(label) ? "stat" : "split"}
            delay={delayIndex * 6}
          />
        </div>
      ) : null}

      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: variant === "hero" ? 260 : 190,
          zIndex: 1,
        }}
      >
        {showArc ? (
          <div
            style={{
              position: "absolute",
              bottom: variant === "hero" ? 8 : 0,
              left: "50%",
              transform: "translateX(-50%)",
              opacity: 0.95,
            }}
          >
            <StageArc color={accentColor} width={variant === "hero" ? 320 : 220} />
          </div>
        ) : null}

        {imageSrc ? (
          <div
            style={{
              position: "relative",
              borderRadius: 18,
              overflow: "hidden",
              background: "#FFFFFF",
            }}
          >
            <CutoutAsset
              src={imageSrc}
              width={variant === "hero" ? 240 : 170}
              height={variant === "hero" ? 220 : 150}
              delay={delayIndex * 8 + 6}
              floatIntensity={variant === "hero" ? 0.55 : 0.35}
              whiteBorder={false}
              depth3d={false}
              glowColor={`${accentColor}88`}
              style={{ mixBlendMode: "multiply" }}
            />
          </div>
        ) : (
          <div
            style={{
              width: variant === "hero" ? 180 : 130,
              height: variant === "hero" ? 180 : 130,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${accentColor}55 0%, transparent 72%)`,
              opacity: interpolate(progress, [0, 1], [0.3, 0.8]),
            }}
          />
        )}
      </div>
    </div>
  );
};
