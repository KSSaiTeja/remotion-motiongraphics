import type { Timeline } from "../../../types/timeline";
import { saveGeneratedAsset } from "./asset-store";
import { briefsToTimeline, buildSceneBriefs, countImageTasks } from "./creative-director";
import { removeImageBackground, isBgRemovalEnabled } from "./bg-removal";
import { generateHeroImage, isImageGenConfigured } from "./image-generator";
import {
  generateProceduralHero,
  generateProceduralSecondary,
} from "./procedural-visual";

export type PipelineProgress = {
  stage: "directing" | "storyboarding" | "generating" | "compositing" | "done" | "error";
  sceneId?: number;
  totalScenes: number;
  message: string;
  completedSteps: number;
  totalSteps: number;
  percent: number;
  imageKind?: "hero" | "accent" | "card";
  elementId?: string;
};

export type PipelineResult = {
  timeline: Timeline;
  jobId: string;
  usedImageApi: boolean;
  provider: string;
  warnings: string[];
  bgRemovalUsed: boolean;
};

const formatImageGenError = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return "Unknown image generation error";
};

const progressPayload = (
  base: Omit<PipelineProgress, "completedSteps" | "totalSteps" | "percent">,
  completedSteps: number,
  totalSteps: number,
): PipelineProgress => ({
  ...base,
  completedSteps,
  totalSteps,
  percent: Math.min(100, Math.round((completedSteps / totalSteps) * 100)),
});

export const runGenerationPipeline = async (
  script: string,
  theme: "light" | "dark" | "purple" | "blue" | "auto" = "auto",
  onProgress?: (p: PipelineProgress) => void,
): Promise<PipelineResult> => {
  const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const { briefs } = buildSceneBriefs(script, theme);
  const totalScenes = briefs.length;
  const imageTaskCount = countImageTasks(briefs);
  const totalSteps = 2 + imageTaskCount;
  let completedSteps = 0;
  const hasImageApi = isImageGenConfigured();
  let usedImageApi = false;
  let bgRemovalUsed = false;
  let provider = hasImageApi ? "replicate" : "procedural";
  const warnings: string[] = [];
  const errors: string[] = [];

  const emit = (
    base: Omit<PipelineProgress, "completedSteps" | "totalSteps" | "percent">,
  ) => {
    onProgress?.(progressPayload(base, completedSteps, totalSteps));
  };

  emit({
    stage: "storyboarding",
    totalScenes,
    message: `Storyboarding ${totalScenes} scene${totalScenes === 1 ? "" : "s"} from script…`,
  });
  completedSteps = 1;

  const assetMap: Record<number, Record<string, string>> = {};

  for (const brief of briefs) {
    const beat = brief.storyboard?.narrativeBeat ?? "scene";
    const recipe = brief.storyboard?.layoutRecipe ?? "dynamic";

    emit({
      stage: "directing",
      sceneId: brief.sceneId,
      totalScenes,
      message: `Scene ${brief.sceneId}: ${beat} · ${recipe}`,
    });

    for (const slot of brief.imageSlots) {
      emit({
        stage: "generating",
        sceneId: brief.sceneId,
        totalScenes,
        elementId: slot.elementId,
        message: `Scene ${brief.sceneId}: generating visual for "${slot.elementId}"…`,
      });

      try {
        const { buffer, provider: imageProvider } = await generateHeroImage(slot.prompt);
        usedImageApi = true;
        provider = imageProvider;

        let finalBuffer = buffer;
        if (isBgRemovalEnabled()) {
          emit({
            stage: "generating",
            sceneId: brief.sceneId,
            totalScenes,
            elementId: slot.elementId,
            message: `Scene ${brief.sceneId}: removing background (${slot.elementId})…`,
          });
          finalBuffer = await removeImageBackground(buffer);
          bgRemovalUsed = true;
        }

        if (!assetMap[brief.sceneId]) assetMap[brief.sceneId] = {};
        assetMap[brief.sceneId]![slot.elementId] = await saveGeneratedAsset(
          jobId,
          `scene-${brief.sceneId}-${slot.elementId}.png`,
          finalBuffer,
        );
      } catch (error) {
        const message = formatImageGenError(error);
        errors.push(`Scene ${brief.sceneId}/${slot.elementId}: ${message}`);

        if (hasImageApi) {
          throw new Error(
            `Replicate image generation failed: ${message}. ` +
              (message.includes("rate limit") || message.includes("throttled")
                ? "Replicate throttles low-balance accounts — wait a minute or add credit."
                : "Check credits at https://replicate.com/account/billing."),
          );
        }

        warnings.push(
          `Scene ${brief.sceneId}/${slot.elementId} used procedural fallback (${message})`,
        );
        const fallback =
          slot.elementId === "hero"
            ? await generateProceduralHero(jobId, brief.sceneId, slot.prompt)
            : await generateProceduralSecondary(jobId, brief.sceneId, slot.prompt);

        if (!assetMap[brief.sceneId]) assetMap[brief.sceneId] = {};
        assetMap[brief.sceneId]![slot.elementId] = fallback;
      }

      completedSteps += 1;
      emit({
        stage: "generating",
        sceneId: brief.sceneId,
        totalScenes,
        elementId: slot.elementId,
        message: `Scene ${brief.sceneId} · ${slot.elementId} ready`,
      });
    }
  }

  if (errors.length > 0 && !hasImageApi) {
    warnings.push(...errors);
  }

  emit({
    stage: "compositing",
    totalScenes,
    message: "Animating storyboard timeline…",
  });
  completedSteps = totalSteps - 1;

  const timeline = briefsToTimeline(briefs, jobId, assetMap);

  completedSteps = totalSteps;
  emit({
    stage: "done",
    totalScenes,
    message: usedImageApi
      ? "Storyboard complete — premium timeline ready"
      : "Storyboard complete (procedural visuals)",
  });

  return { timeline, jobId, usedImageApi, provider, warnings, bgRemovalUsed };
};
