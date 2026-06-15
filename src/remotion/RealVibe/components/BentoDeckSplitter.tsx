import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING_PREMIUM } from "./motion-presets";

type BentoDeckSplitterProps = {
  images: string[];
  textColor?: string;
  accentColor?: string;
};

export const BentoDeckSplitter: React.FC<BentoDeckSplitterProps> = ({
  images,
  textColor = "#111",
  accentColor = "#BFDBFE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slots = images.length > 0 ? images : ["", "", "", ""];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        perspective: 1200,
        padding: "0 40px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          width: "100%",
          maxWidth: 540,
          transformStyle: "preserve-3d",
          transform: "rotateX(8deg)",
        }}
      >
        {slots.slice(0, 4).map((src, idx) => {
          const delay = idx * 7;
          const progress = spring({
            frame: frame - delay,
            fps,
            config: SPRING_PREMIUM,
          });
          const translateY = interpolate(progress, [0, 1], [60, idx * 8]);
          const rotateY = interpolate(progress, [0, 1], [18 - idx * 6, 0]);
          const z = interpolate(progress, [0, 1], [-80, idx * 12]);

          return (
            <div
              key={idx}
              style={{
                backgroundColor: "rgba(255,255,255,0.92)",
                border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: 22,
                padding: 12,
                boxShadow: `0 28px 50px rgba(0,0,0,0.12), 0 0 0 1px ${accentColor}33`,
                transform: `translateY(${translateY}px) translateZ(${z}px) rotateY(${rotateY}deg) scale(${0.9 + progress * 0.1})`,
                opacity: progress,
                overflow: "hidden",
                transformStyle: "preserve-3d",
              }}
            >
              {src ? (
                <Img
                  src={src}
                  style={{
                    width: "100%",
                    height: 190,
                    objectFit: "cover",
                    borderRadius: 14,
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: 190,
                    borderRadius: 14,
                    background: `linear-gradient(135deg, ${accentColor}33 0%, #F4F4F5 50%, #E4E4E7 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: textColor,
                    fontSize: 14,
                    fontWeight: 600,
                    opacity: 0.55,
                  }}
                >
                  Spec {idx + 1}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
