import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Torus, TorusKnot, Ring } from '@react-three/drei'

function Seal() {
  const group = useRef()
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.35
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
  })

  return (
    <group ref={group}>
      <Torus args={[1.35, 0.05, 16, 100]}>
        <meshStandardMaterial color="#C9A15C" metalness={0.9} roughness={0.25} />
      </Torus>
      <Ring args={[1.05, 1.18, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#4C7A63" metalness={0.6} roughness={0.4} side={2} />
      </Ring>
      <TorusKnot args={[0.55, 0.16, 128, 16, 2, 3]} scale={0.6}>
        <meshStandardMaterial color="#E4C486" metalness={0.85} roughness={0.2} />
      </TorusKnot>
    </group>
  )
}

export default function Seal3D({ className = '' }) {
  return (
    <div className={className}>
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 4, 5]} intensity={1.4} color="#F2EFE9" />
          <directionalLight position={[-3, -2, -4]} intensity={0.5} color="#4C7A63" />
          <Seal />
        </Canvas>
      </Suspense>
    </div>
  )
}
