import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground } from "../lib/AnimatedBackground";

export interface GlassLineChartProps {
  title: string;
  /** Data point values — any scale, 4–12 points recommended */
  values: number[];
  /** X-axis labels — must match length of values */
  labels: string[];
  /** Optional single value callout e.g. "+340%" shown in large text */
  callout?: string;
  /** Label for the callout */
  calloutLabel?: string;
  background?: string;
  backgroundGradient?: string;
  accentColor?: string;
  overlayOpacity?: number;
  durationInFrames?: number;
}

export const GlassLineChart = ({
  title,
  values,
  labels,
  callout,
  calloutLabel,
  background,
  backgroundGradient = "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  accentColor = "#22c55e",
  overlayOpacity = 0.5,
  durationInFrames,
}: GlassLineChartProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = durationInFrames ?? fps * 8;

  const bgScale = interpolate(frame, [0, totalFrames], [1.0, 1.05]);

  const cardSpring = spring({
    frame: frame - 2,
    fps,
    from: 0.88,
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

  const titleOpacity = interpolate(frame, [6, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [10, 34], [0, 80], {
    extrapolateRight: "clamp",
  });

  // animate the line draw progress
  const drawProgress = interpolate(frame, [20, totalFrames - 20], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const calloutOpacity = interpolate(frame, [40, 56], [0, 1], {
    extrapolateRight: "clamp",
  });
  const calloutScale = spring({
    frame: frame - 40,
    fps,
    from: 0.5,
    to: 1,
    config: { damping: 16, stiffness: 100 },
  });

  // chart dimensions
  const W = 860;
  const H = 340;
  const padL = 20;
  const padR = 20;
  const padT = 20;
  const padB = 40;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;

  const toX = (i: number) =>
    padL + (i / (values.length - 1)) * (W - padL - padR);
  const toY = (v: number) =>
    padT + (1 - (v - minVal) / range) * (H - padT - padB);

  // build full path
  const fullPoints = values.map((v, i) => ({ x: toX(i), y: toY(v) }));

  // clip path to drawProgress — interpolate between points
  const totalSegments = fullPoints.length - 1;
  const drawnSegments = drawProgress * totalSegments;
  const completedSegs = Math.floor(drawnSegments);
  const partial = drawnSegments - completedSegs;

  const visiblePoints = [
    ...fullPoints.slice(0, completedSegs + 1),
    ...(completedSegs < totalSegments
      ? [
          {
            x:
              fullPoints[completedSegs].x +
              (fullPoints[completedSegs + 1].x - fullPoints[completedSegs].x) *
                partial,
            y:
              fullPoints[completedSegs].y +
              (fullPoints[completedSegs + 1].y - fullPoints[completedSegs].y) *
                partial,
          },
        ]
      : []),
  ];

  const linePath =
    visiblePoints.length > 1
      ? visiblePoints
          .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
          .join(" ")
      : "";

  // area fill path
  const areaPath =
    visiblePoints.length > 1
      ? `${linePath} L ${visiblePoints[visiblePoints.length - 1].x} ${H - padB} L ${visiblePoints[0].x} ${H - padB} Z`
      : "";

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
          backdropFilter: "blur(40px) saturate(180%)",
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 48,
          padding: "70px 100px",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)",
          minWidth: 1100,
          opacity: masterOpacity,
          transform: `scale(${cardSpring})`,
        }}
      >
        {/* header row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 52,
                fontWeight: 800,
                color: "white",
                letterSpacing: -1,
                opacity: titleOpacity,
              }}
            >
              {title}
            </div>
            <div
              style={{
                width: lineWidth,
                height: 3,
                borderRadius: 2,
                background: accentColor,
                marginTop: 14,
                boxShadow: `0 0 18px ${accentColor}88`,
              }}
            />
          </div>

          {callout && (
            <div
              style={{
                textAlign: "right",
                opacity: calloutOpacity,
                transform: `scale(${calloutScale})`,
                transformOrigin: "right center",
              }}
            >
              <div
                style={{
                  fontSize: 72,
                  fontWeight: 900,
                  color: accentColor,
                  lineHeight: 1,
                  textShadow: `0 0 30px ${accentColor}88`,
                }}
              >
                {callout}
              </div>
              {calloutLabel && (
                <div
                  style={{
                    fontSize: 24,
                    color: "rgba(255,255,255,0.6)",
                    marginTop: 6,
                  }}
                >
                  {calloutLabel}
                </div>
              )}
            </div>
          )}
        </div>

        {/* chart */}
        <svg width={W} height={H} style={{ overflow: "visible" }}>
          {/* grid lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={padL}
              x2={W - padR}
              y1={padT + (1 - t) * (H - padT - padB)}
              y2={padT + (1 - t) * (H - padT - padB)}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={1}
            />
          ))}

          {/* area fill */}
          {areaPath && (
            <path d={areaPath} fill={`${accentColor}22`} />
          )}

          {/* line */}
          {linePath && (
            <path
              d={linePath}
              stroke={accentColor}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
            />
          )}

          {/* dots at fully drawn points */}
          {visiblePoints.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={i === visiblePoints.length - 1 ? 8 : 5}
              fill={accentColor}
              style={{ filter: `drop-shadow(0 0 6px ${accentColor})` }}
            />
          ))}

          {/* x-axis labels */}
          {labels.map((label, i) => (
            <text
              key={i}
              x={toX(i)}
              y={H - 2}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize={18}
              fontFamily="sans-serif"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
