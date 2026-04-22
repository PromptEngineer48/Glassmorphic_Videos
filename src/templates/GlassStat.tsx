import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassStatProps {
  /** The big number or value e.g. "47%", "$2B", "1.8T" */
  value: string;
  /** Label below the value e.g. "faster than GPT-4" */
  label: string;
  /** Optional small eyebrow text above the value */
  tagline?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassStat = ({
  value,
  label,
  tagline,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#00e0ff",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassStatProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 6;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.06]);

  // card entrance
  const cardSpring = spring({
    frame: frame - 2,
    fps,
    from: 0.82,
    to: 1,
    config: { damping: 20, stiffness: 80 },
  });
  const cardOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
  });

  // exit
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = frame < exitStart ? cardOpacity : exitOpacity;

  // tagline
  const taglineOpacity = interpolate(frame, [8, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [8, 26], [20, 0], {
    extrapolateRight: "clamp",
  });

  // accent line
  const lineWidth = interpolate(frame, [10, 36], [0, 80], {
    extrapolateRight: "clamp",
  });

  // value punches in with a big spring
  const valueSpring = spring({
    frame: frame - 14,
    fps,
    from: 0,
    to: 1,
    config: { damping: 14, stiffness: 120 },
  });
  const valueScale = interpolate(valueSpring, [0, 1], [0.4, 1]);
  const valueOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateRight: "clamp",
  });

  // label slides up
  const labelOpacity = interpolate(frame, [26, 42], [0, 1], {
    extrapolateRight: "clamp",
  });
  const labelY = interpolate(frame, [26, 44], [24, 0], {
    extrapolateRight: "clamp",
  });

  // glow pulse on the value
  const glowPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [0.6, 1.0]
  );

  return (
    <AbsoluteFill
      style={{
        background: (background && !isAnimatedBg(background)) ? undefined : backgroundGradient,
        backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: `scale(${bgScale})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {isAnimatedBg(background) && (
        <AnimatedBackground preset={background as any} accentColor={accentColor} />
      )}
      {background && !isAnimatedBg(background) && (
        <AbsoluteFill
          style={{ background: `rgba(0,0,0,${overlayOpacity})` }}
        />
      )}

      {/* glass card */}
      <div
        style={{
          position: "relative",
          backdropFilter: "blur(40px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 48,
          padding: "100px 160px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          textAlign: "center",
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
          minWidth: 700,
        }}
      >
        {/* tagline */}
        {tagline && (
          <p
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: accentColor,
              marginBottom: 18,
              opacity: taglineOpacity,
              transform: `translateY(${taglineY}px)`,
            }}
          >
            {tagline}
          </p>
        )}

        {/* accent line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            margin: "0 auto 48px",
            boxShadow: `0 0 20px ${accentColor}99`,
          }}
        />

        {/* big value */}
        <div
          style={{
            fontSize: 200,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: -4,
            color: "white",
            opacity: valueOpacity,
            transform: `scale(${valueScale})`,
            textShadow: `0 0 ${80 * glowPulse}px ${accentColor}88`,
            marginBottom: 32,
          }}
        >
          {value}
        </div>

        {/* label */}
        <p
          style={{
            fontSize: 44,
            fontWeight: 500,
            color: "rgba(255,255,255,0.75)",
            letterSpacing: 0.5,
            opacity: labelOpacity,
            transform: `translateY(${labelY}px)`,
            margin: 0,
          }}
        >
          {label}
        </p>
      </div>
    </AbsoluteFill>
  );
};
