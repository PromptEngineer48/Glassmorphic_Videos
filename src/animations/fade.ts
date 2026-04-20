import {interpolate,useCurrentFrame} from "remotion"

export const fadeIn = () => {

const f = useCurrentFrame()

return {
opacity:interpolate(f,[0,20],[0,1])
}

}