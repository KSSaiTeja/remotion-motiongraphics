import React from "react";

type IconType =
  | "brain"
  | "diamond"
  | "chess"
  | "hourglass"
  | "lightbulb"
  | "building"
  | "house";

type PremiumIconProps = {
  type?: IconType;
  size?: number;
  color?: string;
  imageSrc?: string;
};

export const PremiumIcon: React.FC<PremiumIconProps> = ({
  type = "diamond",
  size = 280,
  color = "#9333EA",
  imageSrc,
}) => {
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: "contain",
        }}
      />
    );
  }

  const icons: Record<IconType, React.ReactNode> = {
    diamond: (
      <svg width={size} height={size} viewBox="0 0 200 200">
        <defs>
          <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#581C87" />
          </linearGradient>
        </defs>
        <polygon
          points="100,20 170,80 100,180 30,80"
          fill="url(#diamondGrad)"
          stroke="#fff"
          strokeWidth="2"
        />
        <polygon
          points="100,20 135,80 100,110 65,80"
          fill="rgba(255,255,255,0.25)"
        />
      </svg>
    ),
    brain: (
      <svg width={size} height={size * 0.85} viewBox="0 0 200 170">
        <ellipse cx="100" cy="85" rx="75" ry="65" fill="#FDA4AF" opacity="0.9" />
        <path
          d="M60 60 Q100 40 140 60 Q160 85 140 110 Q100 130 60 110 Q40 85 60 60"
          fill="#FB7185"
        />
        <path
          d="M75 55 Q100 45 125 55 M70 85 Q100 95 130 85 M75 115 Q100 125 125 115"
          stroke="#881337"
          strokeWidth="3"
          fill="none"
          opacity="0.4"
        />
      </svg>
    ),
    chess: (
      <svg width={size * 0.7} height={size} viewBox="0 0 140 200">
        <defs>
          <linearGradient id="chessGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="#450A0A" />
          </linearGradient>
        </defs>
        <rect x="45" y="160" width="50" height="20" rx="4" fill="url(#chessGrad)" />
        <path
          d="M50 160 L55 120 Q70 100 70 70 Q70 45 70 25 L75 15 L65 15 L70 25 Q70 45 70 70 Q70 100 85 120 L90 160 Z"
          fill="url(#chessGrad)"
        />
        <circle cx="70" cy="18" r="8" fill="url(#chessGrad)" />
      </svg>
    ),
    hourglass: (
      <svg width={size * 0.55} height={size} viewBox="0 0 110 200">
        <rect x="20" y="15" width="70" height="8" rx="4" fill="#B45309" />
        <rect x="20" y="177" width="70" height="8" rx="4" fill="#B45309" />
        <path
          d="M30 23 L80 23 L55 100 L80 177 L30 177 L55 100 Z"
          fill="rgba(255,255,255,0.15)"
          stroke="#B45309"
          strokeWidth="3"
        />
        <ellipse cx="55" cy="130" rx="12" ry="20" fill="#F5F5F4" opacity="0.8" />
      </svg>
    ),
    lightbulb: (
      <svg width={size * 0.6} height={size} viewBox="0 0 120 200">
        <ellipse cx="60" cy="70" rx="45" ry="50" fill="#D4D4D8" opacity="0.8" />
        <rect x="45" y="15" width="30" height="20" rx="4" fill="#71717A" />
        <rect x="42" y="115" width="36" height="12" rx="3" fill="#71717A" />
        <rect x="40" y="130" width="40" height="8" rx="2" fill="#52525B" />
      </svg>
    ),
    building: (
      <svg width={size * 0.55} height={size} viewBox="0 0 110 200">
        <rect x="25" y="40" width="60" height="150" fill="#94A3B8" rx="4" />
        {[0, 1, 2, 3, 4, 5].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={35 + col * 18}
              y={55 + row * 22}
              width="10"
              height="14"
              fill="#E2E8F0"
              opacity="0.8"
            />
          )),
        )}
      </svg>
    ),
    house: (
      <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 140 140">
        <polygon points="70,15 130,65 130,125 10,125 10,65" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3" />
        <polygon points="70,15 130,65 10,65" fill="#FCA5A5" />
        <rect x="55" y="85" width="30" height="40" fill="#64748B" rx="2" />
      </svg>
    ),
  };

  return <>{icons[type]}</>;
};
