import {ReactNode} from 'react'
import {motion,useReducedMotion} from 'motion/react'

const EASE:[number,number,number,number]=[0.22,1,0.36,1]

export function Reveal({
  children,
  delay=0,
  immediate=false
}:{
  children:ReactNode
  delay?:number
  immediate?:boolean
}){
  const reduce=useReducedMotion()
  if(reduce)return <>{children}</>

  const anim={y:'0%',opacity:1}
  return (
    <span style={{display:'block',overflow:'hidden'}}>
      <motion.span
        style={{display:'block'}}
        initial={{y:'100%',opacity:0}}
        animate={immediate?anim:undefined}
        whileInView={immediate?undefined:anim}
        viewport={immediate?undefined:{once:true,amount:0.2}}
        transition={{duration:0.68,delay,ease:EASE}}
      >
        {children}
      </motion.span>
    </span>
  )
}
