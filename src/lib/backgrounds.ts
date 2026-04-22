import { staticFile } from "remotion";
import { ANIMATED_BG_KEYS } from "./AnimatedBackground";

/**
 * Named preset backgrounds stored in public/backgrounds/.
 * The LLM can reference these by key in video_data.json.
 */
const PRESETS: Record<string, string> = {
  "dark-mesh":     "backgrounds/dark-mesh.jpg",
  "blue-cosmos":   "backgrounds/blue-cosmos.jpg",
  "purple-haze":   "backgrounds/purple-haze.jpg",
  "mountain-dark": "backgrounds/mountain-dark.jpg",
  "neon-city":     "backgrounds/neon-city.jpg",
  "starfield":     "backgrounds/starfield.jpg",
};

/**
 * Returns true if the value is an animated background key (particles, aurora, grid-wave).
 * When true, templates should render <AnimatedBackground> instead of a CSS backgroundImage.
 */
export function isAnimatedBg(value?: string | null): boolean {
  return !!value && (ANIMATED_BG_KEYS as readonly string[]).includes(value);
}

/**
 * Resolves a background value to a CSS-ready URL string, or undefined.
 * Returns undefined for animated keys — callers must check isAnimatedBg() first.
 *
 * Priority:
 *   1. Animated key         → returns undefined (handled by <AnimatedBackground>)
 *   2. Full HTTP/HTTPS URL  → used as-is (live override from LLM)
 *   3. Known preset key     → resolved via staticFile() from public/backgrounds/
 *   4. Arbitrary local path → resolved via staticFile() (e.g. "images/custom.jpg")
 *   5. undefined / null     → returns undefined (template falls back to gradient)
 */
export function resolveBackground(value?: string | null): string | undefined {
  if (!value) return undefined;
  if (isAnimatedBg(value)) return undefined;

  // Remote URL — pass through directly
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  // Named preset
  if (PRESETS[value]) {
    return staticFile(PRESETS[value]);
  }

  // Arbitrary local path relative to public/
  return staticFile(value);
}

/** All valid static preset keys */
export const BACKGROUND_PRESETS = Object.keys(PRESETS) as Array<keyof typeof PRESETS>;
