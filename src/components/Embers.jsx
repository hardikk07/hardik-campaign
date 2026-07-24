import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// A quiet field of drifting gold "ember" points. Cheap: one BufferGeometry,
// one draw call, no textures — safe for low-end phones.
export default function Embers({ count = 220 }) {
  const points = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.015
    points.current.rotation.x += delta * 0.005
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#C9A15C" transparent opacity={0.55} sizeAttenuation />
    </points>
  )
}
