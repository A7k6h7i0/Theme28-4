import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function WaveGrid({ size = 32, gap = 0.6, color = '#2997ff' }) {
  const ref = useRef()

  const { positions, count } = useMemo(() => {
    const pts = []
    for (let x = -size / 2; x <= size / 2; x++) {
      for (let z = -size / 2; z <= size / 2; z++) {
        pts.push(x * gap, 0, z * gap)
      }
    }
    return { positions: new Float32Array(pts), count: pts.length / 3 }
  }, [size, gap])

  const posAttr = useRef(new THREE.BufferAttribute(positions.slice(), 3))

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const attr = posAttr.current
    const arr = attr.array
    let i = 0
    for (let x = -size / 2; x <= size / 2; x++) {
      for (let z = -size / 2; z <= size / 2; z++) {
        const dist = Math.sqrt(x * x + z * z)
        arr[i * 3 + 1] = Math.sin(dist * 0.8 - t * 1.8) * 0.3 * Math.exp(-dist * 0.1)
        i++
      }
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={ref} rotation={[-Math.PI / 5, 0, 0]} position={[0, -1.5, -2]}>
      <bufferGeometry>
        <bufferAttribute
          ref={posAttr}
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={color}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  )
}
