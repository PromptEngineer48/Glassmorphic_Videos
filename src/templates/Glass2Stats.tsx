import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface Glass2StatsProps {
  /** Left stat value e.g. "94%" */
  leftValue: string;
  /** Left stat label e.g. "Accuracy" */
  leftLabel: string;
  /** Right stat value e.g. "$2B" */
  rightValue: string;
  /** Right stat label e.g. "Valuation" */
  rightLabel: string;
  /** Optional tagline above both stats */
  tagline?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const Glass2Stats = ({
  leftValue,
  leftLabel,
  rightValue,
  rightLabel,
  tagline,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#00e0ff",
  overlayOpacity = 0.5,
  durationInFrames,
}: Glass2StatsProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 7;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.06]);

  const cardSpring = spring({
    frame: frame - 2,
    fps,
    from: 0.88,
    to: 1,
    config: { damping: 22, stiffness: 75 },
  });
  const cardOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = frame < exitStart ? cardOpacity : exitOpacity;

  const taglineOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [10, 34], [0, 80], {
    extrapolateRight: "clamp",
  });

  const glowPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [0.6, 1.0]
  );

  const renderStat = (value: string, label: string, delay: number) => {
    const valSpring = spring({
      frame: frame - delay,
      fps,
      from: 0,
      to: 1,
      config: { damping: 14, stiffness: 110 },
    });
    const valScale = interpolate(valSpring, [0, 1], [0.3, 1]);
    const valOpacity = interpolate(frame, [delay, delay + 14], [0, 1], {
      extrapolateRight: "clamp",
    });
    const labelOpacity = interpolate(
      frame,
      [delay + 12, delay + 26],
      [0, 1],
      { extrapolateRight: "clamp" }
    );
    const labelY = interpolate(frame, [delay + 12, delay + 28], [18, 0], {
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 40px",
        }}
      >
        <div
          style={{
            fontSize: 140,
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: -3,
            color: "white",
            opacity: valOpacity,
            transform: `scale(${valScale})`,
            textShadow: `0 0 ${70 * glowPulse}px ${accentColor}88`,
            marginBottom: 24,
          }}
        >
          {value}
        </div>
        <p
          style={{
            fontSize: 32,
            fontWeight: 500,
            color: "rgba(255,255,255,0.72)",
            margin: 0,
            textAlign: "center",
            opacity: labelOpacity,
            transform: `translateY(${labelY}px)`,
          }}
        >
          {label}
        </p>
      </div>
    );
  };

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
        <AbsoluteFill style={{ background: `rgba(0,0,0,${overlayOpacity})` }} />
      )}

      <div
        style={{
          position: "relative",
          backdropFilter: "blur(40px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 48,
          padding: "70px 100px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          minWidth: 1000,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
        {tagline && (
          <p
            style={{
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: accentColor,
              marginBottom: 16,
              textAlign: "center",
              opacity: taglineOpacity,
            }}
          >
            {tagline}
          </p>
        )}

        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            margin: "0 auto 20px",
            boxShadow: `0 0 18px ${accentColor}88`,
          }}
        />

        {/* divider layout */}
        <div style={{ display: "flex", alignItems: "stretch" }}>
          {renderStat(leftValue, leftLabel, 14)}

          {/* vertical divider */}
          <div
            style={{
              width: 1,
              background: "rgba(255,255,255,0.15)",
              alignSelf: "stretch",
              margin: "20px 0",
            }}
          />

          {renderStat(rightValue, rightLabel, 28)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
