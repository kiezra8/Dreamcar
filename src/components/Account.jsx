import { useState } from 'react';
import { useApp } from '../context/AppContext';

function LoginForm() {
  const { login, showToast } = useApp();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    if (!form.email || !form.password) { showToast('Please fill all fields', 'error'); return; }
    if (mode === 'register' && !form.name) { showToast('Name is required', 'error'); return; }
    login({ name: form.name || form.email.split('@')[0], email: form.email, password: form.password });
  };

  return (
    <div className="auth-wrap" id="auth-wrap">
      <div className="auth-logo">
        <div className="brand-icon" style={{ width: 52, height: 52, fontSize: 24, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🏎️</div>
        <h2>Welcome to Dreamcar</h2>
        <p>{mode === 'login' ? 'Sign in to your account' : 'Create a new account'}</p>
      </div>

      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {mode === 'register' && (
          <div className="form-group">
            <label className="form-label" htmlFor="auth-name">Full Name</label>
            <input
              id="auth-name"
              className="form-input"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handle}
            />
          </div>
        )}

        <div className="form-group">
          <label className="form-label" htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            className="form-input"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handle}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            className="form-input"
            name="password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handle}
          />
        </div>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-card)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
          💡 Use <strong style={{ color: 'var(--primary)' }}>admin@dreamcar.com</strong> to access the admin dashboard.
        </div>

        <button className="btn-full" id="auth-submit-btn" type="submit">
          {mode === 'login' ? '🔑 Sign In' : '✨ Create Account'}
        </button>
      </form>

      <div className="auth-switch">
        {mode === 'login' ? (
          <>Don't have an account? <button id="switch-to-register" onClick={() => setMode('register')}>Register</button></>
        ) : (
          <>Already have an account? <button id="switch-to-login" onClick={() => setMode('login')}>Sign In</button></>
        )}
      </div>
    </div>
  );
}

function UserProfile() {
  const { user, logout, navigate, isAdmin, cartCount } = useApp();

  const menuItems = [
    { icon: '🚗', iconBg: 'linear-gradient(135deg,#d4af37,#b8960c)', title: 'Browse Showroom', sub: 'Explore premium vehicles', action: () => navigate('home') },
    { icon: '🛒', iconBg: 'linear-gradient(135deg,#2980b9,#1a6a96)', title: 'My Enquiries', sub: `${cartCount} vehicle${cartCount !== 1 ? 's' : ''} in list`, action: () => navigate('cart') },
    { icon: '📋', iconBg: 'linear-gradient(135deg,#1a9e6a,#0d7a50)', title: 'Categories', sub: 'Supercars, EVs, Luxury & more', action: () => navigate('categories') },
    ...(isAdmin ? [{ icon: '⚙️', iconBg: 'linear-gradient(135deg,#7b5ea7,#5a3d8a)', title: 'Admin Dashboard', sub: 'Manage cars, categories & banners', action: () => navigate('admin') }] : []),
    { icon: '📞', iconBg: 'linear-gradient(135deg,#25d366,#128c7e)', title: 'Contact Us', sub: 'WhatsApp +256 702 370 441', action: () => window.open('https://wa.me/256702370441', '_blank') },
  ];

  return (
    <div className="account-page" id="account-page">
      {/* Hero */}
      <div className="account-hero">
        <div className="avatar">🏎️</div>
        <div className="account-name">{user.name}</div>
        <div className="account-email">{user.email}</div>
        {isAdmin && (
          <div className="account-admin-badge">
            <span>⚙️</span> Admin
          </div>
        )}
      </div>

      {/* Menu */}
      <div className="menu-section">
        <div className="menu-label">Quick Actions</div>
        {menuItems.map((item, i) => (
          <div
            className="menu-item"
            key={i}
            id={`menu-item-${i}`}
            onClick={item.action}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && item.action()}
          >
            <div className="menu-item-icon" style={{ background: item.iconBg }}>
              {item.icon}
            </div>
            <div className="menu-item-text">
              <div className="menu-item-title">{item.title}</div>
              <div className="menu-item-sub">{item.sub}</div>
            </div>
            <div className="menu-item-arrow">›</div>
          </div>
        ))}

        <div style={{ height: 16 }} />
        <div className="menu-label">Account</div>

        <div
          className="menu-item"
          id="logout-btn"
          onClick={logout}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && logout()}
          style={{ borderColor: 'rgba(231,76,60,0.3)' }}
        >
          <div className="menu-item-icon" style={{ background: 'linear-gradient(135deg,#c0392b,#96281b)' }}>
            🚪
          </div>
          <div className="menu-item-text">
            <div className="menu-item-title" style={{ color: '#e74c3c' }}>Sign Out</div>
            <div className="menu-item-sub">Log out of your account</div>
          </div>
          <div className="menu-item-arrow">›</div>
        </div>
      </div>

      {/* About */}
      <div style={{ margin: '0 16px 24px', padding: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>🏎️</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-primary)', marginBottom: 4 }}>Dreamcar</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Premium Car Showroom & Marketplace</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>v1.0.0 · © 2024 Dreamcar</div>
      </div>
    </div>
  );
}

export default function Account() {
  const { user } = useApp();
  return user ? <UserProfile /> : <LoginForm />;
}
