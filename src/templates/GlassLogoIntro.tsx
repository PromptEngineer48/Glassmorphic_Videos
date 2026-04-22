import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassLogoIntroProps {
  /** Path relative to public/ e.g. "logos/logo.png" */
  logo: string;
  /** Optional brand name shown below the logo */
  name?: string;
  /** Optional tagline below the name */
  tagline?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassLogoIntro = ({
  logo,
  name,
  tagline,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#a78bfa",
  overlayOpacity = 0.45,
  durationInFrames,
}: GlassLogoIntroProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 6;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.06]);

  // logo pops in with a spring
  const logoSpring = spring({
    frame: frame - 6,
    fps,
    from: 0,
    to: 1,
    config: { damping: 18, stiffness: 90 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0.3, 1]);
  const logoOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  // glow ring pulses
  const glowPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 1.5),
    [-1, 1],
    [0.4, 0.9]
  );

  // name slides up
  const nameOpacity = interpolate(frame, [24, 40], [0, 1], {
    extrapolateRight: "clamp",
  });
  const nameY = interpolate(frame, [24, 42], [24, 0], {
    extrapolateRight: "clamp",
  });

  // tagline
  const taglineOpacity = interpolate(frame, [34, 50], [0, 1], {
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [34, 52], [18, 0], {
    extrapolateRight: "clamp",
  });

  // exit
  const exitStart = totalFrames - 18;
  const exitOpacity = interpolate(frame, [exitStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const masterOpacity = frame < exitStart ? 1 : exitOpacity;

  return (
    <AbsoluteFill
      style={{
        background: background ? "#000" : backgroundGradient,
        backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: `scale(${bgScale})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: masterOpacity,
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
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 0,
        }}
      >
        {/* glow ring + logo */}
        <div
          style={{
            position: "relative",
            width: 280,
            height: 280,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          {/* glow ring */}
          <div
            style={{
              position: "absolute",
              inset: -24,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${accentColor}${Math.round(glowPulse * 80).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
            }}
          />

          {/* glass circle bg */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              backdropFilter: "blur(24px) saturate(180%)",
              background: "rgba(255,255,255,0.08)",
              border: `1px solid rgba(255,255,255,0.18)`,
              boxShadow: `0 0 60px ${accentColor}44`,
            }}
          />

          <Img
            src={staticFile(logo)}
            style={{
              width: 180,
              height: 180,
              objectFit: "contain",
              position: "relative",
              opacity: logoOpacity,
              transform: `scale(${logoScale})`,
            }}
          />
        </div>

        {/* brand name */}
        {name && (
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              color: "white",
              letterSpacing: -2,
              opacity: nameOpacity,
              transform: `translateY(${nameY}px)`,
              marginBottom: 16,
            }}
          >
            {name}
          </div>
        )}

        {/* tagline */}
        {tagline && (
          <div
            style={{
              fontSize: 30,
              fontWeight: 400,
              color: "rgba(255,255,255,0.6)",
              letterSpacing: 1,
              opacity: taglineOpacity,
              transform: `translateY(${taglineY}px)`,
            }}
          >
            {tagline}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
