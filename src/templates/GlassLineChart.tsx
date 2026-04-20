import {GlassCard} from "./GlassCard"

export const GlassLineChart =
({title,value}) => (

<GlassCard>

<h3>{title}</h3>

<svg width="500" height="200">

<path
d="M0 150 Q 100 80 200 140 T 500 160"
stroke="white"
strokeWidth="4"
fill="none"
/>

</svg>

<h2>{value}</h2>

</GlassCard>

)