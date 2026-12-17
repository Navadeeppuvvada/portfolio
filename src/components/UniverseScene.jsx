import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Core() {
  const group = useRef()
  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x = state.pointer.y * 0.12
    group.current.rotation.z = state.pointer.x * 0.08
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial color="#35d9ff" wireframe transparent opacity={0.42} />
      </mesh>
      <mesh scale={0.92}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshBasicMaterial color="#727bff" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh scale={0.62}>
        <octahedronGeometry args={[1.45, 0]} />
        <meshBasicMaterial color="#f3f7ff" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  )
}

function Stars() {
  const points = useRef()
  const positions = Array.from({ length: 180 * 3 }, (_, i) => {
    const seed = (i * 16807) % 2147483647
    return ((seed / 2147483647) - 0.5) * 12
  })
  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.012
  })
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(positions), 3]} />
      </bufferGeometry>
      <pointsMaterial color="#74cdf5" size={0.018} transparent opacity={0.7} />
    </points>
  )
}

export default function UniverseScene({ intensive }) {
  if (!intensive) return <div className="scene-fallback" aria-hidden="true" />
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 42 }} gl={{ alpha: true, antialias: true }}>
      <Stars />
      <Core />
    </Canvas>
  )
}
