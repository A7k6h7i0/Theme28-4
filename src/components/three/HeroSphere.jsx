import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  MeshDistortMaterial,
  Float,
  Sparkles,
  Environment,
  GradientTexture,
} from '@react-three/drei'
import * as THREE from 'three'

export function HeroSphere({ scrollY = 0 }) {
  const meshRef = useRef()
  const outerRingRef = useRef()
  const innerRingRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.18 + scrollY * 1.8
      meshRef.current.rotation.x = Math.sin(t * 0.22) * 0.12
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.35
      outerRingRef.current.rotation.x = Math.PI / 2.4 + scrollY * 0.6
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.5
      innerRingRef.current.rotation.x = Math.PI / 2.1
    }
  })

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh ref={meshRef} castShadow>
          <icosahedronGeometry args={[1.6, 6]} />
          <MeshDistortMaterial
            color="#1a1a2e"
            metalness={0.95}
            roughness={0.05}
            distort={0.22}
            speed={1.8}
            envMapIntensity={2.5}
          >
            <GradientTexture
              stops={[0, 0.4, 1]}
              colors={['#2997ff', '#6e40c9', '#1a1a2e']}
              size={256}
              attach="map"
            />
          </MeshDistortMaterial>
        </mesh>
      </Float>

      {/* Outer ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.5, 0.018, 16, 140]} />
        <meshStandardMaterial
          color="#2997ff"
          metalness={1}
          roughness={0}
          emissive="#2997ff"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Inner ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[2.0, 0.01, 8, 120]} />
        <meshStandardMaterial
          color="#bf5af2"
          metalness={1}
          roughness={0}
          emissive="#bf5af2"
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </mesh>

      <Sparkles
        count={100}
        scale={7}
        size={2.2}
        speed={0.3}
        opacity={0.5}
        color="#2997ff"
      />

      <Environment preset="city" />
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={1.2} color="#2997ff" />
      <pointLight position={[3, -3, -2]} intensity={0.8} color="#bf5af2" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ff375f" />
    </group>
  )
}
