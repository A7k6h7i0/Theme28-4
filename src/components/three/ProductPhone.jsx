import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Float, Environment, MeshReflectorMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

export function ProductPhone({ color = '#1a1a2e', autoRotate = false, scrollY = 0 }) {
  const groupRef = useRef()
  const screenRef = useRef()
  const glowRef = useRef()

  const bodyColor = new THREE.Color(color)
  bodyColor.offsetHSL(0, 0, 0.02)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      if (autoRotate) {
        groupRef.current.rotation.y = t * 0.4
      } else {
        groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.3 + scrollY * Math.PI * 0.5
        groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.08 + scrollY * 0.2
      }
    }
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = 0.6 + Math.sin(t * 1.2) * 0.2
    }
  })

  return (
    <group ref={groupRef} scale={1.5}>
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.5}>
        {/* Phone body */}
        <RoundedBox args={[1, 2, 0.1]} radius={0.12} smoothness={6} castShadow>
          <meshPhysicalMaterial
            color={color}
            metalness={0.95}
            roughness={0.04}
            envMapIntensity={2}
            clearcoat={1}
            clearcoatRoughness={0.02}
          />
        </RoundedBox>

        {/* Screen face */}
        <RoundedBox args={[0.86, 1.82, 0.001]} radius={0.09} smoothness={4} position={[0, 0, 0.052]}>
          <meshPhysicalMaterial
            color="#000810"
            metalness={0}
            roughness={0}
            envMapIntensity={0.5}
            emissive="#0a1628"
            emissiveIntensity={0.8}
          />
        </RoundedBox>

        {/* Screen glow overlay */}
        <RoundedBox ref={glowRef} args={[0.84, 1.80, 0.001]} radius={0.09} smoothness={4} position={[0, 0, 0.054]}>
          <meshStandardMaterial
            color="#000"
            emissive="#1a6bff"
            emissiveIntensity={0.6}
            transparent
            opacity={0.25}
          />
        </RoundedBox>

        {/* Dynamic island pill */}
        <RoundedBox args={[0.18, 0.055, 0.005]} radius={0.025} position={[0, 0.85, 0.055]}>
          <meshBasicMaterial color="#000" />
        </RoundedBox>

        {/* Side buttons */}
        <RoundedBox args={[0.015, 0.16, 0.04]} radius={0.006} position={[0.51, 0.22, 0]}>
          <meshPhysicalMaterial color={color} metalness={1} roughness={0.05} />
        </RoundedBox>
        <RoundedBox args={[0.015, 0.1, 0.04]} radius={0.006} position={[0.51, -0.05, 0]}>
          <meshPhysicalMaterial color={color} metalness={1} roughness={0.05} />
        </RoundedBox>
        <RoundedBox args={[0.015, 0.22, 0.04]} radius={0.006} position={[-0.51, 0.1, 0]}>
          <meshPhysicalMaterial color={color} metalness={1} roughness={0.05} />
        </RoundedBox>

        {/* Lens group */}
        <group position={[-0.2, 0.7, -0.052]}>
          {[[-0.09, 0.09], [0.09, 0.09], [-0.09, -0.09]].map(([x, y], i) => (
            <mesh key={i} position={[x, y, 0]}>
              <circleGeometry args={[0.072, 32]} />
              <meshPhysicalMaterial
                color="#0a0a0a"
                metalness={0}
                roughness={0}
                clearcoat={1}
                clearcoatRoughness={0}
              />
            </mesh>
          ))}
          <RoundedBox args={[0.38, 0.38, 0.01]} radius={0.08} position={[0, 0, -0.01]}>
            <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} />
          </RoundedBox>
        </group>
      </Float>

      {/* Reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <planeGeometry args={[8, 8]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={512}
          mixBlur={0.8}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050510"
          metalness={0.7}
        />
      </mesh>

      <Sparkles count={50} scale={4} size={1.5} speed={0.25} opacity={0.4} color="#2997ff" />

      <Environment preset="city" />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={2} color="#ffffff" castShadow />
      <pointLight position={[-3, 2, 3]} intensity={1.5} color="#2997ff" />
      <pointLight position={[3, -1, -3]} intensity={0.8} color="#bf5af2" />
    </group>
  )
}
