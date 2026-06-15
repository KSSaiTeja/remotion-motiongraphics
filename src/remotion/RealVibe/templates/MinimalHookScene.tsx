import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../../../../types/timeline";
import { AccentCornerText } from "../components/CardMicroTypography";
import { CutoutAsset } from "../components/CutoutAsset";
import { PerspectiveStage } from "../components/PerspectiveStage";
import { PremiumChrome } from "../components/PremiumChrome";
import { PremiumSceneShell } from "../components/PremiumSceneShell";
import { SPRING_SOFT } from "../components/motion-presets";

export const MinimalHookScene: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { styleConfig, textSegment, highlights } = scene;
  const progress = spring({ frame, fps, config: SPRING_SOFT });

  return (
    <PremiumSceneShell
      styleConfig={{ ...styleConfig, hasTechnicalGrid: false }}
      fadeIn={false}
    >
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showSideRails={false}
        showBarcode={false}
        showAccentBar
        accentBarColor={styleConfig.highlightColor}
      />

      {styleConfig.primaryAssetSrc ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: progress,
          }}
        >
          <PerspectiveStage accentColor={styleConfig.accentColor} tilt={10}>
            <CutoutAsset
              src={styleConfig.primaryAssetSrc}
              width={360}
              height={360}
              delay={4}
              floatIntensity={0.45}
            />
          </PerspectiveStage>
        </div>
      ) : null}

      <div style={{ opacity: progress }}>
        <AccentCornerText
          text={textSegment}
          highlight={highlights[0]}
          textColor={styleConfig.textColor}
          highlightColor={styleConfig.highlightColor}
        />
      </div>
    </PremiumSceneShell>
  );
};
