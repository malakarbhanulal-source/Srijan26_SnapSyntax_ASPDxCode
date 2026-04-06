import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import StarTunnel from '../components/StarTunnel';
import MilkyWay from '../components/MilkyWay';
import Effects from '../components/Effects';
import Navigation from '../components/Navigation';
import ScrollIndicator from '../components/ScrollIndicator';

const phaseLabels = {
  tunnel:   'Entering the Cosmos...',
  flash:    'Breaking Through...',
  milkyway: 'The Milky Way',
  system:   'Entering the Solar System...',
};

export default function IntroPage() {
  const [phase, setPhase] = useState('tunnel');
  const navigate = useNavigate();

  const hasNavigated = useRef(false);

  // Skip intro if already seen in this session
  useEffect(() => {
    if (sessionStorage.getItem('hasSeenIntro')) {
      navigate('/explore', { replace: true });
    }
  }, [navigate]);

  // When we reach 'system', navigate to the explore page
  useEffect(() => {
    if (phase === 'system' && !hasNavigated.current) {
      hasNavigated.current = true;
      sessionStorage.setItem('hasSeenIntro', 'true');
      console.log('Intro complete. Transitioning to Solar System...');
      const t = setTimeout(() => navigate('/explore'), 2500); 
      return () => clearTimeout(t);
    }
  }, [phase, navigate]);

  return (
    <div style={{ 
      width: '100vw', height: '100vh', 
      background: '#000', 
      position: 'relative', 
      overflow: 'hidden' 
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75, near: 0.1, far: 5000 }}
        gl={{ antialias: true }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <color attach="background" args={['#000005']} />
        <ambientLight intensity={0.15} />

        <Suspense fallback={null}>
          {(phase === 'tunnel' || phase === 'flash') && (
            <StarTunnel phase={phase} onComplete={() => setPhase('flash')} />
          )}
          {phase === 'milkyway' && (
            <MilkyWay onComplete={() => setPhase('system')} />
          )}
          <Effects phase={phase} onFlashComplete={() => setPhase('milkyway')} />
        </Suspense>
      </Canvas>

      <ScrollIndicator />

      {/* Overlay HUD */}
      <div style={{
        position: 'absolute', inset: 0,
        pointerEvents: 'none',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '2.5rem',
        zIndex: 10,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}>
        {/* Bottom controls */}
        <div style={{ pointerEvents: 'auto', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {phase !== 'tunnel' && phase !== 'system' && (
            <HudButton onClick={() => setPhase('tunnel')}>↺ Restart</HudButton>
          )}
          {phase === 'tunnel' && (
            <HudButton onClick={() => setPhase('flash')}>Skip Tunnel →</HudButton>
          )}
          {phase === 'milkyway' && (
            <HudButton onClick={() => setPhase('system')}>Enter Solar System →</HudButton>
          )}
        </div>
      </div>
    </div>
  );
}

function HudButton({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '0.5rem 1.2rem',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.18)',
      borderRadius: '8px',
      color: 'rgba(200,220,255,0.9)',
      cursor: 'pointer',
      fontSize: '0.82rem',
      letterSpacing: '0.1em',
      backdropFilter: 'blur(8px)',
      fontFamily: 'inherit',
      transition: 'background 0.2s, border-color 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.background = 'rgba(80,140,255,0.15)'}
    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
    >
      {children}
    </button>
  );
}
