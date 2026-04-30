import React from 'react';

export default function Badge({ type }) {
  const isLost = type === 'Lost';
  
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    padding: '4px 10px',
    borderRadius: '6px',
    fontWeight: '700',
    backgroundColor: isLost ? 'var(--lost-glow)' : 'var(--found-glow)',
    color: isLost ? 'var(--lost-color)' : 'var(--found-color)',
    border: `1px solid ${isLost ? 'rgba(255, 42, 95, 0.2)' : 'rgba(0, 208, 158, 0.2)'}`,
    animation: 'appear 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
    backdropFilter: 'blur(4px)',
    fontFamily: 'Outfit, sans-serif'
  };

  return (
    <>
      <style>{`
        @keyframes appear {
          from { opacity: 0; transform: translateY(4px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      <div style={style}>{type}</div>
    </>
  );
}
