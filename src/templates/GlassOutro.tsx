import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  staticFile,
  OffthreadVideo,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface GlassOutroProps {
  title: string;
  subtitle?: string;
  logo?: string;
  background?: string;
  backgroundVideo?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const GlassOutro = ({
  title,

  subtitle = "Subscribe for more content",

  logo = "logos/logo.png",

  background,

  backgroundVideo,

  accentColor = "#00e0ff",

  durationInFrames,
}: GlassOutroProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = durationInFrames ?? fps * 6;

  // background motion
  const bgScale = interpolate(frame, [0, totalFrames], [1.05, 1.12]);

  // entrance animation
  const entrance = spring({
    frame: frame - 5,
    fps,
    config: {
      damping: 18,
      stiffness: 80,
    },
  });

  // exit animation
  const exit = spring({
    frame: frame - (totalFrames - 25),
    fps,
    config: {
      damping: 20,
      stiffness: 90,
    },
  });

  const opacity = entrance * (1 - exit);

  const translateY =
    interpolate(entrance, [0, 1], [60, 0]) +
    interpolate(exit, [0, 1], [0, -40]);

  const scale = interpolate(entrance, [0, 1], [0.96, 1]) - exit * 0.04;

  // floating logo motion
  const floatY = Math.sin(frame * 0.05) * 8;

  const glow = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.4, 1]);

  return (
    <AbsoluteFill>
      {/* animated background */}
      <AbsoluteFill
        style={{
          overflow: "hidden",
          transform: `scale(${bgScale})`,
          filter: "brightness(0.7) blur(6px)",
        }}
      >
        {backgroundVideo ? (
          <OffthreadVideo
            src={staticFile(backgroundVideo)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : isAnimatedBg(background) ? (
          <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
        ) : (
          <AbsoluteFill
            style={{
              backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
              background: background ? undefined : "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
      </AbsoluteFill>

      {/* glass container */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backdropFilter: "blur(48px) saturate(180%)",

            background: "rgba(255,255,255,0.09)",

            border: `1px solid rgba(255,255,255,0.22)`,

            borderRadius: 52,

            padding: "110px 180px",

            textAlign: "center",

            boxShadow: `
              0 80px 200px rgba(0,0,0,0.65),
              0 0 0 1px rgba(255,255,255,0.06),
              inset 0 1px 0 rgba(255,255,255,0.18)
            `,

            transform: `
              scale(${scale})
              translateY(${translateY}px)
            `,

            opacity,
          }}
        >
          {/* LOGO */}
          <img
            src={staticFile(logo)}
            style={{
              width: 200,

              marginBottom: 44,

              transform: `
                translateY(${floatY}px)
                scale(${1 + glow * 0.03})
              `,

              filter: `
                drop-shadow(0 0 25px ${accentColor})
              `,
            }}
          />

          {/* title */}
          <div
            style={{
              fontSize: 84,

              fontWeight: 900,

              color: "white",

              marginBottom: 28,

              letterSpacing: "-2px",

              textShadow: "0 2px 40px rgba(255,255,255,0.15)",
            }}
          >
            {title}
          </div>

          {/* subtitle */}
          <div
            style={{
              fontSize: 34,

              color: "rgba(255,255,255,0.7)",

              marginBottom: 40,

              letterSpacing: "0.5px",
            }}
          >
            {subtitle}
          </div>

          {/* accent line */}
          <div
            style={{
              width: 160,

              height: 4,

              margin: "0 auto",

              borderRadius: 999,

              background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,

              boxShadow: `0 0 20px ${accentColor}`,

              opacity: glow,
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
