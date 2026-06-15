import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { Scene } from "../../../../types/timeline";
import { AccentCornerText } from "../components/CardMicroTypography";
import { CameraRig } from "../components/CameraRig";
import { CutoutAsset } from "../components/CutoutAsset";
import { PerspectiveStage } from "../components/PerspectiveStage";
import { CurvedPathBand, PremiumChrome } from "../components/PremiumChrome";
import { PremiumSceneShell } from "../components/PremiumSceneShell";

export const IsolatedFloatingMatrix: React.FC<{ scene: Scene }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { styleConfig, textSegment, highlights } = scene;
  const textOpacity = interpolate(frame, [24, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <PremiumSceneShell styleConfig={styleConfig}>
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showBarcode
        showSideRails
      />
      <CurvedPathBand color={styleConfig.accentColor ?? "#D4D4D8"} />

      <CameraRig zoom={0.08}>
        {styleConfig.primaryAssetSrc ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              top: "8%",
              zIndex: 4,
            }}
          >
            <PerspectiveStage accentColor={styleConfig.accentColor}>
              <CutoutAsset
                src={styleConfig.primaryAssetSrc}
                width={460}
                height={500}
                floatIntensity={0.85}
                delay={8}
                glowColor={`${styleConfig.highlightColor ?? "#9333EA"}55`}
              />
            </PerspectiveStage>
          </div>
        ) : null}

        <div style={{ opacity: textOpacity }}>
          <AccentCornerText
            text={textSegment}
            highlight={highlights[0]}
            textColor={styleConfig.textColor}
            highlightColor={styleConfig.highlightColor}
          />
        </div>
      </CameraRig>
    </PremiumSceneShell>
  );
};
