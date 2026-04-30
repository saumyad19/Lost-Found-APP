import React, { useState } from 'react';
import { Search, XCircle } from 'lucide-react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="glass-panel"
      style={{ 
        display: 'flex', 
        width: '100%', 
        position: 'relative', 
        height: '56px',
        borderRadius: '16px',
        transition: 'all 0.3s ease',
        boxShadow: isFocused ? '0 0 0 3px rgba(255,255,255,0.05)' : 'var(--shadow-sm)'
      }}
    >
      <div style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: isFocused ? 'var(--text-primary)' : 'var(--text-muted)', transition: 'color 0.2s' }}>
        <Search size={20} />
      </div>
      
      <input 
        type="text" 
        placeholder="Search by name, location, or type..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          width: '100%',
          height: '100%',
          padding: '0 60px 0 52px',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-primary)',
          fontSize: '16px',
          outline: 'none',
          fontFamily: 'Outfit, sans-serif'
        }}
      />
      
      {query && (
        <button 
          type="button" 
          onClick={handleClear}
          className="btn-ghost"
          style={{
            position: 'absolute',
            right: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '6px 12px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
          onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          <XCircle size={14} />
          Clear
        </button>
      )}
    </form>
  );
}
