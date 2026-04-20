import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlassCard } from "./GlassCard";

const Line = () => (

<svg width="700" height="300">

<path
d="M0 150 Q 100 80 200 140 T 400 120 T 700 160"
stroke="white"
strokeWidth="4"
fill="transparent"
/>

</svg>

);

export const GlassLineChart = ({ title, value, background }) => {

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({
frame,
fps
});

return (

<AbsoluteFill
style={{
backgroundImage:`url(${background})`,
backgroundSize:"cover",
justifyContent:"center",
alignItems:"center"
}}
>

<div style={{ transform:`scale(${scale})` }}>

<GlassCard>

<h1>{title}</h1>

<Line/>

<h2>{value}</h2>

</GlassCard>

</div>

</AbsoluteFill>

);
};