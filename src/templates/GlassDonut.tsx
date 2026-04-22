import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface GlassDonutProps {
  title: string;
  value: number; // 0 to 100
  label?: string;
  background?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const GlassDonut = ({
  title,
  value,
  label,
  background,
  accentColor = "#3b82f6", // Default to a nice tech blue
  durationInFrames,
}: GlassDonutProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 5;

  // SVG Circle Constants
  const radius = 180;
  const circumference = 2 * Math.PI * radius;

  // ── 3D Parallax & Background Animation ────────────────────────
  // This gives the "3D" feel by slowly zooming the background
  const bgScale = interpolate(frame, [0, totalFrames], [1, 1.1]);
  const bgBlur = interpolate(frame, [0, 20], [0, 4], {
    extrapolateRight: "clamp",
  });

  // ── Entrance & Exit ──────────────────────────────────────────
  const entrance = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const exitStart = totalFrames - 15;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Donut Animation Logic ────────────────────────────────────
  const progress = spring({
    frame: frame - 10, // Starts 10 frames after card appears
    fps,
    config: { damping: 25, stiffness: 40 },
  });

  const animatedValue = interpolate(progress, [0, 1], [0, value]);
  const strokeDashoffset =
    circumference - progress * (value / 100) * circumference;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
      {/* 3D Background Layer */}
      {isAnimatedBg(background) ? (
        <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `scale(${bgScale})`,
            filter: `blur(${bgBlur}px) brightness(0.4)`,
          }}
        />
      )}

      {/* Glass Content Layer */}
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: frame < exitStart ? 1 : exitOpacity,
        }}
      >
        <div
          style={{
            backdropFilter: "blur(45px) saturate(200%)",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: 60,
            padding: "80px 100px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${entrance}) translateY(${interpolate(entrance, [0, 1], [40, 0])}px)`,
            boxShadow: "0 50px 120px rgba(0,0,0,0.6)",
          }}
        >
          <h2
            style={{
              color: "white",
              fontSize: 52,
              marginBottom: 40,
              fontWeight: 800,
              letterSpacing: "-1px",
              opacity: interpolate(frame, [5, 20], [0, 1], {
                extrapolateLeft: "clamp",
              }),
            }}
          >
            {title}
          </h2>

          <div style={{ position: "relative", width: 400, height: 400 }}>
            {/* SVG Background Circle */}
            <svg
              width="400"
              height="400"
              style={{ transform: "rotate(-90deg)" }}
            >
              <circle
                cx="200"
                cy="200"
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="28"
              />
              {/* Animated Progress Circle with Glow */}
              <circle
                cx="200"
                cy="200"
                r={radius}
                fill="transparent"
                stroke={accentColor}
                strokeWidth="28"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  filter: `drop-shadow(0 0 20px ${accentColor})`,
                }}
              />
            </svg>

            {/* Center Text Percentage */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 100, fontWeight: 900 }}>
                {Math.round(animatedValue)}%
              </span>
              {label && (
                <span
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: 26,
                    fontWeight: 500,
                    marginTop: -10,
                  }}
                >
                  {label}
                </span>
              )}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
