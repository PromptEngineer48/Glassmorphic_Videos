import { useCurrentFrame, useVideoConfig } from "remotion";

export const GridWave: React.FC<{ accentColor?: string }> = ({
  accentColor = "#22c55e",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const cols = 24;
  const rows = 14;
  const cellW = width / cols;
  const cellH = height / rows;
  const t = frame * 0.06;

  // Horizon glow orb
  const orbY = height * (0.55 + 0.04 * Math.sin(t * 0.4));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #000408 0%, #000d1a 60%, #000408 100%)",
        overflow: "hidden",
      }}
    >
      {/* horizon glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: orbY,
          transform: "translate(-50%, -50%)",
          width: width * 0.9,
          height: height * 0.35,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${accentColor}18 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />

      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {/* vertical grid lines */}
        {Array.from({ length: cols + 1 }, (_, col) => {
          const x = col * cellW;
          return (
            <line
              key={`v${col}`}
              x1={x}
              y1={0}
              x2={x}
              y2={height}
              stroke={accentColor}
              strokeWidth={0.5}
              strokeOpacity={0.12}
            />
          );
        })}

        {/* horizontal lines that wave */}
        {Array.from({ length: rows + 1 }, (_, row) => {
          const points = Array.from({ length: cols + 1 }, (_, col) => {
            const baseY = row * cellH;
            const wave = Math.sin(col * 0.5 - t + row * 0.3) * 12
              + Math.sin(col * 0.25 + t * 0.7 + row * 0.5) * 6;
            const distFromCenter = Math.abs(row / rows - 0.5) * 2;
            const dampedWave = wave * (1 - distFromCenter * 0.6);
            return `${col * cellW},${baseY + dampedWave}`;
          }).join(" ");

          const brightness = 0.08 + 0.14 * Math.max(0, 1 - Math.abs(row / rows - 0.55) * 3);

          return (
            <polyline
              key={`h${row}`}
              points={points}
              fill="none"
              stroke={accentColor}
              strokeWidth={0.7}
              strokeOpacity={brightness}
            />
          );
        })}

        {/* intersection dots that glow on wave peaks */}
        {Array.from({ length: rows + 1 }, (_, row) =>
          Array.from({ length: cols + 1 }, (_, col) => {
            const baseY = row * cellH;
            const wave = Math.sin(col * 0.5 - t + row * 0.3) * 12;
            const glow = Math.max(0, wave / 12);
            if (glow < 0.4) return null;
            return (
              <circle
                key={`d${row}-${col}`}
                cx={col * cellW}
                cy={baseY + wave}
                r={1.5}
                fill={accentColor}
                opacity={glow * 0.6}
              />
            );
          })
        )}
      </svg>
    </div>
  );
};
