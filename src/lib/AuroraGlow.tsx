import { useCurrentFrame, useVideoConfig } from "remotion";

export const AuroraGlow: React.FC<{ accentColor?: string }> = ({
  accentColor = "#22d3ee",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const t = frame * 0.012;

  // Three large slow-moving aurora blobs
  const blobs = [
    {
      cx: width * (0.3 + 0.18 * Math.sin(t * 0.7)),
      cy: height * (0.4 + 0.12 * Math.cos(t * 0.5)),
      rx: width * (0.45 + 0.08 * Math.sin(t * 0.3)),
      ry: height * (0.3 + 0.06 * Math.cos(t * 0.4)),
      color: accentColor,
      opacity: 0.22 + 0.06 * Math.sin(t * 0.6),
    },
    {
      cx: width * (0.7 + 0.14 * Math.cos(t * 0.4)),
      cy: height * (0.55 + 0.15 * Math.sin(t * 0.6)),
      rx: width * (0.38 + 0.07 * Math.cos(t * 0.5)),
      ry: height * (0.28 + 0.05 * Math.sin(t * 0.3)),
      color: "#818cf8",
      opacity: 0.18 + 0.05 * Math.cos(t * 0.4),
    },
    {
      cx: width * (0.5 + 0.2 * Math.sin(t * 0.35 + 1)),
      cy: height * (0.3 + 0.1 * Math.cos(t * 0.45 + 2)),
      rx: width * (0.32 + 0.06 * Math.sin(t * 0.6)),
      ry: height * (0.22 + 0.05 * Math.cos(t * 0.35)),
      color: "#f472b6",
      opacity: 0.14 + 0.04 * Math.sin(t * 0.5),
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #020617 0%, #0a0a1a 50%, #020617 100%)",
        overflow: "hidden",
      }}
    >
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "blur(80px)" }}
      >
        <defs>
          {blobs.map((b, i) => (
            <radialGradient key={i} id={`aurora-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={b.color} stopOpacity={b.opacity * 2} />
              <stop offset="100%" stopColor={b.color} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        {blobs.map((b, i) => (
          <ellipse
            key={i}
            cx={b.cx}
            cy={b.cy}
            rx={b.rx}
            ry={b.ry}
            fill={`url(#aurora-${i})`}
          />
        ))}
      </svg>

      {/* sharp star layer on top */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 80 }, (_, i) => {
          const sx = (Math.sin(i * 7.3) * 0.5 + 0.5) * width;
          const sy = (Math.sin(i * 13.7) * 0.5 + 0.5) * height;
          const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(frame * 0.04 + i * 0.8));
          return (
            <circle key={i} cx={sx} cy={sy} r={0.8 + (i % 3) * 0.5} fill="white" opacity={twinkle * 0.6} />
          );
        })}
      </svg>
    </div>
  );
};
