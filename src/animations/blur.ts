import {interpolate,useCurrentFrame} from "remotion"

export const blurReveal = () => {

const f = useCurrentFrame()

return {

filter:`blur(${
interpolate(f,[0,20],[20,0])
}px)`

}

}