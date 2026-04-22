import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassComparisonSide {
  /** Panel heading e.g. "Before" or "Without AI" */
  label: string;
  /** Bullet points or short lines */
  points: string[];
  /** Optional emoji icon for the heading */
  icon?: string;
}

export interface GlassComparisonProps {
  title: string;
  left: GlassComparisonSide;
  right: GlassComparisonSide;
  /** Color for the right (positive/winner) panel — left uses a muted tone */
  accentColor?: string;
  background?: string;
  backgroundGradient?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassComparison = ({
  title,
  left,
  right,
  accentColor = "#22c55e",
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassComparisonProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 9;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.05]);

  const wrapOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = frame < exitStart ? wrapOpacity : exitOpacity;

  const titleOpacity = interpolate(frame, [6, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [6, 26], [22, 0], {
    extrapolateRight: "clamp",
  });

  const renderPanel = (
    side: GlassComparisonSide,
    delay: number,
    isRight: boolean
  ) => {
    const panelSpring = spring({
      frame: frame - delay,
      fps,
      config: { damping: 22, stiffness: 75 },
    });
    const panelOpacity = interpolate(frame, [delay, delay + 16], [0, 1], {
      extrapolateRight: "clamp",
    });
    const panelX = interpolate(panelSpring, [0, 1], [isRight ? 60 : -60, 0]);
    const color = isRight ? accentColor : "#94a3b8";

    return (
      <div
        style={{
          flex: 1,
          backdropFilter: "blur(32px) saturate(160%)",
          background: isRight
            ? `${accentColor}14`
            : "rgba(255,255,255,0.05)",
          border: `1px solid ${isRight ? `${accentColor}44` : "rgba(255,255,255,0.12)"}`,
          borderRadius: 36,
          padding: "56px 60px",
          boxShadow: isRight
            ? `0 20px 60px ${accentColor}22, 0 0 0 1px ${accentColor}22`
            : "0 20px 60px rgba(0,0,0,0.2)",
          opacity: panelOpacity,
          transform: `translateX(${panelX}px)`,
        }}
      >
        {/* panel header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 20,
          }}
        >
          {side.icon && (
            <span style={{ fontSize: 34 }}>{side.icon}</span>
          )}
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color,
              letterSpacing: 0.5,
            }}
          >
            {side.label}
          </span>
        </div>

        {/* accent line */}
        <div
          style={{
            width: 40,
            height: 3,
            borderRadius: 2,
            background: color,
            marginBottom: 30,
            boxShadow: `0 0 12px ${color}88`,
          }}
        />

        {/* points */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {side.points.map((point, i) => (
            <div
              key={i}
              style={{ display: "flex", alignItems: "flex-start", gap: 16 }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: color,
                  marginTop: 11,
                  flexShrink: 0,
                  boxShadow: `0 0 8px ${color}`,
                }}
              />
              <p
                style={{
                  fontSize: 28,
                  fontWeight: 400,
                  color: "rgba(255,255,255,0.80)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {point}
              </p>
            </div>
          ))}
        </div>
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
          opacity: masterOpacity,
          minWidth: 1200,
          maxWidth: 1700,
          padding: "0 60px",
        }}
      >
        {/* title */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "white",
            letterSpacing: -1,
            marginBottom: 40,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            textAlign: "center",
          }}
        >
          {title}
        </div>

        {/* panels */}
        <div style={{ display: "flex", gap: 36, alignItems: "stretch" }}>
          {renderPanel(left, 14, false)}

          {/* VS divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                backdropFilter: "blur(20px)",
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 800,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              VS
            </div>
          </div>

          {renderPanel(right, 24, true)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
