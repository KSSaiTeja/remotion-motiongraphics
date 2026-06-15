import React from "react";
import type { Scene } from "../../../../types/timeline";
import { BentoCascadeDeck } from "../components/BentoCascadeDeck";
import { BentoDeckSplitter } from "../components/BentoDeckSplitter";
import { CameraRig } from "../components/CameraRig";
import {
  CurvedPathBand,
  PremiumChrome,
} from "../components/PremiumChrome";
import { MotionPathConnectors } from "../components/MotionPathConnectors";
import { PremiumSceneShell } from "../components/PremiumSceneShell";
import { HighlightKineticLine } from "../components/ReferenceTypography";
import { SPRING_SOFT } from "../components/motion-presets";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const BentoDeckPlan: React.FC<{ scene: Scene }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { styleConfig, textSegment, highlights } = scene;
  const useCascade = styleConfig.layoutStructure === "three_card_cascade";
  const isDark = styleConfig.backgroundColor === "#0A0A0A";
  const headlineEnter = spring({ frame: frame - 4, fps, config: SPRING_SOFT });

  const deckImages = [
    styleConfig.primaryAssetSrc,
    styleConfig.secondaryAssetSrc,
    ...(styleConfig.imageAssetSources ?? []),
  ].filter(Boolean) as string[];

  const headline =
    highlights.length >= 2
      ? highlights.slice(0, 4).join(" ")
      : textSegment.split(/\s+/).slice(0, 5).join(" ");

  return (
    <PremiumSceneShell styleConfig={styleConfig}>
      <PremiumChrome
        watermark={styleConfig.watermarkText ?? "Create"}
        showSideRails
        showBarcode
        dark={isDark}
      />
      <CurvedPathBand color={styleConfig.accentColor ?? "#BFDBFE"} />
      {useCascade ? (
        <MotionPathConnectors color={styleConfig.accentColor ?? "#93C5FD"} />
      ) : null}

      <CameraRig zoom={0.05}>
        {useCascade ? (
          <>
            <div
              style={{
                position: "absolute",
                top: 56,
                left: 0,
                right: 0,
                zIndex: 7,
                opacity: headlineEnter,
                transform: `translateY(${interpolate(headlineEnter, [0, 1], [18, 0])}px)`,
              }}
            >
              <HighlightKineticLine
                text={headline}
                highlights={highlights}
                textColor={styleConfig.textColor}
                highlightColor={styleConfig.highlightColor}
              />
            </div>
            <BentoCascadeDeck
              images={deckImages}
              labels={styleConfig.cardLabels ?? scene.highlights}
              textColor={styleConfig.textColor}
              highlightColor={styleConfig.highlightColor}
              accentColor={styleConfig.accentColor}
            />
          </>
        ) : (
          <BentoDeckSplitter
            images={deckImages}
            textColor={styleConfig.textColor}
            accentColor={styleConfig.accentColor}
          />
        )}
      </CameraRig>
    </PremiumSceneShell>
  );
};
