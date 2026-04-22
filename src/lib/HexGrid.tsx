import { useCurrentFrame, useVideoConfig } from "remotion";

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
}

export const HexGrid: React.FC<{ accentColor?: string }> = ({
  accentColor = "#06b6d4",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame * 0.04;

  const HEX_R = 38;
  const HEX_W = HEX_R * 2;
  const HEX_H = Math.sqrt(3) * HEX_R;
  const cols = Math.ceil(width / (HEX_W * 0.75)) + 2;
  const rows = Math.ceil(height / HEX_H) + 2;

  // Ripple origin — slowly drifts
  const rippleX = width * (0.5 + 0.2 * Math.sin(t * 0.15));
  const rippleY = height * (0.5 + 0.15 * Math.cos(t * 0.12));
  const ripplePhase = t * 1.5;

  const hexes: { cx: number; cy: number; glow: number; fill: number; idx: number }[] = [];

  for (let row = -1; row < rows; row++) {
    for (let col = -1; col < cols; col++) {
      const cx = col * HEX_W * 0.75 - HEX_R;
      const cy = row * HEX_H + (col % 2 === 0 ? 0 : HEX_H / 2) - HEX_H / 2;
      const dist = Math.hypot(cx - rippleX, cy - rippleY);
      const wave = Math.sin(dist * 0.018 - ripplePhase);
      const glow = Math.max(0, wave) * (1 - Math.min(1, dist / (Math.min(width, height) * 0.7)));
      hexes.push({ cx, cy, glow, fill: 0.03 + glow * 0.18, idx: row * cols + col });
    }
  }

  // Random cells that pulse brightly (deterministic)
  const hotCells = Array.from({ length: 8 }, (_, i) => ({
    col: Math.floor(sr(i * 3.7) * cols),
    row: Math.floor(sr(i * 11.1) * rows),
    phase: sr(i * 7.3) * Math.PI * 2,
    speed: 0.03 + sr(i * 5.1) * 0.04,
  }));

  const hotSet = new Map(
    hotCells.map((h) => {
      const cx = h.col * HEX_W * 0.75 - HEX_R;
      const cy = h.row * HEX_H + (h.col % 2 === 0 ? 0 : HEX_H / 2) - HEX_H / 2;
      const pulse = 0.5 + 0.5 * Math.sin(frame * h.speed + h.phase);
      return [`${h.col},${h.row}`, pulse];
    })
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, #000a10 0%, #00070d 50%, #000a10 100%)",
        overflow: "hidden",
      }}
    >
      {/* background horizon glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "55%",
          transform: "translate(-50%, -50%)",
          width: width * 0.8,
          height: height * 0.4,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${accentColor}12 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />

      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="hex-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* base hex grid — thin strokes */}
        {hexes.map(({ cx, cy, fill, idx }) => (
          <polygon
            key={`b${idx}`}
            points={hexPoints(cx, cy, HEX_R - 1)}
            fill={accentColor}
            fillOpacity={fill}
            stroke={accentColor}
            strokeWidth={0.6}
            strokeOpacity={0.12 + fill * 0.5}
          />
        ))}

        {/* glow layer — only bright hexes */}
        {hexes
          .filter(({ glow }) => glow > 0.15)
          .map(({ cx, cy, glow, idx }) => (
            <polygon
              key={`g${idx}`}
              points={hexPoints(cx, cy, HEX_R - 1)}
              fill={accentColor}
              fillOpacity={glow * 0.55}
              filter="url(#hex-glow)"
            />
          ))}

        {/* hot pulsing cells */}
        {Array.from({ length: 8 }, (_, i) => {
          const h = hotCells[i];
          const cx = h.col * HEX_W * 0.75 - HEX_R;
          const cy = h.row * HEX_H + (h.col % 2 === 0 ? 0 : HEX_H / 2) - HEX_H / 2;
          const pulse = 0.5 + 0.5 * Math.sin(frame * h.speed + h.phase);
          if (cx < -HEX_R * 2 || cx > width + HEX_R || cy < -HEX_R * 2 || cy > height + HEX_R) return null;
          return (
            <polygon
              key={`hot${i}`}
              points={hexPoints(cx, cy, HEX_R - 1)}
              fill={accentColor}
              fillOpacity={pulse * 0.5}
              stroke={accentColor}
              strokeWidth={1.5}
              strokeOpacity={pulse * 0.9}
              filter="url(#hex-glow)"
            />
          );
        })}
      </svg>

      {/* top vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.65) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
