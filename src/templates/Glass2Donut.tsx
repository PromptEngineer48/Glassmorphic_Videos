import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface Glass2DonutProps {
  title: string;
  leftValue: number;
  leftLabel: string;
  rightValue: number;
  rightLabel: string;
  background?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const Glass2Donut = ({
  title,
  leftValue,
  leftLabel,
  rightValue,
  rightLabel,
  background,
  accentColor = "#3b82f6",
  durationInFrames,
}: Glass2DonutProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 5;

  const radius = 120; // Smaller radius to fit two on screen
  const circumference = 2 * Math.PI * radius;

  // ── Background Parallax ──────────────────────────────────────
  const bgScale = interpolate(frame, [0, totalFrames], [1.05, 1.15]);

  // ── Entrance Springs (Staggered) ─────────────────────────────
  const leftEntrance = spring({
    frame: frame - 5,
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const rightEntrance = spring({
    frame: frame - 15, // Starts 10 frames after the left one
    fps,
    config: { damping: 20, stiffness: 60 },
  });

  const titleEntrance = spring({ frame, fps });

  // ── Donut Animation Logic ────────────────────────────────────
  const leftProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 25 },
  });
  const rightProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 25 },
  });

  const renderDonut = (
    val: number,
    label: string,
    entrance: number,
    progress: number,
  ) => {
    const animatedValue = interpolate(progress, [0, 1], [0, val]);
    const strokeDashoffset =
      circumference - progress * (val / 100) * circumference;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${entrance})`,
          opacity: entrance,
          margin: "0 40px",
        }}
      >
        <div style={{ position: "relative", width: 300, height: 300 }}>
          <svg width="300" height="300" style={{ transform: "rotate(-90deg)" }}>
            <circle
              cx="150"
              cy="150"
              r={radius}
              fill="transparent"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="20"
            />
            <circle
              cx="150"
              cy="150"
              r={radius}
              fill="transparent"
              stroke={accentColor}
              strokeWidth="20"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 15px ${accentColor}88)` }}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 60, fontWeight: 800 }}>
              {Math.round(animatedValue)}%
            </span>
          </div>
        </div>
        <span
          style={{
            color: "white",
            fontSize: 28,
            fontWeight: 600,
            marginTop: 20,
          }}
        >
          {label}
        </span>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#080b12", overflow: "hidden" }}>
      {isAnimatedBg(background) ? (
        <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
            backgroundSize: "cover",
            transform: `scale(${bgScale})`,
            filter: "brightness(0.4) blur(4px)",
          }}
        />
      )}

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h2
          style={{
            color: "white",
            fontSize: 50,
            fontWeight: 800,
            marginBottom: 60,
            opacity: titleEntrance,
            transform: `translateY(${interpolate(titleEntrance, [0, 1], [-20, 0])}px)`,
          }}
        >
          {title}
        </h2>

        <div
          style={{
            backdropFilter: "blur(40px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 60,
            padding: "60px 40px",
            display: "flex",
            boxShadow: "0 50px 100px rgba(0,0,0,0.5)",
          }}
        >
          {renderDonut(leftValue, leftLabel, leftEntrance, leftProgress)}
          {renderDonut(rightValue, rightLabel, rightEntrance, rightProgress)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
