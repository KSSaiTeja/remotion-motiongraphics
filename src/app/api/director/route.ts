import { NextResponse } from "next/server";
import { GenerateRequestSchema } from "../../../../types/timeline";
import { isImageGenConfigured } from "../../../lib/generation/image-generator";
import { runGenerationPipeline } from "../../../lib/generation/run-pipeline";

export const maxDuration = 300;

export async function POST(request: Request) {
  try {
    if (!isImageGenConfigured()) {
      return NextResponse.json(
        {
          error:
            "REPLICATE_API_TOKEN is missing. Add it to .env and restart `npm run dev`.",
        },
        { status: 400 },
      );
    }

    const body = await request.json();
    const parsed = GenerateRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { script, theme = "auto" } = parsed.data;
    const result = await runGenerationPipeline(script, theme);

    return NextResponse.json({
      timeline: result.timeline,
      jobId: result.jobId,
      meta: {
        usedImageApi: result.usedImageApi,
        provider: result.provider,
        warnings: result.warnings,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Generation pipeline failed";
    console.error("[director]", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
