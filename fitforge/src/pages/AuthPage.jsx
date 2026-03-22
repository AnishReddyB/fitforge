import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Zap, Dumbbell, Users, ArrowLeft, Eye, EyeOff } from 'lucide-react';

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [selectedRole, setSelectedRole] = useState(null);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRole) return;
    login(selectedRole);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, position: 'relative' }}>
      {/* Background grid */}
      <div style={{ position: 'fixed', inset: 0, backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.4, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(249,115,22,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', width: '100%', maxWidth: 440 }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 28 }}>
          <ArrowLeft size={14} /> Back to home
        </button>

        <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 20, padding: '36px 32px' }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, background: 'var(--accent)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Zap size={22} color="white" />
            </div>
            <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 28, letterSpacing: '0.06em', marginBottom: 4 }}>FITFORGE</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Your virtual training platform</p>
          </div>

          {/* Tabs */}
          <div className="tab-nav" style={{ marginBottom: 28 }}>
            <button className={`tab-btn ${tab === 'login' ? 'active' : ''}`} onClick={() => setTab('login')}>Sign In</button>
            <button className={`tab-btn ${tab === 'signup' ? 'active' : ''}`} onClick={() => setTab('signup')}>Create Account</button>
          </div>

          {/* Role selector */}
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 10 }}>I am a</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { role: 'client', icon: Dumbbell, label: 'Member / Client', desc: 'I want to train' },
                { role: 'trainer', icon: Users, label: 'Personal Trainer', desc: 'I coach clients' },
              ].map(({ role, icon: Icon, label, desc }) => (
                <button key={role} onClick={() => setSelectedRole(role)}
                  style={{
                    background: selectedRole === role ? 'var(--accent-dim)' : 'var(--bg-card)',
                    border: `1px solid ${selectedRole === role ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 10, padding: '14px 12px', cursor: 'pointer', textAlign: 'left',
                    transition: 'all 0.2s', color: 'var(--text-primary)',
                  }}>
                  <Icon size={18} color={selectedRole === role ? 'var(--accent)' : 'var(--text-secondary)'} style={{ marginBottom: 8 }} />
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{desc}</div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {tab === 'signup' && (
              <div>
                <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Full Name</label>
                <input type="text" placeholder="Your full name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
            )}
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Email</label>
              <input type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} style={{ paddingRight: 40 }} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15, marginTop: 4, opacity: selectedRole ? 1 : 0.5 }}>
              {tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {!selectedRole && (
            <p style={{ fontSize: 12, color: 'var(--accent)', textAlign: 'center', marginTop: 12 }}>Please select your role above to continue</p>
          )}

          <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 20 }}>
            Demo: select a role and click {tab === 'login' ? 'Sign In' : 'Create Account'} — no real auth needed
          </p>
        </div>
      </div>
    </div>
  );
}
