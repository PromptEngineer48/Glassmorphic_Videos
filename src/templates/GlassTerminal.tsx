import {GlassCard} from "./GlassCard"

export const GlassTerminal =
({lines}) => (

<GlassCard>

{lines.map(l=>(

<div>$ {l}</div>

))}

</GlassCard>

)