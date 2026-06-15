import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { StyleConfig } from "../../../../types/timeline";
import { AmbientBackground } from "./AmbientBackground";
import { TechnicalGridCanvas } from "./TechnicalGridCanvas";

type PremiumSceneShellProps = {
  styleConfig: StyleConfig;
  children: React.ReactNode;
  fadeIn?: boolean;
};

export const PremiumSceneShell: React.FC<PremiumSceneShellProps> = ({
  styleConfig,
  children,
  fadeIn = true,
}) => {
  const frame = useCurrentFrame();
  const isDark = styleConfig.backgroundColor === "#0A0A0A";
  const opacity = fadeIn
    ? interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" })
    : 1;
  const vignetteStrength = isDark ? 0.35 : 0.12;

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: styleConfig.backgroundGradient ?? styleConfig.backgroundColor,
        }}
      />

      <AmbientBackground
        accentColor={styleConfig.accentColor}
        highlightColor={styleConfig.highlightColor}
        dark={isDark}
      />

      {styleConfig.hasTechnicalGrid !== false ? (
        <TechnicalGridCanvas
          backgroundColor="transparent"
          variant={isDark ? "dark" : "light"}
          perspective
          showMarkers={false}
        />
      ) : null}

      {styleConfig.vignette ? (
        <>
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 42%, transparent 32%, rgba(0,0,0,${vignetteStrength}) 100%)`,
              pointerEvents: "none",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.12) 100%)",
              pointerEvents: "none",
            }}
          />
        </>
      ) : null}

      <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>

      {styleConfig.filmGrain ? (
        <AbsoluteFill
          style={{
            opacity: isDark ? 0.07 : 0.045,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
            pointerEvents: "none",
            mixBlendMode: isDark ? "overlay" : "multiply",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
