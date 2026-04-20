import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlassCard } from "./GlassCard";

export const GlassHero = ({ title, subtitle, background }) => {

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({
frame,
fps,
config:{ damping:20 }
});

return (

<AbsoluteFill
style={{
backgroundImage: `url(${background})`,
backgroundSize: "cover",
backgroundPosition: "center",
justifyContent: "center",
alignItems: "center"
}}
>

<div
style={{
transform:`scale(${scale})`
}}
>

<GlassCard>

<h1 style={{fontSize:60}}>
{title}
</h1>

<p>
{subtitle}
</p>

</GlassCard>

</div>

</AbsoluteFill>

);
};