import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'

export default function Viewer({
  children,
  className = '',
  fov = 45,
  cam = [0, 0, 6],
  controls = false,
  style,
}) {
  return (
    <div className={`canvas-wrap ${className}`} style={style}>
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        shadows
      >
        <PerspectiveCamera makeDefault position={cam} fov={fov} />
        <color attach="background" args={['transparent']} />
        <Suspense fallback={null}>
          {children}
        </Suspense>
        {controls && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.6}
            maxPolarAngle={Math.PI / 1.7}
            minPolarAngle={Math.PI / 3.5}
          />
        )}
      </Canvas>
    </div>
  )
}
