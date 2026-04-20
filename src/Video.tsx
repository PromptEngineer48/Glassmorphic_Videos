import React from "react"
import { AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion"
import data from "./video_data.json"
import * as Templates from "./templates"

export const GlassVideo = () => {

let cursor = 0

return (

<AbsoluteFill>

{data.scenes.map((scene, i) => {

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Component = Templates[scene.template as keyof typeof Templates] as React.ComponentType<any>

if (!Component) {
throw new Error(`Template not found ${scene.template}`)
}

const frames = (scene.duration || 3) * 60

const seq = (

<Sequence
key={i}
from={cursor}
durationInFrames={frames}
>

{scene.audio && (
<Html5Audio src={staticFile(scene.audio)} />
)}

<Component {...scene.props} durationInFrames={frames} />

</Sequence>

)

cursor += frames

return seq

})}

</AbsoluteFill>

)
}
