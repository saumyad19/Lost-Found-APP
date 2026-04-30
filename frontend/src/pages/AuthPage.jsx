import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ShieldCheck } from 'lucide-react';
import api from '../utils/api';

export default function AuthPage({ initialTab = 'login' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { name, email, password } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const onSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (activeTab === 'register') {
        await api.post('/register', { name, email, password });
        setActiveTab('login');
        setFormData({ name: '', email: '', password: '' });
      } else {
        const res = await api.post('/login', { email, password });
        localStorage.setItem('token', res.data.token);
        try {
          const payload = JSON.parse(atob(res.data.token.split('.')[1]));
          localStorage.setItem('userId', payload.user.id);
        } catch (err) {}
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div 
        className="glass-panel animate-fade-in" 
        style={{ 
          display: 'flex', 
          width: '100%', 
          maxWidth: '1000px', 
          minHeight: '600px',
          overflow: 'hidden',
          padding: 0
        }}
      >
        {/* Left Visual Half */}
        <div style={{
          flex: 1.2,
          background: 'linear-gradient(135deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)',
          padding: '48px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden'
        }} className="auth-left">
          
          <style>{`
            @media (max-width: 860px) {
              .auth-left { display: none !important; }
            }
          `}</style>
          
          {/* Decorative background elements inside left panel */}
          <div style={{
            position: 'absolute', top: '-10%', left: '-10%', width: '300px', height: '300px',
            background: 'var(--found-glow)', filter: 'blur(80px)', borderRadius: '50%', zIndex: 0
          }}/>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
              <div style={{ background: 'var(--accent)', padding: '8px', borderRadius: '8px', color: 'var(--accent-text)' }}>
                <Sparkles size={20} />
              </div>
              <span style={{ fontSize: '18px', fontWeight: '700', letterSpacing: '-0.02em', color: '#fff' }}>CampusNet</span>
            </div>
            <h1 style={{ fontSize: '48px', fontWeight: '700', lineHeight: '1.1', maxWidth: '400px', color: '#fff', marginBottom: '16px' }}>
              Every lost thing <br/>
              <span style={{ color: 'var(--found-color)' }}>deserves to be found.</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '380px', lineHeight: '1.6' }}>
              Join the campus community network that helps reconnect students with their missing belongings seamlessly.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', flex: 1 }}>
              <div className="label" style={{ color: 'var(--text-muted)' }}>Items Found</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#fff', marginTop: '4px' }}>2.4k+</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', flex: 1 }}>
              <div className="label" style={{ color: 'var(--text-muted)' }}>Active Reports</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#fff', marginTop: '4px' }}>128</div>
            </div>
          </div>
        </div>

        {/* Right Auth Half */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'transparent',
          padding: '48px 32px'
        }}>
          <div style={{ width: '100%', maxWidth: '360px' }}>
            
            <div style={{ marginBottom: '32px', textAlign: 'center' }}>
              <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>
                {activeTab === 'login' ? 'Welcome back' : 'Create an account'}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                {activeTab === 'login' ? 'Enter your details to access your dashboard.' : 'Sign up to start reporting and finding items.'}
              </p>
            </div>

            <div style={{ display: 'flex', marginBottom: '32px', position: 'relative', background: 'var(--bg-tertiary)', borderRadius: '12px', padding: '4px' }}>
              <button 
                type="button"
                style={{ 
                  flex: 1, padding: '10px', fontSize: '14px', fontWeight: '600', 
                  color: activeTab === 'login' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: activeTab === 'login' ? 'var(--bg-secondary)' : 'transparent',
                  border: 'none', borderRadius: '8px', zIndex: 1,
                  boxShadow: activeTab === 'login' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => { setActiveTab('login'); setError(''); }}
              >
                Sign In
              </button>
              <button 
                type="button"
                style={{ 
                  flex: 1, padding: '10px', fontSize: '14px', fontWeight: '600', 
                  color: activeTab === 'register' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: activeTab === 'register' ? 'var(--bg-secondary)' : 'transparent',
                  border: 'none', borderRadius: '8px', zIndex: 1,
                  boxShadow: activeTab === 'register' ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => { setActiveTab('register'); setError(''); }}
              >
                Register
              </button>
            </div>

            <form onSubmit={onSubmit}>
              {activeTab === 'register' && (
                <div className="input-group">
                  <label className="label">Full Name</label>
                  <input type="text" name="name" placeholder="John Doe" value={name} onChange={onChange} className="input-field" required />
                </div>
              )}
              <div className="input-group">
                <label className="label">Email Address</label>
                <input type="email" name="email" placeholder="john@university.edu" value={email} onChange={onChange} className={`input-field ${error ? 'error' : ''}`} required />
              </div>
              <div className="input-group">
                <label className="label">Password</label>
                <input type="password" name="password" placeholder="••••••••" value={password} onChange={onChange} className={`input-field ${error ? 'error' : ''}`} required />
              </div>

              {error && (
                <div style={{ color: 'var(--danger)', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--lost-glow)', padding: '10px 12px', borderRadius: '8px' }}>
                  <ShieldCheck size={16} />
                  {error}
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ marginTop: '16px' }} disabled={isLoading}>
                {isLoading ? 'Processing...' : (activeTab === 'login' ? 'Sign in to account' : 'Create account')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
