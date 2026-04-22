import {AbsoluteFill} from "remotion"
import {GlassCard} from "./GlassCard"
import { resolveBackground, isAnimatedBg } from "../lib/backgrounds"
import { AnimatedBackground, AnimatedBgKey } from "../lib/AnimatedBackground"

export const GlassSplitFeature =
({title,text,image,background,accentColor="#a78bfa"}) => (

<AbsoluteFill
style={{

backgroundImage: (!isAnimatedBg(background) && resolveBackground(background)) ? `url(${resolveBackground(background)})` : undefined,
backgroundSize:"cover",

display:"grid",
gridTemplateColumns:"1fr 1fr",

gap:40,
padding:80

}}
>

{isAnimatedBg(background) && (
  <AbsoluteFill style={{zIndex:0}}>
    <AnimatedBackground preset={background as AnimatedBgKey} accentColor={accentColor} />
  </AbsoluteFill>
)}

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