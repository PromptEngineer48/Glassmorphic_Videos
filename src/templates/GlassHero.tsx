import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassHeroProps {
  /** Main headline */
  title: string;
  /** Supporting line below the title */
  subtitle?: string;
  /** Small eyebrow label above the title */
  tagline?: string;
  /** Background image URL — falls back to gradient when omitted */
  background?: string;
  /** Gradient used when no background image is provided (CSS value) */
  backgroundGradient?: string;
  /** Hex or CSS color applied to tagline and accent line, e.g. "#a78bfa" */
  accentColor?: string;
  /** 0–1 darkness of the image overlay (default 0.45) */
  overlayOpacity?: number;
  /** "left" | "center" | "right" (default "center") */
  textAlign?: "left" | "center" | "right";
  /** Scene duration in seconds — passed automatically by Video.tsx */
  durationInFrames?: number;
}

export const GlassHero = ({
  title,
  subtitle,
  tagline,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#a78bfa",
  overlayOpacity = 0.45,
  textAlign = "center",
  durationInFrames,
}: GlassHeroProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 5;

  // ── entrance ──────────────────────────────────────────────
  const cardScale = spring({
    frame,
    fps,
    from: 0.88,
    to: 1,
    config: { damping: 22, stiffness: 80 },
  });
  const cardOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [0, 28], [30, 0], {
    extrapolateRight: "clamp",
  });
  const taglineOpacity = interpolate(frame, [6, 24], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [10, 38], [40, 0], {
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [10, 32], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleY = interpolate(frame, [20, 46], [30, 0], {
    extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const accentLineWidth = interpolate(frame, [14, 42], [0, 80], {
    extrapolateRight: "clamp",
  });

  // ── exit ──────────────────────────────────────────────────
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const masterOpacity = frame < exitStart ? cardOpacity : exitOpacity;

  return (
    <AbsoluteFill
      style={{
        background: (background && !isAnimatedBg(background)) ? undefined : backgroundGradient,
        backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* dark overlay over background image */}
      {isAnimatedBg(background) && (
        <AnimatedBackground preset={background as any} accentColor={accentColor} />
      )}
      {background && !isAnimatedBg(background) && (
        <AbsoluteFill style={{ background: `rgba(0,0,0,${overlayOpacity})` }} />
      )}

      {/* glass card */}
      <div
        style={{
          position: "relative",
          backdropFilter: "blur(36px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.16)",
          borderRadius: 44,
          padding: "140px 120px",
          boxShadow:
            "0 32px 96px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.12)",
          transform: `scale(${cardScale})`,
          opacity: masterOpacity,
          textAlign,
          minWidth: 900,
          maxWidth: 1400,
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
              marginBottom: 20,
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
            width: accentLineWidth,
            height: 3,
            borderRadius: 2,
            background: accentColor,
            marginBottom: 28,
            ...(textAlign === "center" ? { margin: "0 auto 28px" } : {}),
            ...(textAlign === "right"
              ? { marginLeft: "auto", marginBottom: 28 }
              : {}),
          }}
        />

        {/* title */}
        <h1
          style={{
            fontSize: 122,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.05,
            letterSpacing: -2,
            marginBottom: 22,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h1>

        {/* subtitle */}
        {subtitle && (
          <p
            style={{
              fontSize: 50,
              fontWeight: 400,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.45,
              opacity: subtitleOpacity,
              transform: `translateY(${subtitleY}px)`,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
