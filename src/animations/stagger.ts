export const delayFrame =
(frame:number,index:number) => {

return Math.max(0,frame-index*10)

}