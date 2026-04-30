import React, { useState } from 'react';
import { LayoutGrid, CheckCircle, Search } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [hoveredTab, setHoveredTab] = useState(null);

  const items = [
    { id: 'all', icon: LayoutGrid, label: 'All Items' },
    { id: 'found', icon: CheckCircle, label: 'Found Items' },
    { id: 'lost', icon: Search, label: 'Lost Items' }
  ];

  const sidebarStyle = {
    position: 'fixed',
    top: '64px',
    left: 0,
    bottom: 0,
    width: '240px',
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    borderRight: '1px solid var(--border)',
    padding: '32px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    zIndex: 90
  };

  return (
    <aside style={sidebarStyle} className="sidebar-desktop">
      <style>{`
        @media (max-width: 1024px) {
          .sidebar-desktop { width: 80px !important; padding: 32px 12px !important; }
          .sidebar-desktop span { display: none; }
          .sidebar-item { justify-content: center !important; }
        }
        @media (max-width: 640px) {
          .sidebar-desktop { display: none !important; }
        }
      `}</style>
      
      <div className="label" style={{ paddingLeft: '12px', marginBottom: '8px' }}>Dashboard</div>
      
      {items.map((item) => {
        const isActive = activeTab === item.id;
        const isHovered = hoveredTab === item.id;
        const Icon = item.icon;
        
        return (
          <button
            key={item.id}
            className="sidebar-item"
            onClick={() => setActiveTab(item.id)}
            onMouseEnter={() => setHoveredTab(item.id)}
            onMouseLeave={() => setHoveredTab(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              height: '44px',
              padding: '0 12px',
              borderRadius: '8px',
              background: isActive ? 'var(--bg-tertiary)' : (isHovered ? 'rgba(255,255,255,0.03)' : 'transparent'),
              border: isActive ? '1px solid var(--border)' : '1px solid transparent',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: '15px',
              fontWeight: '500',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {isActive && (
              <div style={{ position: 'absolute', left: 0, top: '20%', bottom: '20%', width: '3px', background: 'var(--text-primary)', borderRadius: '0 4px 4px 0' }} />
            )}
            <Icon size={18} style={{ zIndex: 1 }} />
            <span style={{ zIndex: 1, fontFamily: 'Outfit, sans-serif' }}>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
