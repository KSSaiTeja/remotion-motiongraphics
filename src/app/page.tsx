"use client";

import { Player } from "@remotion/player";
import type { NextPage } from "next";
import { useCallback, useMemo, useState } from "react";
import {
  getTimelineDurationInFrames,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import type { Timeline } from "../../types/timeline";
import { sampleScript } from "../lib/director/parse-script";
import { RealVibeVideo } from "../remotion/RealVibe/RealVibeVideo";
import { RenderControls } from "../components/RenderControls";
import { Spacing } from "../components/Spacing";

const emptyTimeline: Timeline = {
  voiceoverScript: "",
  scenes: [],
};

type ProgressState = {
  percent: number;
  message: string;
  completedSteps: number;
  totalSteps: number;
  stage?: string;
};

const readSseStream = async (
  response: Response,
  onProgress: (p: ProgressState) => void,
): Promise<{
  timeline: Timeline;
  meta: { usedImageApi: boolean; provider: string; warnings?: string[] };
}> => {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response stream");

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const chunks = buffer.split("\n\n");
    buffer = chunks.pop() ?? "";

    for (const chunk of chunks) {
      const line = chunk.trim();
      if (!line.startsWith("data: ")) continue;

      const payload = JSON.parse(line.slice(6)) as {
        type: string;
        error?: string;
        timeline?: Timeline;
        meta?: { usedImageApi: boolean; provider: string; warnings?: string[] };
        percent?: number;
        message?: string;
        completedSteps?: number;
        totalSteps?: number;
        stage?: string;
      };

      if (payload.type === "progress") {
        onProgress({
          percent: payload.percent ?? 0,
          message: payload.message ?? "",
          completedSteps: payload.completedSteps ?? 0,
          totalSteps: payload.totalSteps ?? 1,
          stage: payload.stage,
        });
      }

      if (payload.type === "complete" && payload.timeline) {
        return {
          timeline: payload.timeline,
          meta: payload.meta ?? { usedImageApi: true, provider: "replicate" },
        };
      }

      if (payload.type === "error") {
        throw new Error(payload.error ?? "Generation failed");
      }
    }
  }

  throw new Error("Stream ended without completion event");
};

const Home: NextPage = () => {
  const [script, setScript] = useState(sampleScript);
  const [timeline, setTimeline] = useState<Timeline>(emptyTimeline);
  const [theme, setTheme] = useState<"light" | "dark" | "purple" | "blue" | "auto">("blue");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [meta, setMeta] = useState<{ usedImageApi?: boolean; provider?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inputProps = useMemo(() => ({ timeline }), [timeline]);
  const durationInFrames = useMemo(
    () => Math.max(getTimelineDurationInFrames(timeline), VIDEO_FPS * 3),
    [timeline],
  );

  const generateVideo = useCallback(async () => {
    setIsGenerating(true);
    setError(null);
    setMeta(null);
    setProgress({
      percent: 0,
      message: "Starting…",
      completedSteps: 0,
      totalSteps: 1,
    });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script, theme }),
      });

      if (!response.ok && !response.headers.get("content-type")?.includes("event-stream")) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? `Generation failed (HTTP ${response.status})`);
      }

      const result = await readSseStream(response, setProgress);
      setTimeline(result.timeline);
      setMeta(result.meta);
      setProgress((prev) => ({
        percent: 100,
        message: "Done — premium timeline ready",
        completedSteps: prev?.totalSteps ?? 1,
        totalSteps: prev?.totalSteps ?? 1,
        stage: "done",
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setProgress(null);
    } finally {
      setIsGenerating(false);
    }
  }, [script, theme]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <header className="mb-10">
          <p className="text-subtitle text-sm uppercase tracking-[0.2em] mb-2">
            RealVibe AI
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Generative premium motion graphics
          </h1>
          <p className="text-subtitle mt-3 max-w-2xl">
            Script-driven storyboards, transparent AI cutouts, and frame-by-frame
            motion — no fixed templates.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="rounded-geist border border-unfocused-border-color p-geist bg-background">
              <label className="block text-sm font-medium mb-2">Script</label>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                rows={8}
                className="w-full rounded-geist border border-unfocused-border-color bg-background px-3 py-2 text-sm outline-none focus:border-focused-border-color resize-y min-h-[180px]"
                placeholder="One line per scene…"
              />
              <Spacing />
              <div>
                <label className="block text-sm font-medium mb-2">Palette mood</label>
                <select
                  value={theme}
                  onChange={(e) =>
                    setTheme(e.target.value as typeof theme)
                  }
                  className="rounded-geist border border-unfocused-border-color bg-background px-3 py-2 text-sm"
                >
                  <option value="auto">Auto (from script)</option>
                  <option value="light">Editorial light</option>
                  <option value="purple">Luxury purple</option>
                  <option value="blue">SaaS blue</option>
                  <option value="dark">Dark premium</option>
                </select>
              </div>
              <Spacing />
              <button
                onClick={generateVideo}
                disabled={isGenerating || !script.trim()}
                className="w-full rounded-geist bg-foreground text-background px-4 py-3 text-sm font-medium disabled:opacity-50"
              >
                {isGenerating ? "Generating premium video…" : "Generate premium video"}
              </button>

              {progress ? (
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-xs text-subtitle">
                    <span>{progress.message}</span>
                    <span>{progress.percent}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-unfocused-border-color overflow-hidden">
                    <div
                      className="h-full bg-foreground transition-all duration-500 ease-out"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                  {progress.totalSteps > 1 ? (
                    <p className="text-[11px] text-subtitle">
                      Step {progress.completedSteps} of {progress.totalSteps}
                      {progress.stage ? ` · ${progress.stage}` : ""}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {meta ? (
                <p className="text-subtitle text-xs mt-2">
                  {meta.usedImageApi
                    ? `Generated via ${meta.provider} (script-specific prompts)`
                    : "Procedural fallback — add REPLICATE_API_TOKEN for AI visuals"}
                </p>
              ) : null}
              {error ? (
                <div className="text-geist-error text-sm mt-3 space-y-2">
                  <p className="font-medium">Generation failed</p>
                  <p>{error}</p>
                  {(error.includes("credit") ||
                    error.includes("balance") ||
                    error.includes("insufficient") ||
                    error.includes("payment")) &&
                  !error.includes("throttled") &&
                  !error.includes("rate limit") &&
                  !error.includes("429") ? (
                    <a
                      href="https://replicate.com/account/billing"
                      target="_blank"
                      rel="noreferrer"
                      className="underline text-sm block"
                    >
                      Top up Replicate credits →
                    </a>
                  ) : null}
                  {error.includes("throttled") ||
                  error.includes("rate limit") ||
                  error.includes("429") ? (
                    <p className="text-xs text-subtitle">
                      Low-balance accounts are limited to ~1 image request every 10s. Let it
                      run — progress will update as each scene completes.
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {timeline.scenes.length > 0 ? (
              <div className="rounded-geist border border-unfocused-border-color p-geist">
                <h2 className="text-sm font-medium mb-3">Generated scenes</h2>
                <div className="space-y-3 max-h-72 overflow-auto">
                  {timeline.scenes.map((scene) => (
                    <div
                      key={scene.sceneId}
                      className="text-sm border border-unfocused-border-color rounded-geist p-3"
                    >
                      <div className="flex justify-between gap-2 mb-1">
                        <span className="font-medium">Scene {scene.sceneId}</span>
                        <span className="text-subtitle text-xs">
                          {scene.storyboard?.layoutRecipe?.replace(/_/g, " ") ??
                            scene.templateLayout.replace(/_/g, " ")}
                        </span>
                      </div>
                      <p className="text-subtitle mb-1">{scene.textSegment}</p>
                      {scene.storyboard ? (
                        <p className="text-[11px] text-subtitle opacity-70">
                          Beat: {scene.storyboard.narrativeBeat} ·{" "}
                          {scene.storyboard.elements.filter((e) => e.assetSrc).length} visuals
                        </p>
                      ) : null}
                      {scene.styleConfig.imagePrompt ? (
                        <p className="text-[11px] text-subtitle opacity-70 line-clamp-3">
                          Visual: {scene.styleConfig.imagePrompt}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {timeline.scenes.length > 0 ? (
              <RenderControls inputProps={inputProps} />
            ) : null}
          </div>

          <div className="sticky top-8">
            <div className="overflow-hidden rounded-geist shadow-[0_0_200px_rgba(0,0,0,0.12)] bg-black mx-auto max-w-[360px]">
              {timeline.scenes.length > 0 ? (
                <Player
                  key={durationInFrames}
                  component={RealVibeVideo}
                  inputProps={inputProps}
                  durationInFrames={durationInFrames}
                  fps={VIDEO_FPS}
                  compositionHeight={VIDEO_HEIGHT}
                  compositionWidth={VIDEO_WIDTH}
                  style={{ width: "100%" }}
                  controls
                  autoPlay
                  loop
                />
              ) : (
                <div
                  className="flex items-center justify-center text-subtitle text-sm"
                  style={{ aspectRatio: "9/16" }}
                >
                  Generate a video to preview
                </div>
              )}
            </div>
            {timeline.scenes.length > 0 ? (
              <p className="text-center text-subtitle text-xs mt-3">
                9:16 · {timeline.scenes.length} scenes ·{" "}
                {(durationInFrames / VIDEO_FPS).toFixed(1)}s
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
