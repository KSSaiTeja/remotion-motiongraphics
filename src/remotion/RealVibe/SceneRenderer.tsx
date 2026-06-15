import React from "react";
import type { Scene } from "../../../types/timeline";
import { StoryboardScene } from "./StoryboardScene";
import { BentoDeckPlan } from "./templates/BentoDeckPlan";
import { IsolatedFloatingMatrix } from "./templates/IsolatedFloatingMatrix";
import { KineticTypographyScene } from "./templates/KineticTypographyScene";
import { MinimalHookScene } from "./templates/MinimalHookScene";
import { PremiumBentoCascade } from "./templates/PremiumBentoCascade";
import { SplitSerifScene } from "./templates/SplitSerifScene";
import { Stage3DScene } from "./templates/Stage3DScene";

export const SceneRenderer: React.FC<{ scene: Scene }> = ({ scene }) => {
  if (scene.storyboard || scene.templateLayout === "STORYBOARD") {
    return <StoryboardScene scene={scene} />;
  }

  switch (scene.templateLayout) {
    case "PREMIUM_BENTO_CASCADE":
      return <PremiumBentoCascade scene={scene} />;
    case "ISOLATED_FLOATING_MATRIX":
      return <IsolatedFloatingMatrix scene={scene} />;
    case "BENTO_DECK_PLAN":
      return <BentoDeckPlan scene={scene} />;
    case "KINETIC_TYPOGRAPHY":
      return <KineticTypographyScene scene={scene} />;
    case "SPLIT_SERIF":
      return <SplitSerifScene scene={scene} />;
    case "MINIMAL_HOOK":
      return <MinimalHookScene scene={scene} />;
    case "STAGE_3D":
      return <Stage3DScene scene={scene} />;
    default:
      return <PremiumBentoCascade scene={scene} />;
  }
};
