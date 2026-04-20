import {interpolate,useCurrentFrame} from "remotion"

export const parallax = (depth=30) => {

const f = useCurrentFrame()

return {

transform:`translateY(${
interpolate(f,[0,200],[0,depth])
}px)`

}

}