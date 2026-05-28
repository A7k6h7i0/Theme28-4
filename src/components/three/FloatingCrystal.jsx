import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Environment, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'

export function FloatingCrystal({ color = '#2997ff', variant = 'diamond' }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.elapsedTime * 0.3
      meshRef.current.rotation.x = clock.elapsedTime * 0.12
    }
  })

  const geom =
    variant === 'diamond'   ? <octahedronGeometry args={[1.4, 0]} /> :
    variant === 'crystal'   ? <icosahedronGeometry args={[1.4, 1]} /> :
    variant === 'torus'     ? <torusKnotGeometry args={[0.9, 0.32, 128, 20]} /> :
                              <dodecahedronGeometry args={[1.4, 0]} />

  return (
    <group scale={1.1}>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={meshRef} castShadow>
          {geom}
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={0.5}
            chromaticAberration={0.06}
            anisotropy={0.2}
            distortion={0.1}
            distortionScale={0.3}
            temporalDistortion={0.04}
            iridescence={0.8}
            iridescenceIOR={1.2}
            iridescenceThicknessRange={[0, 1400]}
            color={color}
            envMapIntensity={1.5}
          />
        </mesh>
      </Float>

      <Sparkles count={60} scale={4.5} size={1.8} speed={0.35} opacity={0.5} color={color} />

      <Environment preset="studio" />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} />
      <pointLight position={[-3, 2, 3]} intensity={1.2} color={color} />
      <pointLight position={[3, -2, -3]} intensity={0.6} color="#bf5af2" />
    </group>
  )
}
