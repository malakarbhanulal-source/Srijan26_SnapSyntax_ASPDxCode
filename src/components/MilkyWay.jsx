import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';

const PARTICLE_COUNT = 35000;
const GALAXY_RADIUS = 70;
const ARMS = 5;

// Crisp, non-blooming background stars
function DeepSpaceStars() {
  const positions = useMemo(() => {
    const pos = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 1200;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1200;
    }
    return pos;
  }, []);

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.15} color="#aac0ff" transparent opacity={0.5} depthWrite={false} />
    </points>
  );
}

export default function MilkyWay({ onComplete }) {
  const pointsRef = useRef();
  const { camera } = useThree();
  const hasFired = useRef(false);

  // Sharp star texture
  const starTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    // Tighter white core for 'crystal clear' stars
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.1, 'rgba(255,255,255,0.7)');
    gradient.addColorStop(0.3, 'rgba(255,255,255,0.2)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    
    return new THREE.CanvasTexture(canvas);
  }, []);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    const coreColor = new THREE.Color('#ffffff'); 
    const innerColor = new THREE.Color('#ffcc99'); 
    const midColor = new THREE.Color('#7744ff'); 
    const edgeColor = new THREE.Color('#002288'); 

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      
      const r = Math.random();
      const radius = Math.pow(r, 2.0) * GALAXY_RADIUS; // Even thinner core distribution
      
      const armIndex = i % ARMS;
      const armAngle = (armIndex / ARMS) * Math.PI * 2;
      const spinAngle = radius * 0.45; 
      
      const spreadCurve = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1);
      const scatterX = spreadCurve * (radius * 0.12 + 0.2);
      const scatterY = spreadCurve * (radius * 0.05 + 0.1); 
      const scatterZ = spreadCurve * (radius * 0.12 + 0.2);

      pos[i3]     = Math.cos(armAngle + spinAngle) * radius + scatterX;
      pos[i3 + 1] = scatterY;
      pos[i3 + 2] = Math.sin(armAngle + spinAngle) * radius + scatterZ;

      const ratio = radius / GALAXY_RADIUS;
      const mixed = new THREE.Color();
      
      if (ratio < 0.08) {
        mixed.lerpColors(coreColor, innerColor, ratio / 0.08);
      } else if (ratio < 0.35) {
        mixed.lerpColors(innerColor, midColor, (ratio - 0.08) / 0.27);
      } else {
        mixed.lerpColors(midColor, edgeColor, (ratio - 0.35) / 0.65);
      }
      
      mixed.lerp(new THREE.Color('#ffffff'), Math.random() * 0.05);

      col[i3]     = mixed.r;
      col[i3 + 1] = mixed.g;
      col[i3 + 2] = mixed.b;
    }
    return [pos, col];
  }, []);

  useEffect(() => {
    if (hasFired.current) return;
    hasFired.current = true;

    // Start with camera high above, angled down
    camera.position.set(0, 100, 120);
    camera.lookAt(0, 0, 0);

    const tl = gsap.timeline({
      onComplete: () => { if (onComplete) onComplete(); }
    });
    
    // Slower, more majestic zoom to maintain clarity
    tl.to(camera.position, { 
        y: 20, z: 45, 
        duration: 5.0, 
        ease: 'power2.inOut' 
    });
    tl.to(camera.position, { 
        y: 2, z: 12, 
        duration: 4.0, // Increased from 2.0 for cinematic delay
        ease: 'power3.in' 
    });

    if (pointsRef.current) {
        pointsRef.current.material.opacity = 0;
        gsap.to(pointsRef.current.material, { 
            opacity: 0.35, 
            duration: 4.0, 
            delay: 1.0 
        });
    }
  }, [camera, onComplete]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.015;
    }
  });

  return (
    <group>
      <DeepSpaceStars />
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.5}
          map={starTexture}
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
          toneMapped={true}
        />
      </points>
    </group>
  );
}
