import { useCurrentFrame, useVideoConfig } from "remotion";

function sr(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF";

interface Column {
  x: number;
  speed: number;
  length: number;
  offset: number;
  charOffset: number;
}

function buildColumns(count: number, width: number): Column[] {
  return Array.from({ length: count }, (_, i) => ({
    x: (i / count) * width,
    speed: 0.6 + sr(i * 7) * 1.2,
    length: 8 + Math.floor(sr(i * 13) * 18),
    offset: sr(i * 3) * 80,
    charOffset: Math.floor(sr(i * 17) * CHARS.length),
  }));
}

export const MatrixRain: React.FC<{ accentColor?: string }> = ({
  accentColor = "#00ff41",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const colCount = Math.floor(width / 28);
  const charH = 28;
  const COLUMNS = buildColumns(colCount, width);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #000500 0%, #000a02 50%, #000500 100%)",
        overflow: "hidden",
        fontFamily: "monospace",
      }}
    >
      {/* scanline overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)",
          zIndex: 3,
        }}
      />

      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {COLUMNS.map((col, ci) => {
          const totalRows = Math.ceil(height / charH) + col.length + 10;
          const headRow = ((frame * col.speed * 0.5 + col.offset) % (totalRows)) | 0;

          return Array.from({ length: col.length }, (_, k) => {
            const row = headRow - k;
            if (row < 0) return null;
            const cy = row * charH;
            if (cy > height + charH) return null;

            const isHead = k === 0;
            const fade = 1 - k / col.length;
            const charIdx = (col.charOffset + ci * 3 + row + Math.floor(frame * 0.15)) % CHARS.length;
            const ch = CHARS[Math.abs(charIdx)];
            const flickerSeed = ci * 1000 + row + (frame | 0);
            const flicker = isHead ? 1 : (sr(flickerSeed) > 0.88 ? 0.1 + sr(flickerSeed * 3) * 0.5 : fade);

            return (
              <text
                key={`${ci}-${k}`}
                x={col.x + 4}
                y={cy}
                fontSize={18}
                fill={isHead ? "#ffffff" : accentColor}
                opacity={flicker}
                style={{ fontFamily: "monospace" }}
              >
                {ch}
              </text>
            );
          });
        })}
      </svg>

      {/* green glow tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${accentColor}08 0%, transparent 60%)`,
          zIndex: 1,
        }}
      />
    </div>
  );
};
