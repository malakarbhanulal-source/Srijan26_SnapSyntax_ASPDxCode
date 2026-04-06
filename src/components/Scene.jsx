import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import StarTunnel from './StarTunnel';
import Effects from './Effects';
import MilkyWay from './MilkyWay';
import SolarSystemBase from './SolarSystemBase';

export default function Scene({ phase, setPhase }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 5000 }}
      gl={{ antialias: true }}
      style={{ width: '100vw', height: '100vh' }}
    >
      <color attach="background" args={['#000000']} />
      <ambientLight intensity={0.2} />

      <Suspense fallback={null}>
        {/* Phase 1: Star Tunnel */}
        {(phase === 'tunnel' || phase === 'flash') && (
          <StarTunnel
            phase={phase}
            onComplete={() => setPhase('flash')}
          />
        )}

        {/* Phase 2: Milky Way */}
        {phase === 'milkyway' && (
          <MilkyWay onComplete={() => setPhase('system')} />
        )}

        {/* Phase 3: Solar System */}
        {phase === 'system' && <SolarSystemBase />}

        {/* Post Processing - always active */}
        <Effects
          phase={phase}
          onFlashComplete={() => setPhase('milkyway')}
        />
      </Suspense>
    </Canvas>
  );
}
