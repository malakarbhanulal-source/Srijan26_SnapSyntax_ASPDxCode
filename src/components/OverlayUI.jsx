import React from 'react';

const phaseLabels = {
  tunnel: 'Entering the Cosmos...',
  flash:  'Breaking Through...',
  milkyway: 'The Milky Way',
  system: 'Our Solar System',
};

export default function OverlayUI({ phase, setPhase }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '2rem',
      fontFamily: "'Segoe UI', sans-serif",
      zIndex: 10,
    }}>
      {/* Top header */}
      <div>
        <h1 style={{
          fontSize: '1.8rem',
          fontWeight: 300,
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: 'rgba(200, 220, 255, 0.9)',
          textShadow: '0 0 20px rgba(100, 160, 255, 0.5)',
          margin: 0,
        }}>
          ✦ Space Exploration
        </h1>
        <p style={{
          fontSize: '0.85rem',
          letterSpacing: '0.2em',
          color: 'rgba(180, 200, 255, 0.5)',
          marginTop: '0.4rem',
        }}>
          {phaseLabels[phase] || ''}
        </p>
      </div>

      {/* Bottom controls */}
      <div style={{ pointerEvents: 'auto', display: 'flex', gap: '0.75rem' }}>
        {phase !== 'tunnel' && (
          <button onClick={() => setPhase('tunnel')} style={btnStyle}>
            ↺ Restart
          </button>
        )}
        {phase === 'tunnel' && (
          <button onClick={() => setPhase('flash')} style={btnStyle}>
            Skip Tunnel →
          </button>
        )}
        {phase === 'milkyway' && (
          <button onClick={() => setPhase('system')} style={btnStyle}>
            Skip Galaxy →
          </button>
        )}
      </div>
    </div>
  );
}

const btnStyle = {
  padding: '0.5rem 1.2rem',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '6px',
  color: 'rgba(200,220,255,0.9)',
  cursor: 'pointer',
  fontSize: '0.85rem',
  letterSpacing: '0.1em',
  backdropFilter: 'blur(8px)',
  transition: 'background 0.2s',
};
