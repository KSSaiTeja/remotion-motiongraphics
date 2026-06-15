import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../../../../types/timeline";
import { AccentCornerText } from "../components/CardMicroTypography";
import { CameraRig } from "../components/CameraRig";
import { CutoutAsset } from "../components/CutoutAsset";
import { CurvedPathBand, PremiumChrome } from "../components/PremiumChrome";
import { PremiumSceneShell } from "../components/PremiumSceneShell";
import { SPRING_PREMIUM } from "../components/motion-presets";

export const SplitSerifScene: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { styleConfig, textSegment, highlights } = scene;
  const textEnter = spring({ frame: frame - 20, fps, config: SPRING_PREMIUM });

  return (
    <PremiumSceneShell styleConfig={styleConfig}>
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showSideRails
        showBarcode
      />
      <CurvedPathBand color={`${styleConfig.highlightColor ?? "#9333EA"}33`} />

      <CameraRig zoom={0.05}>
        {styleConfig.primaryAssetSrc ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              top: "6%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 4,
            }}
          >
            <CutoutAsset
              src={styleConfig.primaryAssetSrc}
              width={420}
              height={380}
              delay={6}
              whiteBorder={false}
              floatIntensity={0.6}
            />
          </div>
        ) : null}

        {styleConfig.secondaryAssetSrc ? (
          <div
            style={{
              position: "absolute",
              bottom: 180,
              left: -10,
              zIndex: 3,
              transform: "rotate(-8deg)",
              opacity: interpolate(frame, [14, 28], [0, 0.85], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <CutoutAsset
              src={styleConfig.secondaryAssetSrc}
              width={260}
              height={200}
              delay={16}
              motionBlur={styleConfig.motionBlur}
              whiteBorder={false}
            />
          </div>
        ) : null}

        <div style={{ opacity: textEnter }}>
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
