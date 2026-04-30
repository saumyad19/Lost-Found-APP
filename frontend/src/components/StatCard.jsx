import React from 'react';

export default function StatCard({ label, value }) {
  return (
    <div className="glass-panel" style={{
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative gradient blob */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-20%',
        width: '100px',
        height: '100px',
        background: 'var(--border-hover)',
        filter: 'blur(40px)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      
      <span className="label" style={{ zIndex: 1, color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ 
        fontSize: '40px', 
        fontWeight: '700', 
        lineHeight: '1', 
        fontFamily: 'Space Grotesk, sans-serif',
        zIndex: 1,
        background: 'linear-gradient(to right, var(--text-primary), var(--text-secondary))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>{value}</span>
    </div>
  );
}
