import {AbsoluteFill} from "remotion"
import {GlassCard} from "./GlassCard"

export const GlassSplitFeature =
({title,text,image,background}) => (

<AbsoluteFill
style={{

backgroundImage:`url(${background})`,
backgroundSize:"cover",

display:"grid",
gridTemplateColumns:"1fr 1fr",

gap:40,
padding:80

}}
>

<GlassCard>

<h2 style={{
	fontSize: 52,
	fontWeight: 800,
	color: "#3b9eff",
	lineHeight: 1.15,
	margin: "0 0 24px 0",
	letterSpacing: -1,
}}>{title}</h2>

<p style={{
	fontSize: 28,
	fontWeight: 600,
	color: "#ffffff",
	lineHeight: 1.6,
	margin: 0,
}}>{text}</p>

</GlassCard>

<img
src={image}
style={{
width:"100%",
borderRadius:20
}}
/>

</AbsoluteFill>

)