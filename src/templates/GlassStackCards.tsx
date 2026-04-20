import {GlassCard} from "./GlassCard"

export const GlassStackCards =
({items}) => (

<div>

{items.map(i=>(

<GlassCard>

{i}

</GlassCard>

))}

</div>

)