import React from 'react';
import Badge from './Badge';
import { MapPin, Phone } from 'lucide-react';

export default function ItemCard({ item, currentUserId, onEdit, onDelete }) {
  const isOwner = currentUserId === item.postedBy?._id;

  return (
    <>
      <style>{`
        .item-card-hover {
          padding: 24px;
          display: flex;
          flex-direction: column;
          height: 240px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .item-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--border-hover);
        }
      `}</style>
      <div className="glass-panel item-card-hover">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge type={item.type} />
          <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            {new Date(item.date).toLocaleDateString()}
          </span>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: '600', marginTop: '16px', marginBottom: '8px', lineHeight: '1.3' }}>
          {item.itemName}
        </h3>

        <p style={{ 
          fontSize: '14px', 
          color: 'var(--text-secondary)', 
          lineHeight: '1.6',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flex: 1
        }}>
          {item.description || 'No description provided.'}
        </p>

        <div style={{ height: '1px', background: 'var(--border)', margin: '16px 0' }} />

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '13px' }}>
            <MapPin size={14} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>{item.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '13px' }}>
            <Phone size={14} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100px' }}>{item.contactInfo}</span>
          </div>
        </div>

        {isOwner && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
            <button 
              onClick={() => onEdit(item)}
              className="btn-ghost"
              style={{ fontSize: '13px', padding: '6px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-tertiary)' }}
            >
              Edit
            </button>
            <button 
              onClick={() => onDelete(item._id)}
              className="btn-ghost"
              style={{ fontSize: '13px', padding: '6px 14px', borderRadius: '8px', color: 'var(--danger)', border: '1px solid transparent' }}
              onMouseOver={(e) => e.target.style.background = 'var(--lost-glow)'}
              onMouseOut={(e) => e.target.style.background = 'transparent'}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </>
  );
}
