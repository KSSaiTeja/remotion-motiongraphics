import type { TemplateLayoutType } from "../../../types/timeline";
import {
  extractProperNouns,
  extractScriptKeywords,
} from "./script-visual-extractor";

export type LayoutStructureType =
  | "three_card_cascade"
  | "dual_card_stack"
  | "hero_stage"
  | "stat_card"
  | "minimal_anchor"
  | "grid_deck";

export type CompositionPlan = {
  templateLayout: TemplateLayoutType;
  layoutStructure: LayoutStructureType;
  cardLabels: string[];
  imageSlotCount: number;
  textMode: "none" | "card_micro" | "stat_compact" | "accent_only";
  showQuotes: boolean;
  showFooter: boolean;
  showSideRails: boolean;
};

const trimLabel = (value: string, max = 28) => {
  const trimmed = value.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
};

export const extractCardLabels = (text: string): string[] => {
  const highlights = extractScriptKeywords(text);
  const proper = extractProperNouns(text);
  const stats =
    text.match(
      /\d+(?:\.\d+)?\s*(?:bhk|acres?|towers?|floors?|cr|crore|million|billion|sq\.?\s*ft)?|\₹[\d,.]+|\$[\d,.]+/gi,
    ) ?? [];

  const pool = [...stats, ...proper, ...highlights].map((v) => v.trim()).filter(Boolean);
  const unique = Array.from(new Set(pool.map((l) => l.toLowerCase()))).map(
    (lower) => pool.find((p) => p.toLowerCase() === lower) ?? lower,
  );

  if (unique.length >= 3) {
    return unique.slice(0, 3).map((l) => trimLabel(l));
  }

  const words = text.split(/\s+/).filter(Boolean);
  if (words.length >= 6) {
    const third = Math.ceil(words.length / 3);
    return [
      words.slice(0, third).join(" "),
      words.slice(third, third * 2).join(" "),
      words.slice(third * 2).join(" "),
    ].map((chunk) => trimLabel(chunk));
  }

  const labels = [...unique];
  for (const word of words) {
    if (labels.length >= 3) break;
    if (!labels.some((l) => l.toLowerCase() === word.toLowerCase())) {
      labels.push(trimLabel(word));
    }
  }

  while (labels.length < 3) {
    labels.push(labels[labels.length - 1] ?? "Premium");
  }

  return labels.slice(0, 3);
};

export const planComposition = (
  text: string,
  index: number,
  total: number,
): CompositionPlan => {
  const words = text.split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  const cardLabels = extractCardLabels(text);

  if (words.length <= 3 && text.length <= 28) {
    return {
      templateLayout: "MINIMAL_HOOK",
      layoutStructure: "minimal_anchor",
      cardLabels: cardLabels.slice(0, 1),
      imageSlotCount: 1,
      textMode: "accent_only",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (
    /bhk|tower|acre|facade|amenit|project|property|villa|triplex|kondapur|raghava|halo|residential|skyline|campus|homes|units|clubhouse|pool|gachibowli/.test(
      lower,
    )
  ) {
    return {
      templateLayout: "PREMIUM_BENTO_CASCADE",
      layoutStructure: "three_card_cascade",
      cardLabels,
      imageSlotCount: 3,
      textMode: "card_micro",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (/\d/.test(text) && /billion|million|crore|acre|bhk|floor|tower|\$|₹|rs\.?/i.test(lower)) {
    return {
      templateLayout: "KINETIC_TYPOGRAPHY",
      layoutStructure: "stat_card",
      cardLabels: cardLabels.slice(0, 2),
      imageSlotCount: 2,
      textMode: "stat_compact",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (/plan|layout|deck|spec|floor plan|bento|amenit/.test(lower)) {
    return {
      templateLayout: "BENTO_DECK_PLAN",
      layoutStructure: "grid_deck",
      cardLabels,
      imageSlotCount: 4,
      textMode: "card_micro",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (/isn't|economy|scraps|versus|vs|fighting|wealth|split|cash flow|rental/.test(lower)) {
    return {
      templateLayout: "SPLIT_SERIF",
      layoutStructure: "dual_card_stack",
      cardLabels: cardLabels.slice(0, 2),
      imageSlotCount: 2,
      textMode: "accent_only",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (index === total - 1 || /introducing|launch|welcome|presenting/.test(lower)) {
    return {
      templateLayout: "STAGE_3D",
      layoutStructure: "hero_stage",
      cardLabels: cardLabels.slice(0, 1),
      imageSlotCount: 1,
      textMode: "accent_only",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  if (/luxury|decoration|precision|engineering|brand|creative|idea|content/.test(lower)) {
    return {
      templateLayout: "STAGE_3D",
      layoutStructure: "hero_stage",
      cardLabels: cardLabels.slice(0, 1),
      imageSlotCount: 1,
      textMode: "accent_only",
      showQuotes: false,
      showFooter: false,
      showSideRails: false,
    };
  }

  return {
    templateLayout: "PREMIUM_BENTO_CASCADE",
    layoutStructure: "three_card_cascade",
    cardLabels,
    imageSlotCount: 3,
    textMode: "card_micro",
    showQuotes: false,
    showFooter: false,
    showSideRails: false,
  };
};
