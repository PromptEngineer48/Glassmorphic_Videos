import {AbsoluteFill} from "remotion"

export const GlassImageFocus =
({image,title}) => (

<AbsoluteFill
style={{
justifyContent:"center",
alignItems:"center"
}}
>

<img
src={image}
style={{
width:"70%",
borderRadius:20
}}
/>

<h2
style={{
position:"absolute",
top:80
}}
>

{title}

</h2>

</AbsoluteFill>

)