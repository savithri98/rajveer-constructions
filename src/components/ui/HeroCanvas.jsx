import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';

function GlassBlock({ position, args, color, speed = 1.5, floatIntensity = 1 }) {
  const meshRef = useRef();

  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={floatIntensity}>
      <mesh ref={meshRef} position={position} castShadow>
        <boxGeometry args={args} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.25}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      {/* Wireframe outline */}
      <mesh position={position}>
        <boxGeometry args={args} />
        <meshBasicMaterial color="#ffffff" wireframe opacity={0.15} transparent />
      </mesh>
    </Float>
  );
}

function ArchitectureCluster() {
  const group = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = time * 0.06;
      group.current.position.y = Math.sin(time * 0.4) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <GlassBlock position={[0, 0, 0]} args={[2.5, 5, 1.8]} color="#ffffff" speed={1.5} floatIntensity={1} />
      <GlassBlock position={[2.8, 0.8, 0.8]} args={[1.2, 3.5, 1.2]} color="#a1a1aa" speed={2} floatIntensity={1.5} />
      <GlassBlock position={[-2.2, -0.5, 1.2]} args={[1.8, 2.2, 1.5]} color="#d4d4d8" speed={1} floatIntensity={0.8} />
      <GlassBlock position={[1.2, -1.5, -1.5]} args={[1, 1.8, 1]} color="#e4e4e7" speed={1.8} floatIntensity={1.2} />
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 1, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} color="#ffffff" />
          <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" castShadow />
          <pointLight position={[-5, 3, -5]} intensity={0.5} color="#d4d4d8" />

          <group scale={[1.8, 1.4, 1.4]}>
            <ArchitectureCluster />
          </group>

          <ContactShadows
            position={[0, -4.2, 0]}
            opacity={0.3}
            scale={15}
            blur={2.5}
            far={8}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
