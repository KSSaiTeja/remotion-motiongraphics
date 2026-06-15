import React from "react";
import { useCurrentFrame } from "remotion";

type FloatingAssetWrapperProps = {
  children: React.ReactNode;
  intensity?: number;
};

export const FloatingAssetWrapper: React.FC<FloatingAssetWrapperProps> = ({
  children,
  intensity = 1,
}) => {
  const frame = useCurrentFrame();
  const translateY = Math.sin(frame / 15) * 12 * intensity;
  const rotateAngle = Math.cos(frame / 30) * 1.5 * intensity;
  const scale = 1 + Math.sin(frame / 45) * 0.015;

  return (
    <div
      style={{
        transform: `translateY(${translateY}px) rotate(${rotateAngle}deg) scale(${scale})`,
        filter: "drop-shadow(0 25px 25px rgba(0,0,0,0.15))",
      }}
    >
      {children}
    </div>
  );
};
