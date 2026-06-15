import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SPRING_PREMIUM } from "./motion-presets";

type PerspectiveStageProps = {
  children: React.ReactNode;
  accentColor?: string;
  floorColor?: string;
  tilt?: number;
  showSpotlight?: boolean;
};

export const PerspectiveStage: React.FC<PerspectiveStageProps> = ({
  children,
  accentColor = "#BFDBFE",
  floorColor = "rgba(0,0,0,0.06)",
  tilt = 14,
  showSpotlight = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_PREMIUM });
  const stageTilt = interpolate(enter, [0, 1], [tilt + 8, tilt]);
  const cameraZ = interpolate(enter, [0, 1], [80, 0]);

  return (
    <div
      style={{
        perspective: 1400,
        perspectiveOrigin: "50% 42%",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `translateZ(${cameraZ}px) rotateX(${stageTilt}deg)`,
          position: "relative",
        }}
      >
        {showSpotlight ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "58%",
              width: 520,
              height: 520,
              transform: "translate(-50%, -50%) translateZ(-40px)",
              background: `radial-gradient(ellipse at center, ${accentColor}55 0%, transparent 68%)`,
              filter: "blur(8px)",
              pointerEvents: "none",
            }}
          />
        ) : null}

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "72%",
            width: 640,
            height: 180,
            transform: "translate(-50%, -50%) rotateX(78deg) translateZ(-20px)",
            background: `radial-gradient(ellipse at center, ${floorColor} 0%, transparent 72%)`,
            borderRadius: "50%",
            boxShadow: `0 0 80px ${accentColor}44`,
            pointerEvents: "none",
          }}
        />

        <div style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}>
          {children}
        </div>
      </div>
    </div>
  );
};
