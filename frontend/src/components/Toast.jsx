import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose, message]);

  if (!message) return null;

  const isError = type === 'error';
  const Icon = isError ? AlertCircle : CheckCircle2;
  const color = isError ? 'var(--danger)' : 'var(--success)';

  const style = {
    position: 'fixed',
    bottom: '40px',
    right: '40px',
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid var(--glass-border)',
    borderRadius: '12px',
    padding: '16px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 9999,
    animation: 'slideUpFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
  };

  return (
    <>
      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      <div style={style}>
        <div style={{ color: color, display: 'flex', alignItems: 'center' }}>
          <Icon size={20} />
        </div>
        <div style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-primary)', fontFamily: 'Outfit, sans-serif' }}>
          {message}
        </div>
      </div>
    </>
  );
}
