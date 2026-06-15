import { isReplicateConfigured, runReplicateModel } from "./replicate-client";

const HERO_PROMPT_SUFFIX =
  " Premium cinematic hero object for vertical 9:16 motion graphics, single subject centered, plain white studio backdrop, soft shadow beneath object, professional lighting, ultra detailed, no text, no watermark, no scenery.";

export type ImageGenProvider = "replicate" | "none";

export type ImageGenResult = {
  buffer: Buffer;
  provider: ImageGenProvider;
};

export const generateHeroImage = async (prompt: string): Promise<ImageGenResult> => {
  const model =
    process.env.REPLICATE_IMAGE_MODEL ?? "black-forest-labs/flux-schnell";
  const aspectRatio = process.env.REPLICATE_ASPECT_RATIO ?? "9:16";

  const buffer = await runReplicateModel(model, {
    prompt: `${prompt}${HERO_PROMPT_SUFFIX}`,
    aspect_ratio: aspectRatio,
    output_format: "png",
    output_quality: 90,
  });

  console.log(`[replicate] image ready via ${model}`);
  return { buffer, provider: "replicate" };
};

export const isImageGenConfigured = isReplicateConfigured;
