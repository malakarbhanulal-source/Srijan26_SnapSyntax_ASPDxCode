import React, { useEffect, useRef, useState } from 'react';
import { PLANETS } from '../data/planets';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense } from 'react';
import * as THREE from 'three';

const TYPE_COLORS = {
  Star: '#ffcc00',
  Terrestrial: '#44aaff',
  'Gas Giant': '#ff9944',
  'Ice Giant': '#66ccff',
};

// ─── Realistic Earth ──────────────────────────────────────────────────────────
function RealisticEarth({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap, normalMap, specularMap, emissiveMap] = useTexture([
    '/textures/earth-color.jpg',
    '/textures/earth-topology.png',
    '/textures/earth-water.png',
    '/textures/earth-night.jpg'
  ]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    // Smooth Scale & Glow Intensification on Hover
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 1.5 : 0.8;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial 
          ref={materialRef}
          map={colorMap}
          bumpMap={normalMap}
          bumpScale={0.015}
          specularMap={specularMap}
          specular={new THREE.Color(0x333333)}
          shininess={15}
          emissiveMap={emissiveMap}
          emissive={new THREE.Color(0xffffee)}
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Moon/Mercury ──────────────────────────────────────────────────────────
function RealisticMoon({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const texture = useTexture('/textures/moon.jpg');

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    // Smooth Scale & Glow Intensification on Hover
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.45 : 0.0;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial 
          ref={materialRef}
          map={texture}
          bumpMap={texture}
          bumpScale={0.12}
          shininess={1}
          emissive={new THREE.Color(0x555555)}
          emissiveIntensity={0}
        />
      </mesh>
    </group>
  );
}


// ─── Realistic Jupiter ──────────────────────────────────────────────────────────
function RealisticJupiter({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const texture = useTexture('/textures/jupiter.jpg');

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    // Smooth Scale & Glow Intensification on Hover
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.25 : 0.0;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial 
          ref={materialRef}
          map={texture}
          shininess={6}
          emissive={new THREE.Color(0xffffee)}
          emissiveIntensity={0}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Mars ─────────────────────────────────────────────────────────────
function RealisticMars({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap] = useTexture([
    '/textures/mars_color.jpg'
  ]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    // Smooth Scale & Glow Intensification on Hover
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.35 : 0.0;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial 
          ref={materialRef}
          map={colorMap}
          bumpMap={colorMap}
          bumpScale={0.005}
          shininess={4}
          emissive={new THREE.Color(0xff8844)}
          emissiveIntensity={0}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Venus ──────────────────────────────────────────────────────────
function RealisticVenus({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const halo1Ref = useRef();
  const halo2Ref = useRef();
  const halo3Ref = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap] = useTexture(['/textures/venus_color.jpg']);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.6 : 0.25;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    
    // Animate multi-layer atmospheric haze
    if (halo1Ref.current) halo1Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
    if (halo2Ref.current) halo2Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
    if (halo3Ref.current) halo3Ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);

    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Dense Atmospheric Body */}
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial 
          ref={materialRef}
          map={colorMap}
          shininess={1}
          emissive={new THREE.Color(0xffbb33)}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Inner Bloom - White/Yellow Haze */}
      <mesh ref={halo1Ref}>
        <sphereGeometry args={[1.84, 64, 64]} />
        <meshBasicMaterial 
          color="#ffffaa" 
          transparent 
          opacity={0.15} 
          side={THREE.BackSide} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Mid Atmosphere - Golden Glow */}
      <mesh ref={halo2Ref}>
        <sphereGeometry args={[1.92, 64, 64]} />
        <meshBasicMaterial 
          color="#ffaa22" 
          transparent 
          opacity={0.12} 
          side={THREE.BackSide} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Outer Rim - Deep Orange Scattering */}
      <mesh ref={halo3Ref}>
        <sphereGeometry args={[2.1, 64, 64]} />
        <meshBasicMaterial 
          color="#ff6600" 
          transparent 
          opacity={0.08} 
          side={THREE.BackSide} 
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Uranus ──────────────────────────────────────────────────────────
function RealisticUranus({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap] = useTexture(['/textures/uranus_color.jpg']);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.2 : 0.05;
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Planet Sphere */}
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial
          ref={materialRef}
          map={colorMap}
          shininess={12}
          emissive={new THREE.Color(0x77cccc)}
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Uranus ring system — tilted ~97° like the real planet */}
      <mesh rotation={[Math.PI / 2.05, 0.3, 1.6]}>
        <ringGeometry args={[2.1, 2.18, 128]} />
        <meshBasicMaterial
          color="#aacccc"
          side={THREE.DoubleSide}
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.05, 0.3, 1.6]}>
        <ringGeometry args={[2.28, 2.33, 128]} />
        <meshBasicMaterial
          color="#99bbbb"
          side={THREE.DoubleSide}
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Neptune ──────────────────────────────────────────────────────────
function RealisticNeptune({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap] = useTexture(['/textures/neptune_color.jpg']);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.3 : 0.05;
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Planet Sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial
          ref={materialRef}
          map={colorMap}
          shininess={10}
          emissive={new THREE.Color(0x2244aa)}
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Wide flat equatorial ring system - nearly horizontal as in reference */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.15, 2.5, 128]} />
        <meshBasicMaterial
          color="#334466"
          side={THREE.DoubleSide}
          transparent
          opacity={0.35}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.85, 128]} />
        <meshBasicMaterial
          color="#223355"
          side={THREE.DoubleSide}
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.95, 3.05, 128]} />
        <meshBasicMaterial
          color="#445577"
          side={THREE.DoubleSide}
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Saturn ────────────────────────────────────────────────────────
function RealisticSaturn({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap, ringMap] = useTexture([
    '/textures/saturn_color.jpg',
    '/textures/saturn_ring.png',
  ]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 0.25 : 0.05;
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef} rotation={[0.35, 0, 0]}>
      {/* Planet Sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshPhongMaterial
          ref={materialRef}
          map={colorMap}
          shininess={8}
          emissive={new THREE.Color(0xaa8833)}
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Saturn ring system — wide, flat, textured, tilted */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 3.8, 128]} />
        <meshBasicMaterial
          map={ringMap}
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── Realistic Sun ──────────────────────────────────────────────────────────
function RealisticSun({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const corona1Ref = useRef();
  const corona2Ref = useRef();
  const corona3Ref = useRef();
  const [hovered, setHovered] = useState(false);

  const [colorMap] = useTexture(['/textures/sun_color.jpg']);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 2.5) * 0.15;
      const targetRotX = (state.pointer.y * Math.PI) / 6;
      const targetRotY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotY, 0.1);
    }

    const targetScale = hovered ? 1.1 : 1.0;
    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += 0.004;
    }

    // Animate corona layers - pulsing glow like real solar activity
    if (corona1Ref.current?.material) {
      corona1Ref.current.material.opacity = 0.22 + Math.sin(t * 1.3) * 0.07;
      const s1 = 1.0 + Math.sin(t * 0.9) * 0.015;
      corona1Ref.current.scale.setScalar(s1);
    }
    if (corona2Ref.current?.material) {
      corona2Ref.current.material.opacity = 0.12 + Math.sin(t * 0.8 + 1) * 0.05;
      const s2 = 1.0 + Math.sin(t * 0.6 + 2) * 0.022;
      corona2Ref.current.scale.setScalar(s2);
    }
    if (corona3Ref.current?.material) {
      corona3Ref.current.material.opacity = 0.06 + Math.sin(t * 0.5 + 2.5) * 0.03;
      const s3 = 1.0 + Math.sin(t * 0.4 + 0.5) * 0.03;
      corona3Ref.current.scale.setScalar(s3);
    }
    if (materialRef.current) {
      // Subtle pulsing emissive simulating hot-spots
      materialRef.current.emissiveIntensity = 0.85 + Math.sin(t * 1.8) * 0.12 + (hovered ? 0.3 : 0);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solar Surface */}
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshStandardMaterial
          ref={materialRef}
          map={colorMap}
          emissiveMap={colorMap}
          emissive={new THREE.Color(0xff6600)}
          emissiveIntensity={0.85}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Inner corona - bright orange */}
      <mesh ref={corona1Ref}>
        <sphereGeometry args={[1.88, 32, 32]} />
        <meshBasicMaterial
          color="#ff8800"
          transparent
          opacity={0.22}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Mid corona - wider orange-red */}
      <mesh ref={corona2Ref}>
        <sphereGeometry args={[2.1, 32, 32]} />
        <meshBasicMaterial
          color="#ff4400"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Outer corona - faint red haze */}
      <mesh ref={corona3Ref}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial
          color="#cc2200"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// ─── 3D Hologram Planet ───────────────────────────────────────────────────────
function HologramPlanet({ planet }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Set cursor style when hovered
  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => { document.body.style.cursor = 'auto'; }
  }, [hovered]);

  useFrame((state) => {
    // Holographic bobbing hover effect
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      
      // Optional: Parallax effect on mouse movement
      const targetRotationX = (state.pointer.y * Math.PI) / 6;
      const targetRotationY = (state.pointer.x * Math.PI) / 6;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -targetRotationY, 0.1);
    }
    
    // Smooth Scale & Glow Intensification on Hover
    const targetScale = hovered ? 1.15 : 1.0;
    const targetEmissive = hovered ? 1.8 : 0.8;

    if (meshRef.current) {
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.15);
      meshRef.current.rotation.y += planet.rotSpeed || 0.02;
    }
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, targetEmissive, 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial 
          ref={materialRef}
          color={planet.color} 
          emissive={planet.emissive}
          emissiveIntensity={0.8}
          wireframe={true} // Movie style hologram
          transparent
          opacity={0.85}
        />
        {planet.isRinged && (
          <mesh rotation-x={Math.PI / 2.2}>
            <ringGeometry args={[2.5, 3.8, 48]} />
            <meshStandardMaterial color={planet.color} side={THREE.DoubleSide} wireframe transparent opacity={0.5} />
          </mesh>
        )}
      </mesh>
    </group>
  );
}

export default function Sidebar({ isOpen, selectedPlanet, onSelectPlanet, onClose }) {
  const scrollRef = useRef();

  // Scroll list back to top when planet changes
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [selectedPlanet]);

  return (
    <>
      <style>
        {`
          @keyframes hologramAppear {
            0% { opacity: 0; transform: translateY(15px) scale(0.98); filter: blur(4px) brightness(1.5); }
            100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px) brightness(1); }
          }
          .hologram-effect {
            animation: hologramAppear 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          }
          
          .stat-card {
            transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
          }
          .stat-card:hover {
            transform: translateY(-2px);
            box-shadow: inset 0 0 10px var(--neon-color), 0 0 15px var(--neon-color);
            border-color: var(--neon-border) !important;
          }
        `}
      </style>
      {/* Desktop sidebar */}
      <aside style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100vh',
        width: '320px',
        background: 'rgba(10, 20, 40, 0.7)', // Modern vibrant glass
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.12)',
        zIndex: 1100, // Higher than navbar (1000)
        boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.4)',
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }} className="sidebar-desktop">

        {/* Header */}
        <div style={{
          padding: '2.5rem 1.25rem 1.25rem', // Increased top padding for clarity
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, letterSpacing: '0.2em', color: 'rgba(180,210,255,0.9)', textTransform: 'uppercase' }}>
              {selectedPlanet ? 'Planet Databank' : 'Solar System'}
            </h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.72rem', color: 'rgba(140,170,220,0.5)', letterSpacing: '0.1em' }}>
              {selectedPlanet ? 'Detailed Analysis' : `${PLANETS.length} objects catalogued`}
            </p>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '6px',
            color: 'rgba(200,220,255,0.7)',
            cursor: 'pointer',
            padding: '0.35rem 0.65rem',
            fontSize: '0.85rem',
          }}>✕</button>
        </div>

        {/* Planet list - ONLY shown if no planet is selected */}
        {!selectedPlanet && (
          <div style={{ padding: '0.75rem', overflowY: 'auto', flex: 1 }}>
            {PLANETS.map(planet => (
              <button
                key={planet.id}
                onClick={() => onSelectPlanet(planet)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.6rem 0.75rem',
                  marginBottom: '0.4rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{planet.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 500, color: 'rgba(200,220,255,0.9)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {planet.name}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: TYPE_COLORS[planet.type] || '#aaa', marginTop: '0.1rem' }}>
                    {planet.type}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Planet detail panel */}
        {selectedPlanet && (
          <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }} className="hologram-effect">
            <button 
              onClick={() => onSelectPlanet(null)}
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#aaccff', cursor: 'pointer', marginBottom: '1.2rem', padding: '0.4rem 0.8rem', fontSize: '0.75rem', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <span>←</span> Back to System
            </button>
            <PlanetDetail planet={selectedPlanet} />
          </div>
        )}
      </aside>

      {/* Mobile bottom sheet */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: selectedPlanet ? '75vh' : '45vh',
        background: 'rgba(5, 10, 30, 0.75)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        transform: isOpen ? 'translateY(0)' : 'translateY(105%)',
        transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        borderRadius: '16px 16px 0 0',
      }} className="sidebar-mobile">
        
        {/* Handle + close */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem 0.5rem', flexShrink: 0 }}>
          <div style={{ width: '40px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.2)', margin: selectedPlanet ? '0' : '0 auto' }} />
          {selectedPlanet && (
            <button 
              onClick={() => onSelectPlanet(null)}
              style={{ background: 'none', border: 'none', color: '#aaccff', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              ← Back
            </button>
          )}
          <button onClick={onClose} style={{ position: 'absolute', right: '1rem', background: 'none', border: 'none', color: 'rgba(200,220,255,0.6)', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
          {/* Horizontal planet strip - ONLY shown if no planet selected */}
          {!selectedPlanet && (
            <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', overflowX: 'auto', flexShrink: 0 }}>
              {PLANETS.map(planet => (
                <button
                  key={planet.id}
                  onClick={() => onSelectPlanet(planet)}
                  style={{
                    flexShrink: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.5rem 0.75rem',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '10px',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: '1.4rem' }}>{planet.icon}</span>
                  <span style={{ fontSize: '0.62rem', color: 'rgba(200,220,255,0.7)', whiteSpace: 'nowrap' }}>{planet.name.split(' ').pop()}</span>
                </button>
              ))}
            </div>
          )}

          {/* Detail */}
          {selectedPlanet && (
             <div style={{ padding: '1rem', overflowY: 'auto' }} className="hologram-effect">
               <PlanetDetail planet={selectedPlanet} compact />
             </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Planet detail card ───────────────────────────────────────────────────────
function PlanetDetail({ planet, compact }) {
  const stats = [
    { label: 'Diameter',        value: planet.diameter },
    { label: 'Gravity',         value: planet.gravity },
    { label: 'Temperature',     value: planet.temperature },
    { label: 'Distance',        value: planet.distanceFromSun },
    { label: 'Moons',           value: planet.moons },
    { label: 'Type',            value: planet.type },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Centered Hologram Container */}
      <div style={{ position: 'relative', width: compact ? '160px' : '220px', height: compact ? '160px' : '220px', margin: '0 auto 1rem', cursor: 'grab' }}>
        {/* Soft Background Glow */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: compact ? '100px' : '150px', height: compact ? '100px' : '150px', 
          background: planet.color, filter: 'blur(45px)', opacity: 0.25, zIndex: 0,
          borderRadius: '50%'
        }} />
        
        <Canvas style={{ zIndex: 1, background: 'transparent' }} camera={{ position: [0, 0, 5.5], fov: 50 }}>
          <Suspense fallback={null}>
            {planet.name.toLowerCase() === 'earth' ? (
              <>
                <ambientLight intensity={0.02} />
                <directionalLight position={[-5, 3, 5]} intensity={2.5} />
                <RealisticEarth planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'mercury' || planet.name.toLowerCase() === 'moon' ? (
              <>
                <ambientLight intensity={0.02} />
                <directionalLight position={[4, 1, 3]} intensity={1.8} />
                <RealisticMoon planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'jupiter' ? (
              <>
                <ambientLight intensity={0.12} />
                <directionalLight position={[-7, 1, 6]} intensity={2.3} />
                <RealisticJupiter planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'mars' ? (
              <>
                <ambientLight intensity={0.08} />
                <directionalLight position={[6, 3, 5]} intensity={2.5} />
                <RealisticMars planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'venus' ? (
              <>
                <ambientLight intensity={0.12} />
                <directionalLight position={[-4, 4, 3]} intensity={2.8} />
                <RealisticVenus planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'uranus' ? (
              <>
                <ambientLight intensity={0.1} />
                <directionalLight position={[-5, 3, 4]} intensity={2.2} />
                <RealisticUranus planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'neptune' ? (
              <>
                <ambientLight intensity={0.08} />
                <directionalLight position={[-6, 2, 5]} intensity={2.4} />
                <RealisticNeptune planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'saturn' ? (
              <>
                <ambientLight intensity={0.1} />
                <directionalLight position={[-6, 2, 5]} intensity={2.8} />
                <RealisticSaturn planet={planet} />
              </>
            ) : planet.name.toLowerCase() === 'the sun' || planet.name.toLowerCase() === 'sun' ? (
              <>
                <ambientLight intensity={0.5} />
                <RealisticSun planet={planet} />
              </>
            ) : (
              <>
                <ambientLight intensity={1.5} />
                <pointLight position={[10, 10, 10]} intensity={2} />
                <HologramPlanet planet={planet} />
              </>
            )}
          </Suspense>
        </Canvas>
      </div>

      {/* Clean Futuristic Typography */}
      <h3 style={{ 
        margin: '0 0 0.5rem', 
        fontSize: compact ? '1.4rem' : '1.8rem', 
        fontWeight: 600, 
        color: 'rgba(230,245,255,1)', 
        textTransform: 'uppercase', 
        letterSpacing: '0.2rem', 
        textAlign: 'center', 
        fontFamily: "'Orbitron', 'Segoe UI', sans-serif" 
      }}>
        {planet.name}
      </h3>
      
      {/* Soft Glow Tag Badge */}
      <span style={{ 
        fontSize: '0.75rem', 
        padding: '0.35rem 1rem', 
        borderRadius: '20px', 
        background: `${TYPE_COLORS[planet.type]}15`, 
        color: TYPE_COLORS[planet.type], 
        border: `1px solid ${TYPE_COLORS[planet.type]}40`, 
        boxShadow: `0 0 12px ${TYPE_COLORS[planet.type]}30, inset 0 0 8px ${TYPE_COLORS[planet.type]}20`,
        display: 'inline-block', 
        marginBottom: '1.25rem', 
        textTransform: 'uppercase', 
        letterSpacing: '0.15em',
        fontWeight: 500
      }}>
        {planet.type}
      </span>
      
      {/* Soft Muted Description */}
      <p style={{ 
        fontSize: '0.82rem', 
        color: 'rgba(150,180,210,0.7)', 
        lineHeight: 1.6, 
        textAlign: 'center', 
        marginBottom: '2rem', 
        maxWidth: '95%', 
        fontWeight: 300 
      }}>
        {planet.description}
      </p>

      {/* 2-Column Data Grid with Glassmorphism */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', width: '100%' }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{
            '--neon-color': TYPE_COLORS[planet.type] + 'aa',
            '--neon-border': TYPE_COLORS[planet.type],
            padding: '0.85rem',
            background: 'rgba(10, 20, 40, 0.45)', // soft glass effect
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', flexDirection: 'column', gap: '0.3rem',
            position: 'relative', overflow: 'hidden'
          }}>
            {/* Very faint left border accent */}
            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '2px', background: TYPE_COLORS[planet.type], opacity: 0.4 }} />
            
            <div style={{ fontSize: '0.62rem', color: 'rgba(130,160,200,0.6)', textTransform: 'uppercase', letterSpacing: '0.15em', paddingLeft: '0.2rem' }}>
              {s.label}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(210,230,255,0.95)', fontWeight: 500, letterSpacing: '0.05em', paddingLeft: '0.2rem' }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
