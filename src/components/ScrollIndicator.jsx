import React from 'react';

export default function ScrollIndicator() {
  return (
    <div style={{
      position: 'absolute',
      right: '2.5rem',
      top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
      zIndex: 50,
      pointerEvents: 'none',
      opacity: 0.6
    }}>
      {/* Mouse Icon */}
      <div style={{
        width: '22px',
        height: '38px',
        border: '2px solid rgba(140, 180, 255, 0.6)',
        borderRadius: '11px',
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '6px'
      }}>
        <div style={{
          width: '4px',
          height: '6px',
          background: 'rgba(140, 180, 255, 0.8)',
          borderRadius: '2px',
          animation: 'scrollDown 1.5s infinite ease-out'
        }} />
      </div>
      
      {/* Dots and Arrow Line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
        <div style={{ width: '3px', height: '3px', background: 'rgba(140, 180, 255, 0.4)', borderRadius: '50%' }} />
        <div style={{ width: '3px', height: '3px', background: 'rgba(140, 180, 255, 0.2)', borderRadius: '50%' }} />
        <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, rgba(140,180,255,0.1), rgba(140,180,255,0.8))' }} />
        <div style={{
            width: 0, 
            height: 0, 
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '6px solid rgba(140, 180, 255, 0.8)'
        }} />
      </div>
    </div>
  );
}
