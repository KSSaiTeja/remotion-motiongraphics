import React from "react";
import type { Scene } from "../../../types/timeline";
import { CameraRig } from "./components/CameraRig";
import {
  CurvedPathBand,
  PremiumChrome,
} from "./components/PremiumChrome";
import { PremiumSceneShell } from "./components/PremiumSceneShell";
import { StoryboardElementView } from "./components/StoryboardElementView";

export const StoryboardScene: React.FC<{ scene: Scene }> = ({ scene }) => {
  const { styleConfig, storyboard } = scene;

  if (!storyboard) {
    return null;
  }

  const isDark = styleConfig.backgroundColor === "#0A0A0A";
  const sorted = [...storyboard.elements].sort(
    (a, b) => a.frame.zIndex - b.frame.zIndex,
  );

  return (
    <PremiumSceneShell
      styleConfig={{
        ...styleConfig,
        hasTechnicalGrid: storyboard.chrome.grid,
      }}
    >
      <PremiumChrome
        watermark={storyboard.chrome.watermark ?? styleConfig.watermarkText ?? "Create"}
        showSideRails={storyboard.chrome.sideRails}
        showBarcode={storyboard.chrome.grid}
        dark={isDark}
      />

      {storyboard.chrome.curvedPath ? (
        <CurvedPathBand color={styleConfig.accentColor ?? "#BFDBFE"} />
      ) : null}

      <CameraRig zoom={0.05} panY={-6}>
        {sorted.map((element) => (
          <StoryboardElementView
            key={element.id}
            element={element}
            styleConfig={styleConfig}
          />
        ))}
      </CameraRig>
    </PremiumSceneShell>
  );
};
