import { Composition } from "remotion";
import { GlassVideo } from "./Video";
import data from "./video_data.json";

const fps = 60;

const scenes = data?.scenes ?? [];

const totalDuration =
  scenes.length > 0
    ? scenes.reduce((sum, scene) => sum + (scene.duration ?? 3) * fps, 0)
    : fps * 5;

export const RemotionRoot = () => {
  return (
    <Composition
      id="GlassVideo"
      component={GlassVideo}
      durationInFrames={totalDuration}
      fps={fps}
      width={1920}
      height={1080}
    />
  );
};
