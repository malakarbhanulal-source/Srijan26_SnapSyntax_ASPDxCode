import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function RealisticEarth({ 
  interactive = true, 
  autoRotateSpeed = 0.005, 
  hoverRotateSpeed = 0.05,
  onClickAction = null 
}) {
  const meshRef = useRef();
  const groupRef = useRef();
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const rotationSpeed = useRef(autoRotateSpeed);

  // Textures from public/textures/
  const [colorMap, normalMap, specularMap, emissiveMap] = useTexture([
    '/textures/earth-color.jpg',
    '/textures/earth-topology.png',
    '/textures/earth-water.png',
    '/textures/earth-night.jpg'
  ]);

  useEffect(() => {
    if (interactive) {
      document.body.style.cursor = hovered ? 'pointer' : 'auto';
    }
  }, [hovered, interactive]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // 1. Base Rotation Logic
    const targetSpeed = hovered ? hoverRotateSpeed : autoRotateSpeed;
    rotationSpeed.current = THREE.MathUtils.lerp(rotationSpeed.current, targetSpeed, 0.05);
    meshRef.current.rotation.y += rotationSpeed.current;

    // 2. Click Interaction (Spin/Pulse)
    if (clicked) {
      meshRef.current.rotation.y += 0.15; // Extra fast spin
      const pulseScale = 1.15 + Math.sin(state.clock.elapsedTime * 15) * 0.05;
      meshRef.current.scale.lerp(new THREE.Vector3(pulseScale, pulseScale, pulseScale), 0.2);
    } else {
      // 3. Hover Scale & Glow
      const targetScale = hovered ? 1.08 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    // 4. Emissive Intensity Lerp
    if (materialRef.current) {
      const targetEmissive = hovered ? 1.8 : clicked ? 2.5 : 1.0;
      materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        materialRef.current.emissiveIntensity, 
        targetEmissive, 
        0.1
      );
    }

    // 5. Parallax for Group based on mouse
    if (groupRef.current) {
        const mouseX = (state.pointer.x * Math.PI) / 8;
        const mouseY = (state.pointer.y * Math.PI) / 8;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY, 0.1);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.1);
    }
  });

  const handleClick = (e) => {
    if (!interactive) return;
    e.stopPropagation();
    setClicked(true);
    if (onClickAction) onClickAction();
    setTimeout(() => setClicked(false), 800); // 800ms pulse
  };

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => interactive && setHovered(true)}
        onPointerOut={() => interactive && setHovered(false)}
      >
        <sphereGeometry args={[2.2, 128, 128]} />
        <meshPhongMaterial
          ref={materialRef}
          map={colorMap}
          bumpMap={normalMap}
          bumpScale={0.02}
          specularMap={specularMap}
          specular={new THREE.Color(0x222222)}
          shininess={25}
          emissiveMap={emissiveMap}
          emissive={new THREE.Color(0x99ccff)}
          emissiveIntensity={1.0}
        />
      </mesh>
      
      {/* Subtle Atmospheric Glow Shell */}
      <mesh scale={[1.02, 1.02, 1.02]}>
        <sphereGeometry args={[2.2, 64, 64]} />
        <meshBasicMaterial
          color="#4488ff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
