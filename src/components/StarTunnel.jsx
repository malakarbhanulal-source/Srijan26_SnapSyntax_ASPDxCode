import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

const STAR_COUNT = 10000;
const TUNNEL_LENGTH = 1200;

// Colors to match the reference wormhole
const palette = [
  new THREE.Color('#00ffff'), // Cyan
  new THREE.Color('#aa00ff'), // Purple
  new THREE.Color('#ff00aa'), // Hot Pink
  new THREE.Color('#ffaa00'), // Orange
  new THREE.Color('#0044ff'), // Deep Blue
  new THREE.Color('#ffffff')  // White core streaks
];

export default function StarTunnel({ phase, onComplete }) {
  const meshRef = useRef();
  const { camera } = useThree();
  const hasFired = useRef(false);

  const [matrices, colorArray] = useMemo(() => {
    const dummy = new THREE.Object3D();
    const mats = [];
    const cols = new Float32Array(STAR_COUNT * 3);
    
    for (let i = 0; i < STAR_COUNT; i++) {
      // Swirling math
      const z = -(Math.random() * TUNNEL_LENGTH);
      
      // Radius narrows slightly in the distance to force perspective, but mostly stays within a tube
      const radius = 2 + Math.random() * 25 + (z / TUNNEL_LENGTH) * 5; 
      
      // Swirl: angle depends heavily on Z to create the vortex shape
      const swirl = z * 0.015; 
      const theta = Math.random() * Math.PI * 2 + swirl;
      
      const x = radius * Math.cos(theta);
      const y = radius * Math.sin(theta);
      
      dummy.position.set(x, y, z);
      
      // Streaks point roughly down the Z axis, slightly angled to follow the swirl
      const tangX = -Math.sin(theta);
      const tangY = Math.cos(theta);
      dummy.lookAt(x + tangX * 0.1, y + tangY * 0.1, z - 1);
      
      // Random length for streaks to simulate fast motion blur
      const length = 5 + Math.random() * 35; 
      const thickness = 0.03 + Math.random() * 0.05;
      dummy.scale.set(thickness, thickness, length);
      
      dummy.updateMatrix();
      mats.push(dummy.matrix.clone());
      
      // Color assignment
      const baseColor = palette[Math.floor(Math.random() * palette.length)].clone();
      // Add slight white variance
      baseColor.lerp(new THREE.Color('#ffffff'), Math.random() * 0.4);
      
      // Multiply by 5.0 to push the RGB values well beyond 1.0 to trigger intense neon bloom
      cols[i * 3] = baseColor.r * 5.0;
      cols[i * 3 + 1] = baseColor.g * 5.0;
      cols[i * 3 + 2] = baseColor.b * 5.0;
    }
    return [mats, cols];
  }, []);

  // Set instance matrices and colors on mount
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    
    matrices.forEach((mat, i) => {
      mesh.setMatrixAt(i, mat);
      const color = new THREE.Color(colorArray[i*3], colorArray[i*3+1], colorArray[i*3+2]);
      mesh.setColorAt(i, color);
    });
    
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [matrices, colorArray]);

  // Reset camera when phase changes to tunnel
  useEffect(() => {
    if (phase !== 'tunnel') return;
    hasFired.current = false;
    camera.position.set(0, 0, 15);
    camera.lookAt(0, 0, -1);
  }, [phase, camera]);

  // Animate camera forward ONCE
  useEffect(() => {
    if (phase !== 'tunnel' || hasFired.current) return;
    hasFired.current = true;

    gsap.to(camera.position, {
      z: -(TUNNEL_LENGTH - 200),
      duration: 5.5,
      ease: 'power3.in',
      onComplete: () => { if (onComplete) onComplete(); },
    });

    // Fade out tunnel streaks before the flash hits peak
    if (meshRef.current) {
        gsap.to(meshRef.current.material, {
            opacity: 0,
            duration: 1.0,
            delay: 4.5,
            ease: 'power2.out'
        });
    }
  }, [phase, camera, onComplete]);

  // Rotate the entire tunnel gently to enhance the swirling effect
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.z -= delta * 0.8;
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, STAR_COUNT]}
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial 
        toneMapped={false} 
        transparent 
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </instancedMesh>
  );
}
