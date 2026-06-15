import { Composition } from "remotion";
import {
  briefsToTimeline,
  buildSceneBriefs,
} from "../lib/generation/creative-director";
import { sampleScript } from "../lib/director/parse-script";
import {
  COMP_NAME,
  getTimelineDurationInFrames,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import "./RealVibe/fonts";
import { RealVibeVideo } from "./RealVibe/RealVibeVideo";

const { briefs } = buildSceneBriefs(sampleScript, "auto");
const defaultProps = {
  timeline: briefsToTimeline(briefs, "studio-preview", {}),
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={COMP_NAME}
        component={RealVibeVideo}
        durationInFrames={getTimelineDurationInFrames(defaultProps.timeline)}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: getTimelineDurationInFrames(props.timeline),
        })}
      />
    </>
  );
};
