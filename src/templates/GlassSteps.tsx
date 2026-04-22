import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassStepsProps {
  title: string;
  /** Array of step strings — max 5 recommended */
  steps: string[];
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassSteps = ({
  title,
  steps,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#22c55e",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassStepsProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 8;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.05]);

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

  const titleOpacity = interpolate(frame, [6, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [6, 26], [22, 0], {
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [10, 36], [0, 80], {
    extrapolateRight: "clamp",
  });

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

      <div
        style={{
          position: "relative",
          backdropFilter: "blur(40px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 48,
          padding: "80px 110px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          minWidth: 1000,
          maxWidth: 1500,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
        {/* title */}
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            color: "white",
            letterSpacing: -1,
            marginBottom: 16,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </div>

        {/* accent line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            marginBottom: 52,
            boxShadow: `0 0 18px ${accentColor}88`,
          }}
        />

        {/* steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {steps.map((step, index) => {
            const delay = 18 + index * 9;
            const itemSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 22, stiffness: 90 },
            });
            const itemOpacity = interpolate(
              frame,
              [delay, delay + 14],
              [0, 1],
              { extrapolateRight: "clamp" }
            );
            const itemX = interpolate(itemSpring, [0, 1], [-50, 0]);

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 36,
                  opacity: itemOpacity,
                  transform: `translateX(${itemX}px)`,
                }}
              >
                {/* step number circle */}
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: accentColor,
                    boxShadow: `0 0 24px ${accentColor}99`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: 28,
                    fontWeight: 900,
                    color: "white",
                  }}
                >
                  {index + 1}
                </div>

                {/* step text */}
                <p
                  style={{
                    fontSize: 32,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.85)",
                    lineHeight: 1.45,
                    margin: 0,
                  }}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
