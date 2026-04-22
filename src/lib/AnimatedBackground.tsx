import React from "react";
import { AnimatedParticles } from "./AnimatedParticles";
import { AuroraGlow } from "./AuroraGlow";
import { GridWave } from "./GridWave";
import { PlasmaOrbs } from "./PlasmaOrbs";
import { MatrixRain } from "./MatrixRain";
import { NebulaField } from "./NebulaField";
import { HexGrid } from "./HexGrid";

export const ANIMATED_BG_KEYS = [
  "particles",
  "aurora",
  "grid-wave",
  "plasma-orbs",
  "matrix-rain",
  "nebula",
  "hex-grid",
] as const;
export type AnimatedBgKey = typeof ANIMATED_BG_KEYS[number];

export function isAnimatedBackground(value?: string | null): value is AnimatedBgKey {
  return ANIMATED_BG_KEYS.includes(value as AnimatedBgKey);
}

interface Props {
  preset: AnimatedBgKey;
  accentColor?: string;
}

export const AnimatedBackground: React.FC<Props> = ({ preset, accentColor }) => {
  if (preset === "particles")   return <AnimatedParticles accentColor={accentColor} />;
  if (preset === "aurora")      return <AuroraGlow accentColor={accentColor} />;
  if (preset === "grid-wave")   return <GridWave accentColor={accentColor} />;
  if (preset === "plasma-orbs") return <PlasmaOrbs accentColor={accentColor} />;
  if (preset === "matrix-rain") return <MatrixRain accentColor={accentColor} />;
  if (preset === "nebula")      return <NebulaField accentColor={accentColor} />;
  if (preset === "hex-grid")    return <HexGrid accentColor={accentColor} />;
  return null;
};
