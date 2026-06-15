import React from "react";
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { resolveAssetSrc } from "../assets";
import { breatheScale, floatRotate, floatY, SPRING_PUNCH } from "./motion-presets";

type CutoutAssetProps = {
  src: string;
  width?: number;
  height?: number;
  delay?: number;
  floatIntensity?: number;
  whiteBorder?: boolean;
  motionBlur?: boolean;
  depth3d?: boolean;
  glowColor?: string;
  style?: React.CSSProperties;
};

export const CutoutAsset: React.FC<CutoutAssetProps> = ({
  src,
  width = 380,
  height = 420,
  delay = 0,
  floatIntensity = 1,
  whiteBorder = true,
  motionBlur = false,
  depth3d = true,
  glowColor = "rgba(147, 51, 234, 0.35)",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: SPRING_PUNCH,
  });

  const fy = floatY(frame + delay, 18, 18 * floatIntensity);
  const rz = floatRotate(frame + delay, 32, 3.5 * floatIntensity);
  const rx = depth3d ? 8 + Math.sin((frame + delay) / 28) * 4 : 0;
  const ry = depth3d ? Math.sin((frame + delay) / 24) * 10 : rz;
  const scale = interpolate(enter, [0, 1], [0.55, 1]) * breatheScale(frame + delay);
  const translateZ = interpolate(enter, [0, 1], [-120, 0]);
  const blur = motionBlur
    ? interpolate((frame + delay) % 30, [0, 15, 30], [0, 3, 0])
    : 0;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        transformStyle: depth3d ? "preserve-3d" : undefined,
        transform: depth3d
          ? `translateY(${fy}px) translateZ(${translateZ}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`
          : `translateY(${fy}px) rotate(${rz}deg) scale(${scale})`,
        filter: `drop-shadow(0 40px 50px rgba(0,0,0,0.28)) drop-shadow(0 12px 24px rgba(0,0,0,0.18))${blur ? ` blur(${blur}px)` : ""}`,
        opacity: enter,
        ...style,
      }}
    >
      {depth3d ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -24,
            width: width * 0.72,
            height: 36,
            transform: "translateX(-50%) translateZ(-30px) rotateX(82deg)",
            background: `radial-gradient(ellipse, ${glowColor} 0%, transparent 72%)`,
            filter: "blur(10px)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {whiteBorder ? (
        <div
          style={{
            position: "absolute",
            inset: -6,
            border: "2px solid rgba(255,255,255,0.88)",
            borderRadius: 20,
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.35)",
            pointerEvents: "none",
            zIndex: 2,
            transform: depth3d ? "translateZ(2px)" : undefined,
          }}
        />
      ) : null}

      <Img
        src={resolveAssetSrc(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          transform: depth3d ? "translateZ(8px)" : undefined,
        }}
      />

      {depth3d ? (
        <Img
          src={resolveAssetSrc(src)}
          style={{
            position: "absolute",
            left: 0,
            top: "100%",
            width: "100%",
            height: "42%",
            objectFit: "contain",
            transform: "scaleY(-1) translateZ(-4px)",
            opacity: 0.12,
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.35), transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.35), transparent)",
            pointerEvents: "none",
          }}
        />
      ) : null}
    </div>
  );
};
