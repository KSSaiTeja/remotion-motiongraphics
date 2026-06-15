import { z } from "zod";

export const TemplateLayout = z.enum([
  "STORYBOARD",
  "ISOLATED_FLOATING_MATRIX",
  "BENTO_DECK_PLAN",
  "PREMIUM_BENTO_CASCADE",
  "KINETIC_TYPOGRAPHY",
  "SPLIT_SERIF",
  "MINIMAL_HOOK",
  "STAGE_3D",
]);

export const LayoutStructure = z.enum([
  "three_card_cascade",
  "dual_card_stack",
  "hero_stage",
  "stat_card",
  "minimal_anchor",
  "grid_deck",
]);

export type TemplateLayoutType = z.infer<typeof TemplateLayout>;

export const TypographyStyle = z.enum([
  "editorial",
  "layered",
  "stat",
  "minimal",
  "stage",
]);

export const MotionPreset = z.enum([
  "spring_up",
  "spring_scale",
  "fade",
  "slide_left",
  "slide_right",
  "float",
  "draw_path",
]);

export const TextStyle = z.enum([
  "kinetic",
  "micro",
  "stat",
  "accent",
  "split_serif",
]);

export const StoryboardElementSchema = z.object({
  id: z.string(),
  type: z.enum(["card", "image", "text", "connector", "shape"]),
  role: z.enum([
    "headline",
    "hero",
    "accent",
    "card",
    "stat",
    "subline",
    "path",
    "ambient",
  ]),
  text: z
    .object({
      content: z.string(),
      style: TextStyle,
      highlightWords: z.array(z.string()).optional(),
    })
    .optional(),
  imagePrompt: z.string().optional(),
  assetSrc: z.string().optional(),
  frame: z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
    zIndex: z.number(),
  }),
  motion: z.object({
    delayFrames: z.number(),
    preset: MotionPreset,
    floatIntensity: z.number().optional(),
  }),
  cardVariant: z.enum(["compact", "hero"]).optional(),
});

export const StoryboardSchema = z.object({
  narrativeBeat: z.string(),
  layoutRecipe: z.string(),
  mood: z.string(),
  chrome: z.object({
    grid: z.boolean(),
    curvedPath: z.boolean(),
    motionPaths: z.boolean(),
    sideRails: z.boolean(),
    watermark: z.string().optional(),
  }),
  elements: z.array(StoryboardElementSchema),
});

export const StyleConfigSchema = z.object({
  backgroundColor: z.string(),
  backgroundGradient: z.string().optional(),
  textColor: z.string(),
  highlightColor: z.string(),
  accentColor: z.string().optional(),
  serifFont: z.string().optional(),
  sansFont: z.string().optional(),
  scriptFont: z.string().optional(),
  typographyStyle: TypographyStyle.optional(),
  hasTechnicalGrid: z.boolean().optional(),
  filmGrain: z.boolean().optional(),
  vignette: z.boolean().optional(),
  motionBlur: z.boolean().optional(),
  watermarkText: z.string().optional(),
  layoutStructure: LayoutStructure.optional(),
  cardLabels: z.array(z.string()).optional(),
  imageAssetSources: z.array(z.string()).optional(),
  primaryAssetSrc: z.string().optional(),
  secondaryAssetSrc: z.string().optional(),
  imagePrompt: z.string().optional(),
  secondaryImagePrompt: z.string().optional(),
  assetKey: z.string().optional(),
});

export const SceneSchema = z.object({
  sceneId: z.number(),
  textSegment: z.string(),
  durationSeconds: z.number(),
  templateLayout: TemplateLayout,
  highlights: z.array(z.string()),
  storyboard: StoryboardSchema.optional(),
  styleConfig: StyleConfigSchema,
});

export const TimelineSchema = z.object({
  voiceoverScript: z.string(),
  jobId: z.string().optional(),
  scenes: z.array(SceneSchema),
});

export type MotionPresetType = z.infer<typeof MotionPreset>;
export type TextStyleType = z.infer<typeof TextStyle>;
export type StoryboardElement = z.infer<typeof StoryboardElementSchema>;
export type Storyboard = z.infer<typeof StoryboardSchema>;
export type StyleConfig = z.infer<typeof StyleConfigSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type Timeline = z.infer<typeof TimelineSchema>;

export const GenerateRequestSchema = z.object({
  script: z.string().min(1),
  theme: z.enum(["light", "dark", "purple", "blue", "auto"]).optional(),
  userImageUrls: z.array(z.string()).optional(),
});

export type GenerateRequest = z.infer<typeof GenerateRequestSchema>;

export const DirectorRequestSchema = GenerateRequestSchema;

export type DirectorRequest = GenerateRequest;
