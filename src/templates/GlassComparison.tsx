import {GlassCard} from "./GlassCard"

export const GlassComparison =
({left,right}) => (

<div
style={{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:40
}}
>

<GlassCard>{left}</GlassCard>

<GlassCard>{right}</GlassCard>

</div>

)