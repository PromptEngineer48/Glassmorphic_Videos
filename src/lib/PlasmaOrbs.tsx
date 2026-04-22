import { useCurrentFrame, useVideoConfig } from "remotion";

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

export const PlasmaOrbs: React.FC<{ accentColor?: string }> = ({
  accentColor = "#f472b6",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame * 0.008;

  const orbs = [
    {
      cx: width * (0.25 + 0.22 * Math.sin(t * 0.7)),
      cy: height * (0.35 + 0.18 * Math.cos(t * 0.5)),
      r: Math.min(width, height) * (0.28 + 0.05 * Math.sin(t * 0.4)),
      color: accentColor,
      opacity: 0.55 + 0.12 * Math.sin(t * 0.6),
    },
    {
      cx: width * (0.72 + 0.18 * Math.cos(t * 0.6)),
      cy: height * (0.6 + 0.2 * Math.sin(t * 0.4)),
      r: Math.min(width, height) * (0.22 + 0.06 * Math.cos(t * 0.5)),
      color: "#818cf8",
      opacity: 0.48 + 0.1 * Math.cos(t * 0.5),
    },
    {
      cx: width * (0.5 + 0.25 * Math.sin(t * 0.35 + 2)),
      cy: height * (0.22 + 0.12 * Math.cos(t * 0.55 + 1)),
      r: Math.min(width, height) * (0.18 + 0.04 * Math.sin(t * 0.7)),
      color: "#34d399",
      opacity: 0.4 + 0.08 * Math.sin(t * 0.45),
    },
    {
      cx: width * (0.15 + 0.1 * Math.cos(t * 0.9 + 3)),
      cy: height * (0.7 + 0.15 * Math.sin(t * 0.65 + 1)),
      r: Math.min(width, height) * (0.14 + 0.04 * Math.cos(t * 0.55)),
      color: accentColor,
      opacity: 0.32 + 0.1 * Math.cos(t * 0.7),
    },
  ];

  // Trail streaks: offset copies of each orb
  const trails = orbs.flatMap((orb, i) =>
    Array.from({ length: 3 }, (_, k) => {
      const lag = (k + 1) * 0.35;
      const lt = (frame - lag * 8) * 0.008;
      return {
        cx: width * (0.25 + [0.22, 0.18, 0.25, 0.1][i] * Math.sin((lt || t) * [0.7, 0.6, 0.35, 0.9][i])),
        cy: height * (0.35 + [0.18, 0.2, 0.12, 0.15][i] * Math.cos((lt || t) * [0.5, 0.4, 0.55, 0.65][i])),
        r: orb.r * (0.7 - k * 0.15),
        color: orb.color,
        opacity: orb.opacity * (0.18 - k * 0.04),
        key: `trail-${i}-${k}`,
      };
    })
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 50% 50%, #0d0015 0%, #050008 60%, #000 100%)",
        overflow: "hidden",
      }}
    >
      {/* blurred plasma blobs */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "blur(70px)" }}
      >
        <defs>
          {orbs.map((o, i) => (
            <radialGradient key={i} id={`plasma-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={o.color} stopOpacity={o.opacity} />
              <stop offset="60%" stopColor={o.color} stopOpacity={o.opacity * 0.3} />
              <stop offset="100%" stopColor={o.color} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        {orbs.map((o, i) => (
          <circle key={i} cx={o.cx} cy={o.cy} r={o.r} fill={`url(#plasma-${i})`} />
        ))}
      </svg>

      {/* chromatic trail layer */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, filter: "blur(30px)" }}
      >
        {trails.map((tr) => (
          <circle key={tr.key} cx={tr.cx} cy={tr.cy} r={tr.r} fill={tr.color} opacity={tr.opacity} />
        ))}
      </svg>

      {/* sharp inner core glow — no blur */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          {orbs.map((o, i) => (
            <radialGradient key={i} id={`core-${i}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={o.color} stopOpacity={0.9} />
              <stop offset="30%" stopColor={o.color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={o.color} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>
        {orbs.map((o, i) => (
          <circle key={i} cx={o.cx} cy={o.cy} r={o.r * 0.12} fill={`url(#core-${i})`} />
        ))}
      </svg>

      {/* subtle noise stars */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 60 }, (_, i) => {
          const sx = sr(i * 5.1) * width;
          const sy = sr(i * 9.3) * height;
          const twinkle = 0.2 + 0.5 * Math.abs(Math.sin(frame * 0.03 + i));
          return <circle key={i} cx={sx} cy={sy} r={0.6 + sr(i) * 1.2} fill="white" opacity={twinkle * 0.35} />;
        })}
      </svg>
    </div>
  );
};
