import {GlassCard} from "./GlassCard"

export const GlassBarChart =
({values}) => (

<GlassCard>

{values.map(v=>(

<div
style={{
height:v*2,
width:40,
background:"white",
margin:5
}}
/>

))}

</GlassCard>

)