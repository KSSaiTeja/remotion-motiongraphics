import React from "react";
import { AbsoluteFill, interpolate, Series, useCurrentFrame, useVideoConfig } from "remotion";
import type { Timeline } from "../../../types/timeline";
import { SceneRenderer } from "./SceneRenderer";

export type RealVibeVideoProps = {
  timeline: Timeline;
};

type SceneFrameProps = {
  durationInFrames: number;
  children: React.ReactNode;
};

const SceneFrame: React.FC<SceneFrameProps> = ({ durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>{children}</AbsoluteFill>
  );
};

export const RealVibeVideo: React.FC<RealVibeVideoProps> = ({ timeline }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: timeline.scenes[0]?.styleConfig.backgroundColor ?? "#F0F7FF" }}>
      <Series>
        {timeline.scenes.map((scene) => {
          const durationInFrames = Math.ceil(scene.durationSeconds * fps);
          return (
            <Series.Sequence
              key={scene.sceneId}
              durationInFrames={durationInFrames}
            >
              <SceneFrame durationInFrames={durationInFrames}>
                <SceneRenderer scene={scene} />
              </SceneFrame>
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
