import type { TemplateLayoutType } from "../../../types/timeline";
import { planComposition } from "./composition-planner";
import { extractScriptKeywords } from "./script-visual-extractor";

export {
  buildPromptFromConcept,
  deriveAccentConcept,
  deriveCardVisualConcepts,
  deriveVisualConcept,
} from "./script-visual-extractor";

export { planComposition, extractCardLabels } from "./composition-planner";
export type { CompositionPlan, LayoutStructureType } from "./composition-planner";

export const assignLayout = (
  text: string,
  index: number,
  total: number,
): TemplateLayoutType => {
  return planComposition(text, index, total).templateLayout;
};

export const extractHighlights = (text: string): string[] => {
  return extractScriptKeywords(text).slice(0, 3);
};

export const estimateDuration = (text: string): number => {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.min(Math.max(words * 0.5 + 2.2, 3), 5.5);
};

export const typographyForLayout = (
  layout: TemplateLayoutType,
): "editorial" | "layered" | "stat" | "minimal" | "stage" => {
  switch (layout) {
    case "KINETIC_TYPOGRAPHY":
      return "stat";
    case "MINIMAL_HOOK":
      return "minimal";
    case "STAGE_3D":
      return "stage";
    case "SPLIT_SERIF":
      return "editorial";
    case "STORYBOARD":
    case "PREMIUM_BENTO_CASCADE":
    case "BENTO_DECK_PLAN":
      return "layered";
    default:
      return "layered";
  }
};

export const countImageTasks = (
  briefs: { imageSlotCount?: number }[],
): number =>
  briefs.reduce((acc, b) => acc + (b.imageSlotCount ?? 1), 0);
