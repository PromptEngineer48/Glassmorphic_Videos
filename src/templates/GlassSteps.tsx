import {AbsoluteFill} from "remotion"
import {GlassCard} from "./GlassCard"

export const GlassSteps =
({steps}) => (

<AbsoluteFill
style={{
justifyContent:"center",
alignItems:"center"
}}
>

<GlassCard>

{steps.map((s,i)=>(

<div key={i}>

<h3>{i+1}. {s}</h3>

</div>

))}

</GlassCard>

</AbsoluteFill>

)