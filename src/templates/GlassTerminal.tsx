import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassTerminalProps {
  /** Heading above the terminal window */
  title: string;
  /** Lines to type out — each string is one terminal line */
  lines: string[];
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassTerminal = ({
  title,
  lines,
  background,
  backgroundGradient = "linear-gradient(135deg, #0a0a0f, #111827, #0a0a0f)",
  accentColor = "#22c55e",
  overlayOpacity = 0.6,
  durationInFrames,
}: GlassTerminalProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 8;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.04]);

  const cardSpring = spring({
    frame: frame - 2,
    fps,
    from: 0.9,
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

  const titleOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateRight: "clamp",
  });

  // each line types in staggered
  const framesPerLine = Math.max(
    8,
    Math.floor((totalFrames - 30) / lines.length)
  );

  // cursor blink
  const cursorVisible = Math.floor(frame / 18) % 2 === 0;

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
          minWidth: 1100,
          maxWidth: 1600,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
        {/* title */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "rgba(255,255,255,0.85)",
            marginBottom: 20,
            opacity: titleOpacity,
            letterSpacing: -0.5,
          }}
        >
          {title}
        </div>

        {/* terminal window */}
        <div
          style={{
            backdropFilter: "blur(40px) saturate(160%)",
            background: "rgba(0,0,0,0.72)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow:
              "0 40px 100px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "16px 24px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.04)",
            }}
          >
            {["#ff5f57", "#ffbd2e", "#28c940"].map((c) => (
              <div
                key={c}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: c,
                }}
              />
            ))}
            <span
              style={{
                marginLeft: 16,
                fontSize: 18,
                color: "rgba(255,255,255,0.4)",
                fontFamily: "monospace",
              }}
            >
              bash
            </span>
          </div>

          {/* lines */}
          <div
            style={{
              padding: "36px 44px",
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: 28,
              lineHeight: 1.8,
              minHeight: 200,
            }}
          >
            {lines.map((line, index) => {
              const lineStart = 16 + index * framesPerLine;
              const lineEnd = lineStart + framesPerLine;

              if (frame < lineStart) return null;

              // how many characters to show (typing effect)
              const charsVisible = Math.floor(
                interpolate(frame, [lineStart, lineEnd], [0, line.length], {
                  extrapolateRight: "clamp",
                })
              );

              const isCurrentLine = frame >= lineStart && frame < lineStart + framesPerLine + 4;
              const displayText = line.slice(0, charsVisible);

              return (
                <div key={index} style={{ display: "flex" }}>
                  <span style={{ color: accentColor, marginRight: 12 }}>$</span>
                  <span style={{ color: "rgba(255,255,255,0.9)" }}>
                    {displayText}
                  </span>
                  {isCurrentLine && cursorVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 14,
                        height: 28,
                        background: accentColor,
                        marginLeft: 2,
                        verticalAlign: "middle",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
