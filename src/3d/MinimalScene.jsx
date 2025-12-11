import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'
import { useRef } from 'react'

function SpinningSculpture() {
  const meshRef = useRef(null)

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime()
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(t * 0.6) * 0.5
      meshRef.current.rotation.y = t * 0.7
    }
    // Gentle camera drift
    camera.position.x = Math.sin(t * 0.3) * 4.2
    camera.position.z = 7 + Math.cos(t * 0.35) * 1.5
    camera.lookAt(0, 0, 0)
  })

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} castShadow>
        <torusKnotGeometry args={[1.1, 0.32, 180, 24]} />
        <meshStandardMaterial
          color="#8b5cf6"
          metalness={0.35}
          roughness={0.2}
          emissive="#a78bfa"
          emissiveIntensity={0.18}
        />
      </mesh>
    </Float>
  )
}

export default function MinimalScene() {
  return (
    <div className="h-96 w-full overflow-hidden rounded-3xl border border-white/50 bg-white/60 shadow-soft backdrop-blur">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#f8fafc']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 8, 6]} intensity={1.3} castShadow />
        <SpinningSculpture />
        <Environment preset="studio" />
        <OrbitControls enablePan={false} enableZoom={false} />
      </Canvas>
    </div>
  )
}

