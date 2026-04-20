import {spring,useCurrentFrame,useVideoConfig} from "remotion"

export const scaleIn = () => {

const f = useCurrentFrame()
const {fps} = useVideoConfig()

return {

transform:`scale(${
spring({
frame:f,
fps,
config:{
damping:20,
stiffness:90
}
})
})`

}

}