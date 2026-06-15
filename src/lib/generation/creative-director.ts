import type { Scene, Timeline } from "../../../types/timeline";
import { pickPalette, type Palette } from "./palettes";
import {
  buildStoryboard,
  countStoryboardImages,
} from "./storyboard-director";
import { estimateDuration, extractHighlights } from "./prompt-builder";

export type SceneBrief = {
  sceneId: number;
  textSegment: string;
  durationSeconds: number;
  templateLayout: Scene["templateLayout"];
  highlights: string[];
  storyboard: Scene["storyboard"];
  imageSlots: { elementId: string; prompt: string }[];
  styleConfig: Scene["styleConfig"];
};

const FONT_PRESETS = {
  serif: "Playfair Display",
  sans: "Inter",
  script: "Italianno",
};

export const buildSceneBriefs = (
  script: string,
  theme: "light" | "dark" | "purple" | "blue" | "auto" = "auto",
): { palette: Palette; briefs: SceneBrief[] } => {
  const palette = pickPalette(script, theme);
  const lines = script
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const segments =
    lines.length > 0
      ? lines
      : script
          .split(/(?<=[.!?])\s+/)
          .map((l) => l.trim())
          .filter(Boolean);

  const usedSubjects: string[] = [];

  const briefs = segments.map((textSegment, index) => {
    const highlights = extractHighlights(textSegment);
    const { storyboard, imageSlots } = buildStoryboard(
      textSegment,
      index,
      segments.length,
      usedSubjects,
    );

    for (const slot of imageSlots) {
      usedSubjects.push(slot.prompt.slice(0, 80));
    }

    return {
      sceneId: index + 1,
      textSegment,
      durationSeconds: estimateDuration(textSegment),
      templateLayout: "STORYBOARD" as const,
      highlights,
      storyboard,
      imageSlots,
      styleConfig: {
        backgroundColor: palette.backgroundColor,
        backgroundGradient: palette.backgroundGradient,
        textColor: palette.textColor,
        highlightColor: palette.highlightColor,
        accentColor: palette.accentColor,
        serifFont: FONT_PRESETS.serif,
        sansFont: FONT_PRESETS.sans,
        scriptFont: FONT_PRESETS.script,
        typographyStyle: "layered" as const,
        hasTechnicalGrid: storyboard.chrome.grid,
        filmGrain: true,
        vignette: true,
        motionBlur: storyboard.narrativeBeat === "stat",
        watermarkText: highlights[0] ?? "Create",
        imagePrompt: imageSlots[0]?.prompt,
        assetKey: `generated-${index + 1}`,
      },
    };
  });

  return { palette, briefs };
};

export const briefsToTimeline = (
  briefs: SceneBrief[],
  jobId: string,
  assetMap: Record<number, Record<string, string>>,
): Timeline => ({
  jobId,
  voiceoverScript: briefs.map((b) => b.textSegment).join(" "),
  scenes: briefs.map((brief) => {
    const elementAssets = assetMap[brief.sceneId] ?? {};
    const storyboard = brief.storyboard
      ? {
          ...brief.storyboard,
          elements: brief.storyboard.elements.map((el) => ({
            ...el,
            assetSrc: elementAssets[el.id] ?? el.assetSrc,
          })),
        }
      : undefined;

    const imageElements =
      storyboard?.elements.filter((e) => e.assetSrc && e.imagePrompt) ?? [];
    const primary = imageElements.find((e) => e.role === "hero")?.assetSrc;
    const secondary = imageElements.find((e) => e.role === "accent")?.assetSrc;
    const extras = imageElements
      .filter((e) => e.role === "card")
      .map((e) => e.assetSrc!)
      .filter(Boolean);

    return {
      sceneId: brief.sceneId,
      textSegment: brief.textSegment,
      durationSeconds: brief.durationSeconds,
      templateLayout: brief.templateLayout,
      highlights: brief.highlights,
      storyboard,
      styleConfig: {
        ...brief.styleConfig,
        primaryAssetSrc: primary,
        secondaryAssetSrc: secondary,
        imageAssetSources: extras,
      },
    };
  }),
});

export const countImageTasks = (briefs: SceneBrief[]): number =>
  briefs.reduce((acc, b) => acc + (b.imageSlots?.length ?? 0), 0);

export { countStoryboardImages };
