export const GlassCard = ({
children,
width=900
}) => (

<div
style={{

backdropFilter:"blur(40px)",
background:"rgba(255,255,255,0.08)",

borderRadius:30,
padding:40,
width,

border:"1px solid rgba(255,255,255,0.15)",

boxShadow:"0 40px 120px rgba(0,0,0,0.45)",

color:"white"

}}
>

{children}

</div>

)