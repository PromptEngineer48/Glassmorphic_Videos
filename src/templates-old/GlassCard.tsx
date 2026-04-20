export const GlassCard = ({ children, width = 900 }) => {

return (

<div
style={{

backdropFilter: "blur(35px)",
background: "rgba(255,255,255,0.08)",
borderRadius: 30,
padding: 40,
width,
color: "white",
boxShadow: "0 30px 120px rgba(0,0,0,0.45)",
border: "1px solid rgba(255,255,255,0.15)"

}}
>

{children}

</div>

);

};