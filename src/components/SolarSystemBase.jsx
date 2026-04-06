import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function OrbitRing({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.03, radius + 0.03, 96]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.12} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Planet({ orbitRadius, size, color, speed, tilt = 0 }) {
  const groupRef = useRef();
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * speed;
    }
  });
  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      <mesh position={[orbitRadius, 0, 0]}>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
      </mesh>
      <OrbitRing radius={orbitRadius} />
    </group>
  );
}

export default function SolarSystemBase() {
  const sunRef = useRef();

  useFrame(({ clock }) => {
    if (sunRef.current) {
      sunRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group>
      {/* Sun */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.6, 48, 48]} />
        <meshStandardMaterial
          color="#ffcc00"
          emissive="#ff8800"
          emissiveIntensity={3}
          roughness={0.4}
          toneMapped={false}
        />
      </mesh>

      {/* Sun glow light */}
      <pointLight position={[0, 0, 0]} intensity={80} distance={120} color="#ffeeaa" />

      {/* Planets */}
      <Planet orbitRadius={3.5} size={0.3} color="#4488ff" speed={0.6} />
      <Planet orbitRadius={5.5} size={0.45} color="#cc4422" speed={0.35} tilt={0.1} />
      <Planet orbitRadius={8}   size={0.6}  color="#88aaff" speed={0.2} tilt={0.05} />
      <Planet orbitRadius={11}  size={0.55} color="#ffaa44" speed={0.12} tilt={0.08} />
    </group>
  );
}
