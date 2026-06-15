import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { PremiumCard } from "./PremiumCard";
import { cameraPush, parallaxDrift } from "./motion-engine";

type BentoCascadeDeckProps = {
  images: string[];
  labels: string[];
  textColor?: string;
  highlightColor?: string;
  accentColor?: string;
};

export const BentoCascadeDeck: React.FC<BentoCascadeDeckProps> = ({
  images,
  labels,
  textColor = "#111827",
  highlightColor = "#2563EB",
  accentColor = "#BFDBFE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drift = parallaxDrift(frame, 1, 8, 100);
  const push = cameraPush(frame, fps, 0.04);

  const slots = [
    {
      image: images[1] ?? images[0],
      label: labels[0] ?? "",
      width: 228,
      height: 300,
      top: 88,
      left: 34,
      zIndex: 3,
      delayIndex: 0,
      variant: "compact" as const,
    },
    {
      image: images[2] ?? images[0],
      label: labels[1] ?? "",
      width: 228,
      height: 300,
      top: 72,
      right: 34,
      zIndex: 4,
      delayIndex: 1,
      variant: "compact" as const,
    },
    {
      image: images[0],
      label: labels[2] ?? labels[0] ?? "",
      width: 292,
      height: 390,
      bottom: 96,
      left: "50%",
      zIndex: 6,
      delayIndex: 2,
      variant: "hero" as const,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        perspective: 1400,
        transformStyle: "preserve-3d",
        transform: `scale(${push}) translate(${drift.x}px, ${drift.y}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "46%",
          width: 520,
          height: 520,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          border: `1.5px dashed ${accentColor}`,
          borderSpacing: 8,
          opacity: interpolate(frame, [0, 24], [0, 0.5], {
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />

      {slots.map((slot, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            top: slot.top,
            bottom: slot.bottom,
            left: slot.left,
            right: slot.right,
            transform:
              slot.left === "50%"
                ? `translateX(-50%) translateZ(${index * 16}px)`
                : `translateZ(${index * 10}px)`,
            zIndex: slot.zIndex,
          }}
        >
          <PremiumCard
            imageSrc={slot.image}
            label={slot.label}
            textColor={textColor}
            highlightColor={highlightColor}
            accentColor={accentColor}
            width={slot.width}
            height={slot.height}
            delayIndex={slot.delayIndex}
            variant={slot.variant}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};
