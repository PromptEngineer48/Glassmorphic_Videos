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

<h2>{title}</h2>

<p>{text}</p>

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