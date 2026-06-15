import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { Scene } from "../../../../types/timeline";
import { AccentCornerText } from "../components/CardMicroTypography";
import { CameraRig } from "../components/CameraRig";
import { CutoutAsset } from "../components/CutoutAsset";
import { PerspectiveStage } from "../components/PerspectiveStage";
import { CurvedPathBand, PremiumChrome } from "../components/PremiumChrome";
import { PremiumSceneShell } from "../components/PremiumSceneShell";
import { StageArc } from "../components/StageArc";
import { SPRING_PREMIUM } from "../components/motion-presets";

export const Stage3DScene: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { styleConfig, textSegment, highlights } = scene;
  const textEnter = spring({ frame: frame - 24, fps, config: SPRING_PREMIUM });
  const showAccentBar = /decoration|luxury|premium/i.test(textSegment);

  return (
    <PremiumSceneShell styleConfig={styleConfig}>
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showSideRails
        showBarcode
        showAccentBar={showAccentBar}
        accentBarColor={styleConfig.highlightColor}
      />
      <CurvedPathBand color={styleConfig.accentColor ?? "#BFDBFE"} />

      <CameraRig zoom={0.1} panY={-18}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            top: "8%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PerspectiveStage
            accentColor={styleConfig.accentColor}
            tilt={16}
            floorColor="rgba(0,0,0,0.1)"
          >
            <StageArc color={styleConfig.accentColor ?? "#BFDBFE"} width={480} />
            {styleConfig.primaryAssetSrc ? (
              <div style={{ marginTop: -56, zIndex: 4 }}>
                <CutoutAsset
                  src={styleConfig.primaryAssetSrc}
                  width={440}
                  height={400}
                  delay={10}
                  floatIntensity={0.65}
                  glowColor={`${styleConfig.accentColor ?? "#BFDBFE"}88`}
                />
              </div>
            ) : null}
          </PerspectiveStage>
        </div>

        <div
          style={{
            opacity: textEnter,
            transform: `translateY(${interpolate(textEnter, [0, 1], [12, 0])}px)`,
          }}
        >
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
