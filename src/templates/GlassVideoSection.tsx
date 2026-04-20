import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  OffthreadVideo,
  staticFile,
} from "remotion";

export interface GlassVideoSectionProps {
  video: string;
  title?: string;
  subtitle?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const GlassVideoSection = ({
  video,
  title,
  subtitle,
  accentColor = "#3b82f6",
  durationInFrames,
}: GlassVideoSectionProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = durationInFrames ?? fps * 6;

  // subtle zoom on video
  const scaleBg = interpolate(frame, [0, totalFrames], [1.05, 1.12]);

  // entrance
  const entrance = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  // exit
  const exit = spring({
    frame: frame - (totalFrames - 20),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const scale = interpolate(exit, [0, 1], [entrance, 0.9]);

  const translateY =
    interpolate(entrance, [0, 1], [80, 0]) +
    interpolate(exit, [0, 1], [0, -80]);

  const opacity = entrance * (1 - exit);

  return (
    <AbsoluteFill>
      {/* video background */}
      <AbsoluteFill
        style={{
          overflow: "hidden",
        }}
      >
        <OffthreadVideo
          src={staticFile(video)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scaleBg})`,
          }}
        />
      </AbsoluteFill>

      {/* dark overlay for readability */}
      <AbsoluteFill
        style={{
          background: "rgba(0,0,0,0.35)",
        }}
      />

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
            backdropFilter: "blur(25px)",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 32,

            padding: "60px 90px",

            textAlign: "center",

            boxShadow: "0 40px 120px rgba(0,0,0,0.6)",

            transform: `scale(${scale}) translateY(${translateY}px)`,
            opacity,
          }}
        >
          {title && (
            <div
              style={{
                fontSize: 60,
                fontWeight: 900,
                color: "white",
                marginBottom: 20,
                letterSpacing: "-1px",
              }}
            >
              {title}
            </div>
          )}

          {subtitle && (
            <div
              style={{
                fontSize: 28,
                color: "#d1d5db",
                maxWidth: 700,
                lineHeight: 1.4,
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
