import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassQuoteProps {
  /** The quote text — no need to add surrounding quotes */
  quote: string;
  /** Author name e.g. "Sam Altman" */
  author: string;
  /** Author role or source e.g. "CEO, OpenAI" or "via Twitter" */
  role?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassQuote = ({
  quote,
  author,
  role,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#f59e0b",
  overlayOpacity = 0.55,
  durationInFrames,
}: GlassQuoteProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 7;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.06]);

  // card entrance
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

  // exit
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = frame < exitStart ? cardOpacity : exitOpacity;

  // opening quote mark drops in
  const quoteMarkScale = spring({
    frame: frame - 4,
    fps,
    from: 0,
    to: 1,
    config: { damping: 16, stiffness: 100 },
  });

  // quote text fades up word-by-word feel (single block stagger)
  const quoteOpacity = interpolate(frame, [14, 36], [0, 1], {
    extrapolateRight: "clamp",
  });
  const quoteY = interpolate(frame, [14, 38], [32, 0], {
    extrapolateRight: "clamp",
  });

  // accent line grows
  const lineWidth = interpolate(frame, [12, 38], [0, 100], {
    extrapolateRight: "clamp",
  });

  // author slides up
  const authorOpacity = interpolate(frame, [34, 50], [0, 1], {
    extrapolateRight: "clamp",
  });
  const authorY = interpolate(frame, [34, 52], [20, 0], {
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
          padding: "90px 120px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          maxWidth: 1400,
          minWidth: 900,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
        {/* big opening quote mark */}
        <div
          style={{
            fontSize: 200,
            lineHeight: 0.6,
            fontWeight: 900,
            color: accentColor,
            opacity: 0.4,
            marginBottom: 20,
            transform: `scale(${quoteMarkScale})`,
            transformOrigin: "left center",
            display: "block",
          }}
        >
          "
        </div>

        {/* quote text */}
        <p
          style={{
            fontSize: 56,
            fontWeight: 500,
            color: "white",
            lineHeight: 1.5,
            letterSpacing: 0.2,
            margin: "0 0 52px 0",
            opacity: quoteOpacity,
            transform: `translateY(${quoteY}px)`,
          }}
        >
          {quote}
        </p>

        {/* accent line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            marginBottom: 32,
            boxShadow: `0 0 18px ${accentColor}88`,
          }}
        />

        {/* author */}
        <div
          style={{
            opacity: authorOpacity,
            transform: `translateY(${authorY}px)`,
          }}
        >
          <p
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "white",
              margin: "0 0 8px 0",
            }}
          >
            {author}
          </p>
          {role && (
            <p
              style={{
                fontSize: 26,
                fontWeight: 400,
                color: "rgba(255,255,255,0.55)",
                margin: 0,
              }}
            >
              {role}
            </p>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
