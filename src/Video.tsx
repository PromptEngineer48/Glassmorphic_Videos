import React from "react";
import { AbsoluteFill, Sequence, Audio, useVideoConfig } from "remotion";
import videoData from "./video_data.json";
import { GlassHero } from "./templates/GlassHero";

export const Video: React.FC = () => {
  const { fps } = useVideoConfig();

  let currentFrame = 0;

  return (
    <AbsoluteFill>
      {videoData.scenes.map((scene: any, i: number) => {
        const durationInFrames = Math.round(scene.duration * fps);
        const startFrame = currentFrame;

        currentFrame += durationInFrames;

        if (scene.template === "GlassHero") {
          return (
            <Sequence
              key={i}
              from={startFrame}
              durationInFrames={durationInFrames}
            >
              {/* background music */}
              {scene.audio && <Audio src={scene.audio} volume={0.4} />}

              <GlassHero {...scene.props} durationInFrames={durationInFrames} />
            </Sequence>
          );
        }

        return null;
      })}
    </AbsoluteFill>
  );
};
