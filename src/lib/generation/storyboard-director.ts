import type {
  MotionPresetType,
  Storyboard,
  StoryboardElement,
  TextStyleType,
} from "../../../types/timeline";
import {
  buildPromptFromConcept,
  deriveCardVisualConcepts,
  extractScriptKeywords,
} from "./script-visual-extractor";
import { extractProperNouns } from "./script-visual-extractor";

export type NarrativeBeat =
  | "hook"
  | "reveal"
  | "stat"
  | "property_showcase"
  | "amenity"
  | "finance"
  | "editorial"
  | "cta"
  | "narrative";

export type LayoutRecipeId =
  | "cascade_bento"
  | "hero_immersive"
  | "stat_focus"
  | "editorial_flow"
  | "vertical_story"
  | "asymmetric_deck";

type ElementDraft = Omit<StoryboardElement, "imagePrompt" | "assetSrc"> & {
  imagePrompt?: string;
};

const pct = (x: number, y: number, w: number, h: number, z: number) => ({
  x,
  y,
  width: w,
  height: h,
  zIndex: z,
});

const motion = (
  delayFrames: number,
  preset: MotionPresetType,
  floatIntensity?: number,
) => ({ delayFrames, preset, floatIntensity });

export const analyzeNarrativeBeat = (
  text: string,
  index: number,
  total: number,
): NarrativeBeat => {
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);

  if (words.length <= 3 && text.length <= 28) return "hook";
  if (index === total - 1 || /introducing|launch|welcome|presenting|your address/.test(lower))
    return "cta";
  if (/\d/.test(text) && /billion|million|crore|acre|bhk|floor|tower|\$|₹/.test(lower))
    return "stat";
  if (/clubhouse|pool|amenit|landscape|garden|parking|facade/.test(lower)) return "amenity";
  if (
    /bhk|tower|acre|property|villa|triplex|residential|kondapur|raghava|halo|campus|homes|units|gachibowli|hyderabad/.test(
      lower,
    )
  )
    return "property_showcase";
  if (/economy|finance|cash|rental|auction|hoa|wealth|dollar|revenue/.test(lower))
    return "finance";
  if (/luxury|decoration|precision|engineering|brand|creative|idea/.test(lower))
    return "editorial";
  if (index === 0) return "reveal";
  return "narrative";
};

const pickRecipe = (beat: NarrativeBeat, index: number): LayoutRecipeId => {
  const pools: Record<NarrativeBeat, LayoutRecipeId[]> = {
    hook: ["hero_immersive"],
    reveal: ["editorial_flow", "hero_immersive"],
    stat: ["stat_focus", "asymmetric_deck"],
    property_showcase: ["cascade_bento", "vertical_story", "asymmetric_deck"],
    amenity: ["cascade_bento", "vertical_story"],
    finance: ["editorial_flow", "stat_focus"],
    editorial: ["editorial_flow", "hero_immersive"],
    cta: ["hero_immersive", "cascade_bento"],
    narrative: ["cascade_bento", "vertical_story", "editorial_flow"],
  };
  const options = pools[beat];
  return options[index % options.length]!;
};

const headlineText = (text: string, highlights: string[]): string => {
  if (highlights.length >= 2) return highlights.slice(0, 4).join(" ");
  const words = text.split(/\s+/).filter(Boolean);
  return words.slice(0, Math.min(6, words.length)).join(" ");
};

const buildCascadeBento = (
  text: string,
  highlights: string[],
  labels: string[],
): ElementDraft[] => [
  {
    id: "headline",
    type: "text",
    role: "headline",
    text: {
      content: headlineText(text, highlights),
      style: "kinetic" as TextStyleType,
      highlightWords: highlights,
    },
    frame: pct(4, 4, 92, 12, 20),
    motion: motion(0, "spring_up"),
  },
  {
    id: "card-tl",
    type: "card",
    role: "card",
    text: { content: labels[0] ?? highlights[0] ?? "", style: "micro" },
    frame: pct(5, 17, 42, 26, 12),
    motion: motion(6, "spring_scale"),
    cardVariant: "compact",
  },
  {
    id: "card-tr",
    type: "card",
    role: "card",
    text: { content: labels[1] ?? highlights[1] ?? "", style: "micro" },
    frame: pct(53, 15, 42, 26, 14),
    motion: motion(12, "spring_scale"),
    cardVariant: "compact",
  },
  {
    id: "hero",
    type: "card",
    role: "hero",
    text: { content: labels[2] ?? highlights[2] ?? text.split(/\s+/).slice(-3).join(" "), style: "micro" },
    frame: pct(16, 46, 68, 40, 16),
    motion: motion(18, "spring_up", 0.5),
    cardVariant: "hero",
  },
  {
    id: "path-ring",
    type: "connector",
    role: "path",
    frame: pct(10, 30, 80, 50, 2),
    motion: motion(4, "draw_path"),
  },
];

const buildHeroImmersive = (
  text: string,
  highlights: string[],
): ElementDraft[] => [
  {
    id: "hero",
    type: "image",
    role: "hero",
    frame: pct(10, 18, 80, 52, 10),
    motion: motion(4, "spring_scale", 0.6),
  },
  {
    id: "accent",
    type: "text",
    role: "accent",
    text: {
      content: text,
      style: "accent",
      highlightWords: highlights,
    },
    frame: pct(6, 72, 55, 18, 18),
    motion: motion(20, "slide_left"),
  },
  {
    id: "path-band",
    type: "connector",
    role: "path",
    frame: pct(0, 40, 100, 30, 3),
    motion: motion(0, "draw_path"),
  },
];

const buildStatFocus = (
  text: string,
  highlights: string[],
): ElementDraft[] => [
  {
    id: "stat",
    type: "text",
    role: "stat",
    text: { content: text, style: "stat", highlightWords: highlights },
    frame: pct(4, 6, 92, 18, 20),
    motion: motion(0, "spring_up"),
  },
  {
    id: "hero",
    type: "image",
    role: "hero",
    frame: pct(12, 28, 76, 42, 12),
    motion: motion(10, "spring_scale", 0.55),
  },
  {
    id: "accent",
    type: "image",
    role: "accent",
    frame: pct(58, 58, 36, 22, 14),
    motion: motion(22, "float", 0.8),
  },
  {
    id: "subline",
    type: "text",
    role: "subline",
    text: {
      content: highlights.slice(-2).join(" ") || text.split(/\s+/).slice(-4).join(" "),
      style: "kinetic",
      highlightWords: highlights,
    },
    frame: pct(6, 78, 88, 12, 16),
    motion: motion(28, "fade"),
  },
];

const buildEditorialFlow = (
  text: string,
  highlights: string[],
): ElementDraft[] => [
  {
    id: "headline",
    type: "text",
    role: "headline",
    text: {
      content: headlineText(text, highlights),
      style: "split_serif",
      highlightWords: highlights,
    },
    frame: pct(6, 8, 88, 16, 18),
    motion: motion(0, "spring_up"),
  },
  {
    id: "hero",
    type: "image",
    role: "hero",
    frame: pct(8, 32, 84, 38, 10),
    motion: motion(12, "spring_scale"),
  },
  {
    id: "accent",
    type: "image",
    role: "accent",
    frame: pct(4, 58, 48, 28, 14),
    motion: motion(20, "slide_right", 0.7),
  },
  {
    id: "subline",
    type: "text",
    role: "subline",
    text: { content: text, style: "accent", highlightWords: highlights },
    frame: pct(52, 68, 44, 20, 16),
    motion: motion(26, "fade"),
  },
];

const buildVerticalStory = (
  text: string,
  highlights: string[],
  labels: string[],
): ElementDraft[] => [
  {
    id: "headline",
    type: "text",
    role: "headline",
    text: {
      content: headlineText(text, highlights),
      style: "kinetic",
      highlightWords: highlights,
    },
    frame: pct(4, 3, 92, 10, 20),
    motion: motion(0, "spring_up"),
  },
  {
    id: "card-1",
    type: "card",
    role: "card",
    text: { content: labels[0] ?? "", style: "micro" },
    frame: pct(8, 14, 84, 22, 12),
    motion: motion(6, "slide_left"),
    cardVariant: "compact",
  },
  {
    id: "card-2",
    type: "card",
    role: "card",
    text: { content: labels[1] ?? "", style: "micro" },
    frame: pct(12, 38, 76, 24, 14),
    motion: motion(14, "spring_scale"),
    cardVariant: "compact",
  },
  {
    id: "hero",
    type: "card",
    role: "hero",
    text: { content: labels[2] ?? "", style: "micro" },
    frame: pct(6, 64, 88, 28, 16),
    motion: motion(22, "spring_up"),
    cardVariant: "hero",
  },
];

const buildAsymmetricDeck = (
  text: string,
  highlights: string[],
  labels: string[],
): ElementDraft[] => [
  {
    id: "headline",
    type: "text",
    role: "headline",
    text: {
      content: headlineText(text, highlights),
      style: "kinetic",
      highlightWords: highlights,
    },
    frame: pct(4, 5, 92, 11, 20),
    motion: motion(0, "spring_up"),
  },
  {
    id: "hero",
    type: "card",
    role: "hero",
    text: { content: labels[0] ?? highlights[0] ?? "", style: "micro" },
    frame: pct(6, 18, 58, 36, 14),
    motion: motion(8, "spring_scale"),
    cardVariant: "hero",
  },
  {
    id: "card-tr",
    type: "card",
    role: "card",
    text: { content: labels[1] ?? highlights[1] ?? "", style: "micro" },
    frame: pct(62, 20, 32, 22, 12),
    motion: motion(14, "slide_right"),
    cardVariant: "compact",
  },
  {
    id: "card-bl",
    type: "card",
    role: "card",
    text: { content: labels[2] ?? highlights[2] ?? "", style: "micro" },
    frame: pct(10, 58, 40, 24, 13),
    motion: motion(20, "slide_left"),
    cardVariant: "compact",
  },
  {
    id: "accent",
    type: "text",
    role: "accent",
    text: { content: text.split(/\s+/).slice(-5).join(" "), style: "accent", highlightWords: highlights },
    frame: pct(52, 62, 42, 18, 16),
    motion: motion(26, "fade"),
  },
];

const RECIPE_BUILDERS: Record<
  LayoutRecipeId,
  (text: string, highlights: string[], labels: string[]) => ElementDraft[]
> = {
  cascade_bento: buildCascadeBento,
  hero_immersive: (t, h) => buildHeroImmersive(t, h),
  stat_focus: (t, h) => buildStatFocus(t, h),
  editorial_flow: (t, h) => buildEditorialFlow(t, h),
  vertical_story: buildVerticalStory,
  asymmetric_deck: buildAsymmetricDeck,
};

const moodForBeat = (beat: NarrativeBeat): string => {
  const moods: Record<NarrativeBeat, string> = {
    hook: "minimal premium hook",
    reveal: "editorial reveal",
    stat: "bold data-driven finance film",
    property_showcase: "aspirational real estate launch",
    amenity: "lifestyle amenity showcase",
    finance: "editorial finance narrative",
    editorial: "luxury brand film",
    cta: "hero launch moment",
    narrative: "premium story beat",
  };
  return moods[beat];
};

const extractCardLabels = (text: string): string[] => {
  const highlights = extractScriptKeywords(text);
  const proper = extractProperNouns(text);
  const stats =
    text.match(
      /\d+(?:\.\d+)?\s*(?:bhk|acres?|towers?|floors?|cr|crore|million|billion)?|\₹[\d,.]+|\$[\d,.]+/gi,
    ) ?? [];
  const pool = [...stats, ...proper, ...highlights].filter(Boolean);
  const unique = Array.from(new Set(pool.map((l) => l.toLowerCase()))).map(
    (lower) => pool.find((p) => p.toLowerCase() === lower) ?? lower,
  );
  while (unique.length < 3) {
    const words = text.split(/\s+/).filter(Boolean);
    unique.push(words[unique.length % words.length] ?? "Premium");
  }
  return unique.slice(0, 3).map((l) => (l.length > 28 ? `${l.slice(0, 27)}…` : l));
};

export const buildStoryboard = (
  textSegment: string,
  sceneIndex: number,
  totalScenes: number,
  usedSubjects: string[] = [],
): { storyboard: Storyboard; imageSlots: { elementId: string; prompt: string }[] } => {
  const highlights = extractScriptKeywords(textSegment).slice(0, 4);
  const beat = analyzeNarrativeBeat(textSegment, sceneIndex, totalScenes);
  const recipeId = pickRecipe(beat, sceneIndex);
  const labels = extractCardLabels(textSegment);

  const imageElementIds = new Set<string>();
  const drafts = RECIPE_BUILDERS[recipeId](textSegment, highlights, labels);

  for (const draft of drafts) {
    if (draft.type === "card" || draft.type === "image") {
      imageElementIds.add(draft.id);
    }
  }

  const imageCount = imageElementIds.size;
  const concepts = deriveCardVisualConcepts(
    textSegment,
    sceneIndex,
    Math.max(imageCount, 1),
    usedSubjects,
  );

  let conceptIndex = 0;
  const imageSlots: { elementId: string; prompt: string }[] = [];

  const elements: StoryboardElement[] = drafts.map((draft) => {
    const el: StoryboardElement = { ...draft };

    if (imageElementIds.has(draft.id)) {
      const concept = concepts[conceptIndex] ?? concepts[concepts.length - 1]!;
      conceptIndex += 1;
      const prompt = buildPromptFromConcept(concept, draft.role === "hero" ? "hero" : "accent");
      el.imagePrompt = prompt;
      imageSlots.push({ elementId: draft.id, prompt });
    }

    return el;
  });

  const storyboard: Storyboard = {
    narrativeBeat: beat,
    layoutRecipe: recipeId,
    mood: moodForBeat(beat),
    chrome: {
      grid: beat !== "hook",
      curvedPath: true,
      motionPaths: /property|finance|narrative|amenity|cta/.test(beat),
      sideRails: beat === "stat" || beat === "editorial",
      watermark: highlights[0],
    },
    elements,
  };

  return { storyboard, imageSlots };
};

export const countStoryboardImages = (storyboard: Storyboard): number =>
  storyboard.elements.filter((e) => e.imagePrompt).length;
