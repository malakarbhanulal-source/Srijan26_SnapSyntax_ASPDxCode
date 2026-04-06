import React from 'react';

export default function Navigation({ active = 'HOME' }) {
  const navItems = ['HOME', 'MISSION', 'GALAXY', 'ABOUT'];

  return (
    <nav style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      padding: '2.5rem',
      display: 'flex',
      justifyContent: 'center',
      gap: '3.5rem',
      zIndex: 50,
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      pointerEvents: 'auto',
    }}>
      {navItems.map((item) => (
        <div key={item} style={{
          position: 'relative',
          cursor: 'pointer',
          paddingBottom: '0.4rem',
        }}>
          <span style={{
            fontSize: '0.9rem',
            letterSpacing: '0.15em',
            color: active === item ? '#ffffff' : 'rgba(200, 220, 255, 0.5)',
            transition: 'color 0.3s',
            fontWeight: active === item ? 500 : 400
          }}>
            {item}
          </span>
          {active === item && (
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: '10%',
              width: '80%',
              height: '3px',
              background: '#2fd1d6',     // Cyan underline
              boxShadow: '0 0 10px rgba(47, 209, 214, 0.8)',
              borderRadius: '2px'
            }} />
          )}
        </div>
      ))}
    </nav>
  );
}
