import type { Timeline } from "../../../types/timeline";
import { runGenerationPipeline } from "../generation/run-pipeline";

export const generateTimelineWithAI = async (
  script: string,
  _imageUrls: string[] = [],
  theme: "light" | "dark" | "purple" | "blue" | "auto" = "auto",
): Promise<Timeline> => {
  const result = await runGenerationPipeline(script, theme);
  return result.timeline;
};
