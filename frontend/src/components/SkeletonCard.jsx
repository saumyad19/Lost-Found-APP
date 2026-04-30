import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="glass-panel" style={{
      padding: '24px',
      height: '240px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="shimmer" style={{ width: '60px', height: '28px', borderRadius: '8px' }} />
        <div className="shimmer" style={{ width: '80px', height: '14px', borderRadius: '4px' }} />
      </div>
      <div className="shimmer" style={{ width: '80%', height: '24px', borderRadius: '6px', marginTop: '8px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <div className="shimmer" style={{ width: '100%', height: '14px', borderRadius: '4px' }} />
        <div className="shimmer" style={{ width: '90%', height: '14px', borderRadius: '4px' }} />
        <div className="shimmer" style={{ width: '70%', height: '14px', borderRadius: '4px' }} />
      </div>
      <div style={{ borderTop: '1px solid var(--border)', marginTop: 'auto', paddingTop: '16px', display: 'flex', gap: '12px' }}>
        <div className="shimmer" style={{ width: '80px', height: '14px', borderRadius: '4px' }} />
        <div className="shimmer" style={{ width: '100px', height: '14px', borderRadius: '4px' }} />
      </div>
    </div>
  );
}
