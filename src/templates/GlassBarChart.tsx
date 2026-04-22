import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds";
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground";

export interface GlassBarChartProps {
  title: string;
  values: number[];
  labels: string[];
  background?: string;
  accentColor?: string;
  durationInFrames?: number;
}

export const GlassBarChart = ({
  title,
  values,
  labels,

  // now fully controllable via JSON
  background = "https://images.unsplash.com/photo-1492724441997-5dc865305da7",

  accentColor = "#2563eb",
  durationInFrames,
}: GlassBarChartProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = durationInFrames ?? fps * 6;

  const bgScale = interpolate(frame, [0, totalFrames], [1.01, 1.05]);

  const entrance = spring({
    frame: frame - 5,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const exit = spring({
    frame: frame - (totalFrames - 20),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const scale = interpolate(exit, [0, 1], [entrance, 0.88]);

  const translateY =
    interpolate(entrance, [0, 1], [70, 0]) +
    interpolate(exit, [0, 1], [0, -70]);

  const opacity = entrance * (1 - exit);

  const maxValue = Math.max(...values, 1);

  // larger graph
  const chartHeight = 420;
  const barWidth = 70;
  const spacing = 30;

  const renderBar = (value: number, label: string, index: number) => {
    const barAnim = spring({
      frame: frame - (12 + index * 5),
      fps,
      config: { damping: 20, stiffness: 90 },
    });

    const height = interpolate(
      barAnim,
      [0, 1],
      [0, (value / maxValue) * chartHeight],
    );

    return (
      <div
        key={index}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          margin: `0 ${spacing}px`,
        }}
      >
        {/* value */}
        <div
          style={{
            color: "#111",
            marginBottom: 18,
            fontWeight: 900,
            fontSize: 32,
            opacity: barAnim,
          }}
        >
          {value}
        </div>

        {/* bar */}
        <div
          style={{
            height: chartHeight,
            width: barWidth,
            display: "flex",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              width: "100%",
              height,
              borderRadius: 20,

              background: accentColor,

              boxShadow: `
                0 20px 50px ${accentColor}55
              `,
            }}
          />
        </div>

        {/* label */}
        <div
          style={{
            marginTop: 20,
            fontSize: 24,
            color: "#111",
            textAlign: "center",
            maxWidth: 170,
            fontWeight: 800,
          }}
        >
          {label}
        </div>
      </div>
    );
  };

  return (
    <AbsoluteFill>
      {/* background */}
      {isAnimatedBg(background) ? (
        <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage: resolveBackground(background) ? `url(${resolveBackground(background)})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `scale(${bgScale})`,
            filter: "brightness(1.05) blur(1px)",
          }}
        />
      )}

      {/* content */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {/* colored title */}
        <div
          style={{
            marginBottom: 65,

            padding: "22px 50px",

            borderRadius: 22,

            backdropFilter: "blur(18px)",

            background: "rgba(255,255,255,0.18)",

            border: "1px solid rgba(255,255,255,0.35)",

            boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,

              //           background: `
              //     linear-gradient(
              //       45deg,
              //       ${accentColor},
              //       #00e0ff
              //     )
              //   `,

              //           WebkitBackgroundClip: "text",
              color: "#000",

              letterSpacing: "-1px",

              textAlign: "center",
            }}
          >
            {title}
          </div>
        </div>

        {/* glass */}
        <div
          style={{
            backdropFilter: "blur(28px)",

            background: `
              rgba(255,255,255,0.35)
            `,

            border: `
              1px solid rgba(255,255,255,0.7)
            `,

            borderRadius: 52,

            padding: "95px 140px",

            display: "flex",

            boxShadow: `
              0 90px 160px rgba(0,0,0,0.18)
            `,

            transform: `
              scale(${scale})
              translateY(${translateY}px)
            `,

            opacity,
          }}
        >
          {values.map((v, i) => renderBar(v, labels[i] ?? "", i))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
