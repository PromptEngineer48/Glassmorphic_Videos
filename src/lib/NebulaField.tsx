import { useCurrentFrame, useVideoConfig } from "remotion";

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

// Star cluster data built deterministically
function buildStars(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    x: sr(i * 7.1),
    y: sr(i * 13.3),
    r: 0.4 + sr(i * 3.7) * 2.2,
    twinkleSpeed: 0.02 + sr(i * 5.9) * 0.05,
    twinklePhase: sr(i * 11.1) * Math.PI * 2,
    brightness: 0.2 + sr(i * 17.3) * 0.8,
    color: i % 7 === 0 ? "#fbbf24" : i % 5 === 0 ? "#93c5fd" : i % 9 === 0 ? "#f9a8d4" : "white",
  }));
}

const STARS = buildStars(200);

// Dust cloud / nebula blobs
const CLOUDS = [
  { x: 0.2, y: 0.3, rx: 0.35, ry: 0.25, color: "#4c1d95", opacity: 0.35, driftX: 0.012, driftY: 0.008 },
  { x: 0.75, y: 0.6, rx: 0.28, ry: 0.32, color: "#1e3a5f", opacity: 0.3, driftX: -0.009, driftY: 0.011 },
  { x: 0.5, y: 0.15, rx: 0.42, ry: 0.18, color: "#831843", opacity: 0.22, driftX: 0.006, driftY: -0.007 },
  { x: 0.85, y: 0.2, rx: 0.2, ry: 0.22, color: "#065f46", opacity: 0.2, driftX: -0.01, driftY: 0.006 },
  { x: 0.1, y: 0.75, rx: 0.24, ry: 0.2, color: "#6b21a8", opacity: 0.25, driftX: 0.008, driftY: -0.005 },
];

export const NebulaField: React.FC<{ accentColor?: string }> = ({
  accentColor = "#a78bfa",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame * 0.006;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 30% 40%, #090015 0%, #030008 50%, #000 100%)",
        overflow: "hidden",
      }}
    >
      {/* nebula dust clouds — heavy blur */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "blur(90px)" }}
      >
        <defs>
          {CLOUDS.map((c, i) => (
            <radialGradient key={i} id={`neb-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={c.color} stopOpacity={c.opacity * 1.8} />
              <stop offset="50%" stopColor={c.color} stopOpacity={c.opacity * 0.6} />
              <stop offset="100%" stopColor={c.color} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        {CLOUDS.map((c, i) => {
          const cx = (c.x + Math.sin(t * c.driftX * 10 + i) * 0.05) * width;
          const cy = (c.y + Math.cos(t * c.driftY * 10 + i) * 0.04) * height;
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={c.rx * width}
              ry={c.ry * height}
              fill={`url(#neb-${i})`}
            />
          );
        })}
      </svg>

      {/* medium blur — filament wisps */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "blur(20px)" }}
      >
        {Array.from({ length: 8 }, (_, i) => {
          const x1 = sr(i * 3.1) * width;
          const y1 = sr(i * 7.3) * height;
          const x2 = x1 + (sr(i * 5.7) - 0.5) * width * 0.4;
          const y2 = y1 + (sr(i * 11.3) - 0.5) * height * 0.3;
          const drift = Math.sin(t * 0.3 + i) * 20;
          return (
            <line
              key={i}
              x1={x1 + drift}
              y1={y1}
              x2={x2 - drift}
              y2={y2}
              stroke={i % 2 === 0 ? accentColor : "#818cf8"}
              strokeWidth={80 + sr(i * 9) * 120}
              strokeOpacity={0.06 + sr(i * 13) * 0.06}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* accent color glow at center */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: width * 0.5,
          height: height * 0.5,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${accentColor}14 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      {/* star field */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {STARS.map((s, i) => {
          const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(frame * s.twinkleSpeed + s.twinklePhase));
          return (
            <circle
              key={i}
              cx={s.x * width}
              cy={s.y * height}
              r={s.r * (0.8 + 0.2 * twinkle)}
              fill={s.color}
              opacity={s.brightness * twinkle}
            />
          );
        })}
      </svg>

      {/* bright star clusters — a few larger ones */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, filter: "blur(1px)" }}>
        {Array.from({ length: 12 }, (_, i) => {
          const cx = sr(i * 23.1) * width;
          const cy = sr(i * 17.7) * height;
          const pulse = 0.5 + 0.5 * Math.sin(frame * 0.025 + i * 1.2);
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={1.5 + sr(i * 7) * 2.5}
              fill={i % 3 === 0 ? accentColor : "white"}
              opacity={0.4 + 0.4 * pulse}
            />
          );
        })}
      </svg>
    </div>
  );
};
