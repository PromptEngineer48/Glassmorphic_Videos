import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassTimelineItem {
  /** Year, step number, or short label e.g. "2021" or "Step 1" */
  label: string;
  /** Description text for this milestone */
  text: string;
  /** Optional icon emoji or short symbol e.g. "🚀" */
  icon?: string;
}

export interface GlassTimelineProps {
  title: string;
  items: GlassTimelineItem[];
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassTimeline = ({
  title,
  items,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#a78bfa",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassTimelineProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 8;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.05]);

  // card entrance
  const cardEntrance = spring({
    frame: frame - 4,
    fps,
    config: { damping: 22, stiffness: 75 },
  });
  const cardOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // exit fade
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const masterOpacity = frame < exitStart ? cardOpacity : exitOpacity;
  const cardTranslateY = interpolate(cardEntrance, [0, 1], [60, 0]);

  // title stagger
  const titleOpacity = interpolate(frame, [4, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [4, 28], [24, 0], {
    extrapolateRight: "clamp",
  });

  // accent line grows in
  const accentLineWidth = interpolate(frame, [10, 36], [0, 72], {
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
      {/* overlay */}
      {isAnimatedBg(background) && (
        <AnimatedBackground preset={background as any} accentColor={accentColor} />
      )}
      {background && !isAnimatedBg(background) && (
        <AbsoluteFill
          style={{ background: `rgba(0,0,0,${overlayOpacity})` }}
        />
      )}

      {/* outer glass card */}
      <div
        style={{
          position: "relative",
          backdropFilter: "blur(40px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 44,
          padding: "80px 100px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          minWidth: 1100,
          maxWidth: 1500,
          opacity: masterOpacity,
          transform: `translateY(${cardTranslateY}px)`,
        }}
      >
        {/* title */}
        <div
          style={{
            fontSize: 56,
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
            width: accentLineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            marginBottom: 52,
            boxShadow: `0 0 18px ${accentColor}88`,
          }}
        />

        {/* timeline items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {items.map((item, index) => {
            const itemDelay = 20 + index * 10;

            const itemSpring = spring({
              frame: frame - itemDelay,
              fps,
              config: { damping: 22, stiffness: 90 },
            });

            const itemOpacity = interpolate(
              frame,
              [itemDelay, itemDelay + 16],
              [0, 1],
              { extrapolateRight: "clamp" }
            );
            const itemX = interpolate(itemSpring, [0, 1], [-60, 0]);

            const isLast = index === items.length - 1;

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "stretch",
                  opacity: itemOpacity,
                  transform: `translateX(${itemX}px)`,
                }}
              >
                {/* left column: dot + connector line */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginRight: 36,
                    minWidth: 28,
                  }}
                >
                  {/* dot */}
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: accentColor,
                      boxShadow: `0 0 16px ${accentColor}cc`,
                      flexShrink: 0,
                      marginTop: 6,
                    }}
                  />
                  {/* connector line */}
                  {!isLast && (
                    <div
                      style={{
                        flex: 1,
                        width: 2,
                        background: `linear-gradient(to bottom, ${accentColor}88, transparent)`,
                        marginTop: 6,
                        minHeight: 32,
                      }}
                    />
                  )}
                </div>

                {/* right column: content */}
                <div
                  style={{
                    flex: 1,
                    paddingBottom: isLast ? 0 : 40,
                  }}
                >
                  {/* row: icon + label */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginBottom: 10,
                    }}
                  >
                    {item.icon && (
                      <span style={{ fontSize: 26 }}>{item.icon}</span>
                    )}
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: accentColor,
                        letterSpacing: 1,
                        textTransform: "uppercase",
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* text */}
                  <p
                    style={{
                      fontSize: 30,
                      fontWeight: 400,
                      color: "rgba(255,255,255,0.82)",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
