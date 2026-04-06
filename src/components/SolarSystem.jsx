import React, { useRef, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { PLANETS } from '../data/planets';

// ─── Background starfield ─────────────────────────────────────────────────────
function StarField() {
  const positions = React.useMemo(() => {
    const pos = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 600;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 600;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 600;
    }
    return pos;
  }, []);
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.25} color="#aac0ff" sizeAttenuation depthWrite={false} />
    </points>
  );
}

// ─── Sun ─────────────────────────────────────────────────────────────────────
function Sun({ isSelected, onClick }) {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    if (meshRef.current) meshRef.current.rotation.y = clock.getElapsedTime() * 0.05;
  });
  return (
    <mesh
      ref={meshRef}
      onClick={(e) => { e.stopPropagation(); onClick(PLANETS[0]); }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      <sphereGeometry args={[1.8, 48, 48]} />
      <meshStandardMaterial
        color="#ffcc00"
        emissive="#ff8800"
        emissiveIntensity={isSelected ? 5 : 3}
        toneMapped={false}
      />
    </mesh>
  );
}

// ─── Orbit Ring ───────────────────────────────────────────────────────────────
function OrbitRing({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.025, radius + 0.025, 128]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.07} side={THREE.DoubleSide} />
    </mesh>
  );
}

// ─── Planet ───────────────────────────────────────────────────────────────────
function Planet({ data, isSelected, onClick, onPositionUpdate }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += data.orbitSpeed * delta * 0.25;
    const x = Math.cos(angle.current) * data.orbitRadius;
    const z = Math.sin(angle.current) * data.orbitRadius;
    if (groupRef.current) groupRef.current.position.set(x, 0, z);
    if (meshRef.current) meshRef.current.rotation.y += data.rotSpeed * delta;
    if (onPositionUpdate) onPositionUpdate(data.id, x, 0, z);
  });

  return (
    <>
      <OrbitRing radius={data.orbitRadius} />
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onClick={(e) => { e.stopPropagation(); onClick(data); }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = 'auto')}
        >
          <sphereGeometry args={[data.size, 32, 32]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.color}
            emissiveIntensity={isSelected ? 0.5 : 0.05}
            roughness={0.7}
            metalness={0.15}
          />
        </mesh>

        {/* Saturn Rings */}
        {data.isRinged && (
          <mesh rotation={[Math.PI * 0.4, 0, 0]}>
            <ringGeometry args={[data.size * 1.4, data.size * 2.3, 64]} />
            <meshBasicMaterial color="#d4bf80" transparent opacity={0.55} side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Selection glow */}
        {isSelected && (
          <mesh>
            <sphereGeometry args={[data.size * 1.35, 32, 32]} />
            <meshBasicMaterial color={data.color} transparent opacity={0.12} side={THREE.BackSide} />
          </mesh>
        )}
      </group>
    </>
  );
}

// ─── Main SolarSystem Scene ───────────────────────────────────────────────────
export default function SolarSystem({ selectedPlanet, onPlanetClick }) {
  const { camera } = useThree();
  const controlsRef = useRef();
  const planetPositions = useRef({});

  const handlePositionUpdate = useCallback((id, x, y, z) => {
    planetPositions.current[id] = { x, y, z };
  }, []);

  // Focus camera on selected planet using GSAP
  useEffect(() => {
    if (!selectedPlanet || !controlsRef.current) return;

    const pos = selectedPlanet.id === 'sun'
      ? { x: 0, y: 0, z: 0 }
      : (planetPositions.current[selectedPlanet.id] || { x: selectedPlanet.orbitRadius, y: 0, z: 0 });

    const dist = selectedPlanet.size * 7 + 4;
    const ctrl = controlsRef.current;
    ctrl.enabled = false;

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(ctrl.target);

    gsap.to(ctrl.target, {
      x: pos.x, y: pos.y, z: pos.z,
      duration: 2, ease: 'power2.inOut',
      onUpdate: () => ctrl.update(),
    });

    gsap.to(camera.position, {
      x: pos.x + dist,
      y: pos.y + dist * 0.6,
      z: pos.z + dist,
      duration: 2, ease: 'power2.inOut',
      onComplete: () => { ctrl.enabled = true; },
    });
  }, [selectedPlanet, camera]);

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[0, 0, 0]} intensity={120} distance={200} color="#ffeeaa" />

      <StarField />
      <Sun
        isSelected={selectedPlanet?.id === 'sun'}
        onClick={onPlanetClick}
      />

      {PLANETS.filter(p => p.orbitRadius > 0).map(planet => (
        <Planet
          key={planet.id}
          data={planet}
          isSelected={selectedPlanet?.id === planet.id}
          onClick={onPlanetClick}
          onPositionUpdate={handlePositionUpdate}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.06}
        minDistance={3}
        maxDistance={120}
      />

      <EffectComposer disableNormalPass>
        <Bloom intensity={1.2} luminanceThreshold={0.6} luminanceSmoothing={0.03} />
      </EffectComposer>
    </>
  );
}
