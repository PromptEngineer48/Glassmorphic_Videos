import { AbsoluteFill } from "remotion";
import { GlassCard } from "./GlassCard";
import * as A from "../animations";

export const GlassCenteredText = ({ title, text }) => (
  <AbsoluteFill
    style={{
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        ...A.fadeIn(),
        ...A.slideUp(),
      }}
    >
      <GlassCard>
        <h2>{title}</h2>

        <p>{text}</p>
      </GlassCard>
    </div>
  </AbsoluteFill>
);
