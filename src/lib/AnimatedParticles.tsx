import { useCurrentFrame, useVideoConfig } from "remotion";

// Deterministic pseudo-random from a seed
function seededRand(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
  phase: number;
}

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    x: seededRand(i * 7) * 100,
    y: seededRand(i * 13) * 100,
    size: 2 + seededRand(i * 3) * 5,
    speed: 0.008 + seededRand(i * 5) * 0.018,
    drift: (seededRand(i * 11) - 0.5) * 0.012,
    opacity: 0.25 + seededRand(i * 17) * 0.55,
    phase: seededRand(i * 19) * Math.PI * 2,
  }));
}

const PARTICLES = buildParticles(60);

export const AnimatedParticles: React.FC<{ accentColor?: string }> = ({
  accentColor = "#a78bfa",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, #050510, #0d0d1f, #050510)",
        overflow: "hidden",
      }}
    >
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {/* subtle connection lines between nearby particles */}
        {PARTICLES.slice(0, 30).map((p, i) => {
          const px = ((p.x + p.drift * frame * 60) % 100) / 100;
          const py = ((p.y - p.speed * frame * 60) % 100 + 100) % 100 / 100;
          return PARTICLES.slice(i + 1, i + 4).map((q, j) => {
            const qx = ((q.x + q.drift * frame * 60) % 100) / 100;
            const qy = ((q.y - q.speed * frame * 60) % 100 + 100) % 100 / 100;
            const dist = Math.hypot((px - qx) * width, (py - qy) * height);
            if (dist > 180) return null;
            const lineOpacity = (1 - dist / 180) * 0.18;
            return (
              <line
                key={`${i}-${j}`}
                x1={px * width}
                y1={py * height}
                x2={qx * width}
                y2={qy * height}
                stroke={accentColor}
                strokeWidth={1}
                strokeOpacity={lineOpacity}
              />
            );
          });
        })}

        {/* particles */}
        {PARTICLES.map((p, i) => {
          const t = frame;
          const x = ((p.x + p.drift * t * 60) % 100 + 100) % 100;
          const y = ((p.y - p.speed * t * 60) % 100 + 100) % 100;
          const pulse = 0.6 + 0.4 * Math.sin(t * 0.05 + p.phase);
          return (
            <circle
              key={i}
              cx={(x / 100) * width}
              cy={(y / 100) * height}
              r={p.size * pulse}
              fill={accentColor}
              opacity={p.opacity * pulse}
            />
          );
        })}
      </svg>
    </div>
  );
};
