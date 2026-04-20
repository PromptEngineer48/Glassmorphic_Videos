import {GlassCard} from "./GlassCard"

export const GlassProgress =
({percent}) => (

<GlassCard>

<div
style={{
height:20,
background:"rgba(255,255,255,0.2)"
}}
>

<div
style={{
height:20,
width:`${percent}%`,
background:"white"
}}
/>

</div>

</GlassCard>

)