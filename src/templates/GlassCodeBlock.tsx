import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface GlassCodeBlockProps {
  title: string;
  code: string;
  language?: string;
  background?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const GlassCodeBlock = ({
  title,
  code,
  language = "typescript",
  background,
  accentColor = "#22c55e",
  durationInFrames,
}: GlassCodeBlockProps) => {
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
    frame: frame - (totalFrames - 20),
    fps,
    config: {
      damping: 20,
      stiffness: 90,
    },
  });

  // combined motion
  const scale = interpolate(exit, [0, 1], [entrance, 0.85]);

  const translateY =
    interpolate(entrance, [0, 1], [60, 0]) +
    interpolate(exit, [0, 1], [0, -60]);

  const opacity = entrance * (1 - exit);

  // typing should finish 2 seconds early
  const typingEndFrame = totalFrames - fps * 2;

  const progress = interpolate(frame, [10, typingEndFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const visibleLength = Math.floor(code.length * progress);
  const visibleCode = code.slice(0, visibleLength);

  // blinking cursor
  const cursorOpacity = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.2, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#080b12", overflow: "hidden" }}>
      {/* background */}
      {isAnimatedBg(background) ? (
        <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `scale(${bgScale})`,
            filter: "brightness(0.35) blur(8px)",
          }}
        />
      )}

      {/* content */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 1000,
            borderRadius: 30,
            padding: 50,
            backdropFilter: "blur(40px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            boxShadow: "0 80px 140px rgba(0,0,0,0.65)",

            transform: `scale(${scale}) translateY(${translateY}px)`,
            opacity,
          }}
        >
          {/* title */}
          <div
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: "white",
              marginBottom: 24,
              letterSpacing: "-0.5px",
            }}
          >
            {title}
          </div>

          {/* code window */}
          <div
            style={{
              background: "rgba(0,0,0,0.45)",
              borderRadius: 18,
              padding: 28,
              border: "1px solid rgba(255,255,255,0.08)",
              fontFamily: "monospace",
              fontSize: 20,
              lineHeight: 1.7,
              color: "#d1d5db",
              position: "relative",
            }}
          >
            {/* fake mac window dots */}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: "#ff5f56",
                }}
              />

              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: "#ffbd2e",
                }}
              />

              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: "#27c93f",
                }}
              />
            </div>

            {/* language badge */}
            <div
              style={{
                position: "absolute",
                top: 18,
                right: 22,
                fontSize: 14,
                color: accentColor,
                opacity: 0.85,
                fontWeight: 600,
                letterSpacing: "0.5px",
              }}
            >
              {language}
            </div>

            <pre
              style={{
                margin: 0,
                whiteSpace: "pre-wrap",
              }}
            >
              <code>
                {visibleCode}
                <span style={{ opacity: cursorOpacity }}>|</span>
              </code>
            </pre>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
