import {GlassCard} from "./GlassCard"

export const GlassTimeline =
({items}) => (

<GlassCard>

{items.map(i=>(

<div>

<h4>{i.year}</h4>

<p>{i.text}</p>

</div>

))}

</GlassCard>

)