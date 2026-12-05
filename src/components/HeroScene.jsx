import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';

function WireSphere({ animate }) {
  const group = useRef(null);
  useFrame((_, delta) => {
    if (!animate || !group.current) return;
    group.current.rotation.y += delta * 0.16;
    group.current.rotation.x += delta * 0.045;
  });

  return (
    <group ref={group}>
      {/* Inner shell hides the back-facing wireframe for depth. */}
      <mesh>
        <sphereGeometry args={[1.29, 48, 48]} />
        <meshStandardMaterial color="#0d0d10" roughness={1} metalness={0} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.42, 3]} />
        <MeshDistortMaterial
          color="#b8f02a"
          wireframe
          distort={0.32}
          speed={1.35}
          transparent
          opacity={0.5}
          roughness={1}
        />
      </mesh>
    </group>
  );
}

function Particles({ count = 520, animate }) {
  const points = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.4 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!animate || !points.current) return;
    points.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#e6ffa6"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene({ animate = true }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 2, 4]} intensity={22} color="#b8f02a" distance={14} />
      <pointLight position={[-4, -2, 2]} intensity={8} color="#6f8b2a" distance={12} />
      <Float speed={animate ? 1.4 : 0} rotationIntensity={0.35} floatIntensity={0.9}>
        <WireSphere animate={animate} />
      </Float>
      <Particles animate={animate} />
      <Stars radius={30} depth={34} count={700} factor={2.2} saturation={0} fade speed={animate ? 0.5 : 0} />
    </Canvas>
  );
}
