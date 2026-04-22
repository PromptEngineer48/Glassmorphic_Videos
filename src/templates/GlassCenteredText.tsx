import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassCenteredTextProps {
  /** Large central headline */
  title: string;
  /** Supporting paragraph below the title */
  text?: string;
  /** Small eyebrow label above the title */
  tagline?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  /** "left" | "center" | "right" */
  textAlign?: "left" | "center" | "right";
  durationInFrames?: number;
}

export const GlassCenteredText = ({
  title,
  text,
  tagline,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#a78bfa",
  overlayOpacity = 0.5,
  textAlign = "center",
  durationInFrames,
}: GlassCenteredTextProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 6;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.06]);

  const cardSpring = spring({
    frame: frame - 2,
    fps,
    from: 0.9,
    to: 1,
    config: { damping: 22, stiffness: 80 },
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
  const taglineY = interpolate(frame, [6, 24], [18, 0], {
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [10, 34], [0, 80], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [14, 34], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [14, 36], [36, 0], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [26, 44], [0, 1], {
    extrapolateRight: "clamp",
  });
  const textY = interpolate(frame, [26, 46], [24, 0], {
    extrapolateRight: "clamp",
  });

  const centerStyle =
    textAlign === "center" ? { margin: "0 auto" } : {};
  const rightStyle =
    textAlign === "right" ? { marginLeft: "auto" } : {};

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
          padding: "110px 140px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          maxWidth: 1400,
          minWidth: 800,
          textAlign,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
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
            marginBottom: 36,
            boxShadow: `0 0 18px ${accentColor}88`,
            ...centerStyle,
            ...rightStyle,
          }}
        />

        {/* title */}
        <h2
          style={{
            fontSize: 96,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.1,
            letterSpacing: -2,
            marginBottom: 28,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h2>

        {/* body text */}
        {text && (
          <p
            style={{
              fontSize: 42,
              fontWeight: 400,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.55,
              margin: 0,
              opacity: textOpacity,
              transform: `translateY(${textY}px)`,
            }}
          >
            {text}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
