import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface Glass3DonutProps {
  title: string;
  values: number[]; // Array of 3 numbers
  labels: string[]; // Array of 3 strings
  background?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const Glass3Donut = ({
  title,
  values,
  labels,
  background,
  accentColor = "#3b82f6",
  durationInFrames,
}: Glass3DonutProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 5;

  const radius = 90; // Smaller to fit three comfortably
  const circumference = 2 * Math.PI * radius;

  // ── Background Parallax ──────────────────────────────────────
  const bgScale = interpolate(frame, [0, totalFrames], [1.1, 1.2]);

  const renderDonut = (val: number, label: string, index: number) => {
    // Stagger the entrance based on index (0, 10, 20 frames delay)
    const entrance = spring({
      frame: frame - (5 + index * 10),
      fps,
      config: { damping: 20, stiffness: 60 },
    });

    const progress = spring({
      frame: frame - (20 + index * 10),
      fps,
      config: { damping: 25 },
    });

    const animatedValue = interpolate(progress, [0, 1], [0, val]);
    const strokeDashoffset =
      circumference - progress * (val / 100) * circumference;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${entrance}) translateY(${interpolate(entrance, [0, 1], [20, 0])}px)`,
          opacity: entrance,
          margin: "0 25px",
        }}
      >
        <div style={{ position: "relative", width: 240, height: 240 }}>
          <svg width="240" height="240" style={{ transform: "rotate(-90deg)" }}>
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="transparent"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="16"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="transparent"
              stroke={accentColor}
              strokeWidth="16"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 12px ${accentColor}88)` }}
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
            <span style={{ color: "white", fontSize: 48, fontWeight: 800 }}>
              {Math.round(animatedValue)}%
            </span>
          </div>
        </div>
        <span
          style={{
            color: "white",
            fontSize: 22,
            fontWeight: 600,
            marginTop: 15,
            textAlign: "center",
            maxWidth: 180,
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
            filter: "brightness(0.35) blur(6px)",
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
            fontSize: 46,
            fontWeight: 800,
            marginBottom: 50,
            letterSpacing: "-1px",
          }}
        >
          {title}
        </h2>

        <div
          style={{
            backdropFilter: "blur(40px)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 50,
            padding: "50px 30px",
            display: "flex",
            boxShadow: "0 60px 120px rgba(0,0,0,0.6)",
          }}
        >
          {values.map((v, i) => renderDonut(v, labels[i], i))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
