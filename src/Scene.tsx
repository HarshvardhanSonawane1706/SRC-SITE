import {Canvas,useFrame} from '@react-three/fiber'
import {useEffect,useMemo,useRef} from 'react'
import * as THREE from 'three'
import {progress} from './progress'

const reduced=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches

const C_OBSIDIAN='#171a24'
const C_GOLD='#d4af63'
const C_AMBER='#F2A65A'
const C_CYAN='#00e5ff'

function smoothstep(edge0:number,edge1:number,x:number){
  const t=Math.max(0,Math.min(1,(x-edge0)/(edge1-edge0)))
  return t*t*(3-2*t)
}

function StarDust(){
  const pts=useRef<THREE.Points>(null!)
  const geo=useMemo(()=>{
    const count=95
    const pos=new Float32Array(count*3)
    for(let i=0;i<count;i++){
      const r=2.2+((i*37)%23)*0.18
      const a=i*2.39996
      pos[i*3]=Math.cos(a)*r
      pos[i*3+1]=(((i*53)%100)/100-0.5)*4.4
      pos[i*3+2]=Math.sin(a)*r*0.5
    }
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.BufferAttribute(pos,3))
    return g
  },[])

  useFrame((_,dt)=>{
    if(!reduced&&pts.current)pts.current.rotation.y+=dt*0.05
  })

  return (
    <points ref={pts} geometry={geo}>
      <pointsMaterial size={0.032} color={C_AMBER} transparent opacity={0.45} sizeAttenuation/>
    </points>
  )
}

function LogoMedallion(){
  const root=useRef<THREE.Group>(null!)
  const frontBezel=useRef<THREE.Mesh>(null!)
  const backBezel=useRef<THREE.Mesh>(null!)
  const backPlate=useRef<THREE.Group>(null!)
  const mottoRef=useRef<THREE.Group>(null!)
  const ringA=useRef<THREE.Mesh>(null!)
  const shadow=useRef<THREE.Mesh>(null!)

  const {crestTex,mottoTex}=useMemo(()=>{
    const loader=new THREE.TextureLoader()
    const crest=loader.load('images/src-crest.png')
    crest.colorSpace=THREE.SRGBColorSpace
    crest.anisotropy=8

    const motto=loader.load('images/src-motto.png')
    motto.colorSpace=THREE.SRGBColorSpace
    motto.anisotropy=8

    return {crestTex:crest,mottoTex:motto}
  },[])

  useEffect(()=>()=>{
    crestTex.dispose()
    mottoTex.dispose()
  },[crestTex,mottoTex])

  useFrame((s,dt)=>{
    const p=progress.v
    const glide=smoothstep(0.32,0.52,p)
    const explode=Math.max(0,1-Math.abs(p-0.42)*4.2)
    const t=reduced?0:s.clock.elapsedTime

    // Desktop places logo cleanly in right half (+amp) then glides smoothly to left half (-amp)
    const isDesktop=s.viewport.width>5.6
    const amp=isDesktop?Math.min(2.3,s.viewport.width*0.24):0
    const targetPosX=isDesktop?amp*(1-2*glide):0

    root.current.position.x+=(targetPosX-root.current.position.x)*Math.min(1,dt*4.5)
    root.current.position.y=0.14+Math.sin(t*1.1)*0.07

    // Gentle front-facing tilt + pointer parallax + slight banking while gliding (no 360° spin)
    const vx=targetPosX-root.current.position.x
    const targetRotY=(reduced?0:s.pointer.x*0.28)-vx*0.14
    const targetRotX=reduced?0:-s.pointer.y*0.15

    root.current.rotation.y+=(targetRotY-root.current.rotation.y)*Math.min(1,dt*5)
    root.current.rotation.x+=(targetRotX-root.current.rotation.x)*Math.min(1,dt*5)

    if(frontBezel.current){
      const tz=0.075+explode*0.32
      frontBezel.current.position.z+=(tz-frontBezel.current.position.z)*Math.min(1,dt*6)
    }
    if(backBezel.current){
      const tz=-0.075-explode*0.32
      backBezel.current.position.z+=(tz-backBezel.current.position.z)*Math.min(1,dt*6)
    }
    if(backPlate.current){
      const tz=-explode*0.22
      backPlate.current.position.z+=(tz-backPlate.current.position.z)*Math.min(1,dt*6)
    }
    if(mottoRef.current){
      const ty=-1.52-explode*0.22
      mottoRef.current.position.y+=(ty-mottoRef.current.position.y)*Math.min(1,dt*6)
    }
    if(ringA.current){
      ringA.current.rotation.z=t*0.32
      ringA.current.rotation.x=Math.PI/2.4+Math.sin(t*0.55)*0.1
    }
    if(shadow.current){
      shadow.current.position.x=root.current.position.x
      shadow.current.scale.setScalar(1-explode*0.22)
    }
  })

  return (
    <>
      <group ref={root} position={[2.0,0.14,0]}>
        {/* Metallic Brushed-Gold Rim Core */}
        <mesh rotation={[Math.PI/2,0,0]}>
          <cylinderGeometry args={[1.24,1.24,0.13,64,1,true]}/>
          <meshStandardMaterial color={C_GOLD} roughness={0.28} metalness={0.85} side={THREE.DoubleSide}/>
        </mesh>

        {/* Front Crest Face */}
        <mesh position={[0,0,0.068]}>
          <circleGeometry args={[1.23,64]}/>
          <meshStandardMaterial map={crestTex} transparent roughness={0.38} metalness={0.12}/>
        </mesh>

        {/* Back Plate + Back Crest Face */}
        <group ref={backPlate}>
          <mesh position={[0,0,-0.066]} rotation={[0,Math.PI,0]}>
            <circleGeometry args={[1.23,64]}/>
            <meshStandardMaterial map={crestTex} transparent roughness={0.38} metalness={0.12}/>
          </mesh>
          <mesh position={[0,0,-0.062]} rotation={[Math.PI/2,0,0]}>
            <cylinderGeometry args={[1.24,1.24,0.02,64]}/>
            <meshStandardMaterial color={C_OBSIDIAN} roughness={0.45} metalness={0.75}/>
          </mesh>
        </group>

        {/* Sculpted 3D Beveled Gold Bezels */}
        <mesh ref={frontBezel} position={[0,0,0.075]}>
          <torusGeometry args={[1.24,0.042,20,72]}/>
          <meshStandardMaterial color={C_GOLD} roughness={0.22} metalness={0.88}/>
        </mesh>
        <mesh ref={backBezel} position={[0,0,-0.075]}>
          <torusGeometry args={[1.24,0.042,20,72]}/>
          <meshStandardMaterial color={C_GOLD} roughness={0.22} metalness={0.88}/>
        </mesh>

        {/* Subtle Ambient Orbital Accent Ring */}
        <mesh ref={ringA}>
          <torusGeometry args={[1.5,0.014,12,72]}/>
          <meshStandardMaterial color={C_CYAN} emissive={C_CYAN} emissiveIntensity={0.45} roughness={0.25} metalness={0.8} transparent opacity={0.65}/>
        </mesh>

        {/* Floating Devanagari Motto Beneath Medallion */}
        <group ref={mottoRef} position={[0,-1.52,0]}>
          <mesh position={[0,0,0.015]}>
            <planeGeometry args={[2.55,0.44]}/>
            <meshStandardMaterial map={mottoTex} transparent alphaTest={0.05} roughness={0.32} metalness={0.45} side={THREE.DoubleSide}/>
          </mesh>
        </group>
      </group>

      <StarDust/>
      <mesh ref={shadow} rotation={[-Math.PI/2,0,0]} position={[2.0,-2.02,0]}>
        <circleGeometry args={[1.45,32]}/>
        <meshBasicMaterial color="#000" transparent opacity={0.42}/>
      </mesh>
    </>
  )
}

export default function Scene(){
  return (
    <Canvas dpr={[1,1.75]} camera={{position:[0,0.05,6.4],fov:38}} gl={{antialias:true,powerPreference:'low-power'}}>
      <ambientLight intensity={1.15}/>
      <directionalLight position={[3,4,5]} intensity={1.55} color="#fff9f0"/>
      <directionalLight position={[-3,2,-4]} intensity={0.95} color="#fff3dc"/>
      <pointLight position={[-3.5,1.5,3]} intensity={22} color={C_AMBER}/>
      <pointLight position={[3.5,-1,3]} intensity={16} color={C_CYAN}/>
      <LogoMedallion/>
    </Canvas>
  )
}
