import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

type CameraRigProps = {
  children: React.ReactNode;
  zoom?: number;
  panY?: number;
};

/** Subtle dolly / push-in applied to the whole scene composition. */
export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  zoom = 0.06,
  panY = -12,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 45], [1, 1 + zoom], {
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 45], [0, panY], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `scale(${scale}) translateY(${translateY}px)`,
        transformOrigin: "50% 45%",
      }}
    >
      {children}
    </div>
  );
};
