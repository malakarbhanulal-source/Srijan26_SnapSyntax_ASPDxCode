import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import SolarSystem from '../components/SolarSystem';
import Sidebar from '../components/Sidebar';
import ModernNavbar from '../components/ModernNavbar';
import Lenis from 'lenis';

export default function ExplorePage() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const lenisRef = useRef();

  // Lenis smooth scroll (applies to sidebar panel scrolling)
  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });
    lenisRef.current = lenis;
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handlePlanetClick = (planet) => {
    setSelectedPlanet(planet);
    setSidebarOpen(true);
  };

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      background: '#000008', 
      position: 'relative', 
      overflow: 'hidden' 
    }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 22, 45], fov: 60, near: 0.1, far: 2000 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <SolarSystem
            selectedPlanet={selectedPlanet}
            onPlanetClick={handlePlanetClick}
          />
        </Suspense>
      </Canvas>

      {/* Modern Unified Navigation */}
      <ModernNavbar active="EXPLORE" onExploreClick={() => setSidebarOpen(true)} />

      {!sidebarOpen && (
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          textAlign: 'center',
          zIndex: 30,
          fontFamily: "'Segoe UI', system-ui, sans-serif",
          animation: 'fadeInUp 1s ease forwards',
        }}>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(140,180,255,0.45)', letterSpacing: '0.2em' }}>
            CLICK ANY PLANET TO EXPLORE
          </p>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.68rem', color: 'rgba(140,180,255,0.25)', letterSpacing: '0.15em' }}>
            SCROLL TO ZOOM · DRAG TO ORBIT
          </p>
        </div>
      )}

      {/* Glassmorphism Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        selectedPlanet={selectedPlanet}
        onSelectPlanet={handlePlanetClick}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
