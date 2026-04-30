import React from 'react';
import SegmentedControl from './SegmentedControl';
import { X, Box } from 'lucide-react';

export default function AddItemPanel({ isOpen, onClose, formData, setFormData, onSubmit, editingItem }) {
  if (!isOpen) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(5, 5, 5, 0.6)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'flex-end',
    animation: 'fadeInOverlay 300ms ease'
  };

  const panelStyle = {
    width: '100%',
    maxWidth: '500px',
    background: 'var(--glass-bg)',
    borderLeft: '1px solid var(--glass-border)',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
    height: '100%',
    padding: '40px 32px',
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideInRight 400ms cubic-bezier(0.16, 1, 0.3, 1)'
  };

  const onFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onTypeChange = (val) => {
    setFormData({ ...formData, type: val });
  };

  return (
    <>
      <style>{`
        @keyframes fadeInOverlay {
          from { background: rgba(5, 5, 5, 0); backdrop-filter: blur(0px); }
          to { background: rgba(5, 5, 5, 0.6); backdrop-filter: blur(8px); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
      <div style={overlayStyle} onClick={(e) => { if(e.target === e.currentTarget) onClose(); }}>
        <div style={panelStyle} className="glass-panel" style={{...panelStyle, borderRadius: '24px 0 0 24px'}}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <Box size={20} color="var(--accent)" />
                <h2 style={{ fontSize: '28px', fontWeight: '700', lineHeight: 1 }}>{editingItem ? 'Edit item' : 'Report an item'}</h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Fill out the details below to log the item in the network.</p>
            </div>
            
            <button onClick={onClose} className="btn-ghost" style={{ padding: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--border)' }}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
            <div style={{ marginBottom: '24px' }}>
              <SegmentedControl value={formData.type} onChange={onTypeChange} />
            </div>
            
            <div className="input-group">
              <label className="label">Item Name</label>
              <input type="text" name="itemName" placeholder="e.g. Blue Hydroflask" value={formData.itemName} onChange={onFormChange} className="input-field" required />
            </div>

            <div className="input-group">
              <label className="label">Location</label>
              <input type="text" name="location" placeholder="e.g. Science Library, 2nd Floor" value={formData.location} onChange={onFormChange} className="input-field" required />
            </div>

            <div className="input-group">
              <label className="label">Contact Info</label>
              <input type="text" name="contactInfo" placeholder="Email or Phone Number" value={formData.contactInfo} onChange={onFormChange} className="input-field" required />
            </div>

            <div className="input-group" style={{ flex: 1 }}>
              <label className="label">Description & details</label>
              <textarea name="description" placeholder="Any distinguishing marks, colors, brand names, etc." value={formData.description} onChange={onFormChange} className="input-field" style={{ height: '120px', resize: 'none' }}></textarea>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
              <button type="submit" className="btn-primary" style={{ height: '54px', fontSize: '16px' }}>
                {editingItem ? 'Update Report' : 'Submit Report'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
