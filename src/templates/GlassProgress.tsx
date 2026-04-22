import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassProgressItem {
  /** Bar label e.g. "Training Complete" */
  label: string;
  /** 0–100 */
  value: number;
  /** Optional override color for this specific bar */
  color?: string;
}

export interface GlassProgressProps {
  title: string;
  /** 1–5 progress bars */
  items: GlassProgressItem[];
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassProgress = ({
  title,
  items,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#6366f1",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassProgressProps) => {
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
  const lineWidth = interpolate(frame, [10, 34], [0, 80], {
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
        <AbsoluteFill style={{ background: `rgba(0,0,0,${overlayOpacity})` }} />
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
          minWidth: 1050,
          maxWidth: 1500,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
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

        <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
          {items.map((item, index) => {
            const delay = 18 + index * 10;
            const barSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 22, stiffness: 60 },
            });
            const barWidth = interpolate(barSpring, [0, 1], [0, item.value]);
            const rowOpacity = interpolate(
              frame,
              [delay, delay + 14],
              [0, 1],
              { extrapolateRight: "clamp" }
            );
            const barColor = item.color ?? accentColor;

            return (
              <div key={index} style={{ opacity: rowOpacity }}>
                {/* label + value row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.85)",
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: barColor,
                    }}
                  >
                    {item.value}%
                  </span>
                </div>

                {/* track */}
                <div
                  style={{
                    width: "100%",
                    height: 18,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.1)",
                    overflow: "hidden",
                  }}
                >
                  {/* fill */}
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: "100%",
                      borderRadius: 12,
                      background: barColor,
                      boxShadow: `0 0 20px ${barColor}88`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
