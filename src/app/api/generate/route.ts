import { GenerateRequestSchema } from "../../../../types/timeline";
import { isImageGenConfigured } from "../../../lib/generation/image-generator";
import {
  runGenerationPipeline,
  type PipelineProgress,
} from "../../../lib/generation/run-pipeline";

export const maxDuration = 300;

const sse = (data: unknown) => `data: ${JSON.stringify(data)}\n\n`;

export async function POST(request: Request) {
  if (!isImageGenConfigured()) {
    return new Response(
      sse({
        type: "error",
        error:
          "REPLICATE_API_TOKEN is missing. Add it to .env and restart `npm run dev`.",
      }),
      {
        status: 400,
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(sse({ type: "error", error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "text/event-stream" },
    });
  }

  const parsed = GenerateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      sse({ type: "error", error: "Invalid request", details: parsed.error.flatten() }),
      { status: 400, headers: { "Content-Type": "text/event-stream" } },
    );
  }

  const { script, theme = "auto" } = parsed.data;
  const stream = new TransformStream();
  const writer = stream.writable.getWriter();
  const encoder = new TextEncoder();

  const send = async (payload: unknown) => {
    await writer.write(encoder.encode(sse(payload)));
  };

  (async () => {
    try {
      const result = await runGenerationPipeline(script, theme, async (p: PipelineProgress) => {
        await send({ type: "progress", ...p });
      });

      await send({
        type: "complete",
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
      console.error("[generate]", message);
      await send({ type: "error", error: message });
    } finally {
      await writer.close();
    }
  })();

  return new Response(stream.readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
