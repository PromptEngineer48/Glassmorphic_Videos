import { Series, Audio, staticFile } from "remotion";
import * as Templates from "./templates";
import data from "./video_data.json";

export const GlassVideo = () => {
  return (
    <Series>
      {data.scenes.map((scene, i) => {
        // 1. Grab the component from our library
        const Component = Templates[scene.template as keyof typeof Templates];

        // 2. Safety Check: If AI gives a wrong name, don't crash the render
        if (!Component) {
          console.error(`Template "${scene.template}" not found!`);
          return null;
        }

        return (
          <Series.Sequence
            key={i}
            durationInFrames={scene.duration * 60} // Assuming 60fps
          >
            <Component
              {...scene.props}
              durationInFrames={scene.duration * 60}
            />
            {scene.audio && (
              <Audio
                src={staticFile(scene.audio)}
              />
            )}
          </Series.Sequence>
        );
      })}
    </Series>
  );
};
