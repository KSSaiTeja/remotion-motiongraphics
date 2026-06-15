import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../../../../types/timeline";
import { AccentCornerText } from "../components/CardMicroTypography";
import { CameraRig } from "../components/CameraRig";
import { CutoutAsset } from "../components/CutoutAsset";
import { PerspectiveStage } from "../components/PerspectiveStage";
import {
  CurvedPathBand,
  PremiumChrome,
} from "../components/PremiumChrome";
import { PremiumSceneShell } from "../components/PremiumSceneShell";
import {
  FallingMotionLayer,
  StatStackTitle,
} from "../components/ReferenceTypography";
import { SPRING_PUNCH } from "../components/motion-presets";
import { parseStatStack } from "../components/typography-parser";

const hasNumericStat = (text: string) => /\d/.test(text);

export const KineticTypographyScene: React.FC<{ scene: Scene }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { styleConfig, textSegment, highlights } = scene;
  const isStat = hasNumericStat(textSegment);
  const textPunch = spring({ frame: frame - 10, fps, config: SPRING_PUNCH });
  const parts = parseStatStack(textSegment);

  return (
    <PremiumSceneShell styleConfig={styleConfig}>
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showSideRails
        showBarcode
      />
      <CurvedPathBand color={styleConfig.accentColor ?? "#D4D4D8"} />
      <FallingMotionLayer
        src={styleConfig.secondaryAssetSrc}
        count={isStat ? 4 : 3}
      />

      <CameraRig zoom={0.07}>
        {styleConfig.primaryAssetSrc ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              top: isStat ? "10%" : "6%",
              zIndex: 4,
            }}
          >
            <PerspectiveStage accentColor={styleConfig.accentColor} tilt={12}>
              <CutoutAsset
                src={styleConfig.primaryAssetSrc}
                width={480}
                height={420}
                delay={8}
                glowColor={`${styleConfig.highlightColor ?? "#9333EA"}44`}
              />
            </PerspectiveStage>
          </div>
        ) : null}

        {isStat ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 108,
              zIndex: 6,
              opacity: textPunch,
              transform: `scale(${interpolate(textPunch, [0, 1], [0.96, 1])})`,
            }}
          >
            <StatStackTitle text={textSegment} textColor={styleConfig.textColor} />
          </div>
        ) : (
          <div style={{ opacity: textPunch }}>
            <AccentCornerText
              text={textSegment}
              highlight={highlights[0]}
              textColor={styleConfig.textColor}
              highlightColor={styleConfig.highlightColor}
            />
          </div>
        )}

        {isStat && parts.subline ? (
          <div
            style={{
              position: "absolute",
              left: 36,
              bottom: 108,
              zIndex: 6,
              opacity: interpolate(frame, [18, 32], [0, 0.72], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              fontSize: 16,
              color: styleConfig.textColor,
              maxWidth: 260,
            }}
          >
            {parts.subline}
          </div>
        ) : null}
      </CameraRig>
    </PremiumSceneShell>
  );
};
