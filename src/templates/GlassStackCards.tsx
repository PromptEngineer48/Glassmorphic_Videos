import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassStackItem {
  /** Card headline */
  title: string;
  /** Supporting detail text */
  text: string;
  /** Optional emoji or icon */
  icon?: string;
}

export interface GlassStackCardsProps {
  /** Heading above the card stack */
  heading: string;
  /** 2–4 cards recommended */
  items: GlassStackItem[];
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassStackCards = ({
  heading,
  items,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#f472b6",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassStackCardsProps) => {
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

  const headingOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: "clamp",
  });
  const headingY = interpolate(frame, [6, 24], [22, 0], {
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
          opacity: masterOpacity,
          minWidth: 1100,
          maxWidth: 1600,
          padding: "0 60px",
        }}
      >
        {/* heading */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "white",
            letterSpacing: -1,
            marginBottom: 16,
            opacity: headingOpacity,
            transform: `translateY(${headingY}px)`,
          }}
        >
          {heading}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            marginBottom: 48,
            boxShadow: `0 0 18px ${accentColor}88`,
          }}
        />

        {/* card grid — 2 columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
          }}
        >
          {items.map((item, index) => {
            const delay = 16 + index * 10;
            const cardSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 22, stiffness: 80 },
            });
            const cardOpacity = interpolate(
              frame,
              [delay, delay + 16],
              [0, 1],
              { extrapolateRight: "clamp" }
            );
            const cardY = interpolate(cardSpring, [0, 1], [40, 0]);

            return (
              <div
                key={index}
                style={{
                  backdropFilter: "blur(32px) saturate(160%)",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 32,
                  padding: "48px 52px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
                  opacity: cardOpacity,
                  transform: `translateY(${cardY}px)`,
                }}
              >
                {/* icon + title row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    marginBottom: 16,
                  }}
                >
                  {item.icon && (
                    <span style={{ fontSize: 36 }}>{item.icon}</span>
                  )}
                  <span
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* accent dot */}
                <div
                  style={{
                    width: 32,
                    height: 3,
                    borderRadius: 2,
                    background: accentColor,
                    marginBottom: 18,
                    boxShadow: `0 0 12px ${accentColor}88`,
                  }}
                />

                <p
                  style={{
                    fontSize: 26,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.70)",
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
