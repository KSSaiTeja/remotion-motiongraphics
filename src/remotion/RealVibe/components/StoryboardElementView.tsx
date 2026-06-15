import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { StoryboardElement, StyleConfig } from "../../../../types/timeline";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../../../../types/constants";
import { CardMicroTypography } from "./CardMicroTypography";
import { CutoutAsset } from "./CutoutAsset";
import { MotionPathConnectors } from "./MotionPathConnectors";
import { PremiumCard } from "./PremiumCard";
import {
  HighlightKineticLine,
  SplitSerifScript,
  StatStackTitle,
} from "./ReferenceTypography";
import { StageArc } from "./StageArc";
import { SPRING_PREMIUM, SPRING_PUNCH, SPRING_SOFT } from "./motion-presets";
import { floatY } from "./motion-presets";

type StoryboardElementViewProps = {
  element: StoryboardElement;
  styleConfig: StyleConfig;
};

const springForPreset = (preset: StoryboardElement["motion"]["preset"]) => {
  switch (preset) {
    case "spring_scale":
      return SPRING_PUNCH;
    case "fade":
      return SPRING_SOFT;
    default:
      return SPRING_PREMIUM;
  }
};

const useElementMotion = (element: StoryboardElement) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { delayFrames, preset, floatIntensity = 0 } = element.motion;

  const progress = spring({
    frame: frame - delayFrames,
    fps,
    config: springForPreset(preset),
  });

  const opacity = preset === "fade" ? progress : Math.min(1, progress * 1.1);

  let translateX = 0;
  let translateY = 0;
  let scale = 1;

  switch (preset) {
    case "spring_up":
      translateY = interpolate(progress, [0, 1], [48, 0]);
      scale = interpolate(progress, [0, 1], [0.92, 1]);
      break;
    case "spring_scale":
      scale = interpolate(progress, [0, 1], [0.82, 1]);
      translateY = interpolate(progress, [0, 1], [32, 0]);
      break;
    case "slide_left":
      translateX = interpolate(progress, [0, 1], [-60, 0]);
      break;
    case "slide_right":
      translateX = interpolate(progress, [0, 1], [60, 0]);
      break;
    case "float":
      translateY = floatY(frame + delayFrames, 20, 14 * (floatIntensity || 0.5));
      scale = interpolate(progress, [0, 1], [0.9, 1]);
      break;
    case "fade":
      translateY = interpolate(progress, [0, 1], [12, 0]);
      break;
    default:
      translateY = interpolate(progress, [0, 1], [24, 0]);
  }

  if (floatIntensity > 0 && preset !== "float") {
    translateY += floatY(frame + delayFrames, 24, 6 * floatIntensity);
  }

  return { opacity, translateX, translateY, scale, progress };
};

const TextElement: React.FC<{
  element: StoryboardElement;
  styleConfig: StyleConfig;
  motionStyle: React.CSSProperties;
}> = ({ element, styleConfig, motionStyle }) => {
  const text = element.text;
  if (!text) return null;

  const common = {
    textColor: styleConfig.textColor,
    highlightColor: styleConfig.highlightColor,
  };

  switch (text.style) {
    case "kinetic":
      return (
        <div style={motionStyle}>
          <HighlightKineticLine
            text={text.content}
            highlights={text.highlightWords ?? []}
            {...common}
          />
        </div>
      );
    case "stat":
      return (
        <div style={motionStyle}>
          <StatStackTitle text={text.content} textColor={styleConfig.textColor} />
        </div>
      );
    case "split_serif":
      return (
        <div style={motionStyle}>
          <SplitSerifScript
            text={text.content}
            highlights={text.highlightWords ?? []}
            {...common}
          />
        </div>
      );
    case "accent":
      return (
        <div style={motionStyle}>
          <CardMicroTypography
            label={text.content}
            highlightWord={text.highlightWords?.[0]}
            variant="split"
            align="left"
            {...common}
          />
        </div>
      );
    case "micro":
    default:
      return (
        <div style={motionStyle}>
          <CardMicroTypography
            label={text.content}
            highlightWord={text.highlightWords?.[0]}
            variant={/\d/.test(text.content) ? "stat" : "split"}
            {...common}
          />
        </div>
      );
  }
};

export const StoryboardElementView: React.FC<StoryboardElementViewProps> = ({
  element,
  styleConfig,
}) => {
  const { opacity, translateX, translateY, scale } = useElementMotion(element);
  const elementFrame = element.frame;

  const boxStyle: React.CSSProperties = {
    position: "absolute",
    left: `${elementFrame.x}%`,
    top: `${elementFrame.y}%`,
    width: `${elementFrame.width}%`,
    height: `${elementFrame.height}%`,
    zIndex: elementFrame.zIndex,
    opacity,
    transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
    transformOrigin: "center center",
  };

  const motionStyle: React.CSSProperties = { width: "100%", height: "100%" };

  if (element.type === "connector" && element.role === "path") {
    return (
      <div style={{ ...boxStyle, pointerEvents: "none" }}>
        <MotionPathConnectors color={styleConfig.accentColor ?? "#93C5FD"} />
      </div>
    );
  }

  if (element.type === "shape") {
    return (
      <div
        style={{
          ...boxStyle,
          borderRadius: "50%",
          border: `1.5px dashed ${styleConfig.accentColor ?? "#BFDBFE"}`,
          opacity: opacity * 0.45,
        }}
      />
    );
  }

  if (element.type === "text") {
    return (
      <div style={boxStyle}>
        <TextElement
          element={element}
          styleConfig={styleConfig}
          motionStyle={motionStyle}
        />
      </div>
    );
  }

  if (element.type === "card") {
    const w = (elementFrame.width / 100) * VIDEO_WIDTH;
    const h = (elementFrame.height / 100) * VIDEO_HEIGHT;
    return (
      <div style={boxStyle}>
        <PremiumCard
          imageSrc={element.assetSrc}
          label={element.text?.content}
          textColor={styleConfig.textColor}
          highlightColor={styleConfig.highlightColor}
          accentColor={styleConfig.accentColor}
          width={w - 8}
          height={h - 8}
          delayIndex={Math.floor(element.motion.delayFrames / 6)}
          variant={element.cardVariant ?? "compact"}
        />
      </div>
    );
  }

  if (element.type === "image" && element.assetSrc) {
    const w = (elementFrame.width / 100) * VIDEO_WIDTH * 0.85;
    const h = (elementFrame.height / 100) * VIDEO_HEIGHT * 0.85;
    return (
      <div
        style={{
          ...boxStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <StageArc color={styleConfig.accentColor ?? "#BFDBFE"} width={w * 0.9} />
        <div style={{ position: "absolute", marginTop: -20 }}>
          <CutoutAsset
            src={element.assetSrc}
            width={w}
            height={h}
            delay={element.motion.delayFrames}
            floatIntensity={element.motion.floatIntensity ?? 0.5}
            whiteBorder={false}
            depth3d
            glowColor={`${styleConfig.highlightColor ?? "#2563EB"}44`}
          />
        </div>
      </div>
    );
  }

  return null;
};
