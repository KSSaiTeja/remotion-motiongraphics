import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type TechnicalGridCanvasProps = {
  backgroundColor?: string;
  showMarkers?: boolean;
  variant?: "light" | "dark";
  perspective?: boolean;
};

export const TechnicalGridCanvas: React.FC<TechnicalGridCanvasProps> = ({
  backgroundColor = "#FAFAFA",
  showMarkers = true,
  variant = "light",
  perspective = false,
}) => {
  const frame = useCurrentFrame();
  const gridColor =
    variant === "dark" ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.055)";
  const dotColor =
    variant === "dark" ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.09)";
  const scrollY = interpolate(frame, [0, 300], [0, 32], {
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: perspective ? "-10% -5% 0" : 0,
          transform: perspective
            ? "perspective(900px) rotateX(58deg) translateY(18%)"
            : undefined,
          transformOrigin: "50% 100%",
          opacity: perspective ? 0.85 : 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, ${gridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${gridColor} 1px, transparent 1px),
              radial-gradient(circle at center, ${dotColor} 1.5px, transparent 1.5px)
            `,
            backgroundSize: "36px 36px, 36px 36px, 36px 36px",
            backgroundPosition: `0 ${scrollY}px, 0 ${scrollY}px, 0 ${scrollY}px`,
          }}
        />
      </div>

      {showMarkers ? (
        <>
          <div
            style={{
              position: "absolute",
              top: 48,
              left: 32,
              fontSize: 10,
              letterSpacing: 4,
              color: variant === "dark" ? "#71717A" : "#A1A1AA",
              fontFamily: "monospace",
              opacity: 0.75,
              writingMode: "vertical-rl",
            }}
          >
            REALVIBE / MOTION
          </div>
          <div
            style={{
              position: "absolute",
              top: 48,
              right: 32,
              fontSize: 10,
              letterSpacing: 4,
              color: variant === "dark" ? "#71717A" : "#A1A1AA",
              fontFamily: "monospace",
              opacity: 0.75,
              writingMode: "vertical-rl",
            }}
          >
            9:16 / PREMIUM
          </div>
          <div
            style={{
              position: "absolute",
              top: 24,
              right: 48,
              width: 56,
              height: 24,
              backgroundImage:
                "repeating-linear-gradient(90deg, currentColor 0, currentColor 2px, transparent 2px, transparent 5px)",
              color: variant === "dark" ? "#52525B" : "#111",
              opacity: 0.12,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 120,
              left: "50%",
              width: 1,
              height: 80,
              transform: "translateX(-50%)",
              background:
                "linear-gradient(180deg, transparent, rgba(0,0,0,0.08), transparent)",
              opacity: 0.5,
            }}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
