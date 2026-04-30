import React from 'react';

export default function SegmentedControl({ value, onChange }) {
  const containerStyle = {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px'
  };

  const getButtonStyle = (type) => {
    const isSelected = value === type;
    const isLost = type === 'Lost';
    
    let bg = 'var(--bg-tertiary)';
    let color = 'var(--text-secondary)';
    let border = '1px solid var(--border)';

    if (isSelected) {
      if (isLost) {
        bg = '#FF444420';
        color = '#FF4444';
        border = '1px solid #FF444440';
      } else {
        bg = '#00C89620';
        color = '#00C896';
        border = '1px solid #00C89640';
      }
    }

    return {
      flex: 1,
      height: '44px',
      borderRadius: '8px',
      border,
      background: bg,
      color,
      fontWeight: '500',
      fontSize: '14px',
      transition: 'all 200ms ease'
    };
  };

  return (
    <div>
      <label className="label" style={{ display: 'block', marginBottom: '8px' }}>Type</label>
      <div style={containerStyle}>
        <button type="button" style={getButtonStyle('Lost')} onClick={() => onChange('Lost')}>
          Lost
        </button>
        <button type="button" style={getButtonStyle('Found')} onClick={() => onChange('Found')}>
          Found
        </button>
      </div>
    </div>
  );
}
