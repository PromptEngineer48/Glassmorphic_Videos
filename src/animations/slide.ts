import {interpolate,useCurrentFrame} from "remotion"

export const slideUp = () => {

const f = useCurrentFrame()

return {
transform:`translateY(${
interpolate(f,[0,30],[80,0])
}px)`
}

}