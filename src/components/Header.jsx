import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const { searchQuery, setSearchQuery, cartCount, navigate, currentPage, user } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="app-header">
      <div className="header-top">
        {/* Brand */}
        <button
          className="header-brand"
          onClick={() => navigate('home')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <div className="brand-icon">🏎️</div>
          <span className="brand-name">Dreamcar</span>
        </button>

        {/* Search */}
        <div className="header-search">
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>
          <input
            id="header-search-input"
            type="text"
            placeholder="Search cars…"
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); navigate('home'); }}
          />
        </div>

        {/* Actions */}
        <div className="header-actions">
          {/* Cart */}
          <button
            id="header-cart-btn"
            className="icon-btn"
            onClick={() => navigate('cart')}
            aria-label="View cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            {cartCount > 0 && <span className="badge">{cartCount > 9 ? '9+' : cartCount}</span>}
          </button>

          {/* Account */}
          <button
            id="header-account-btn"
            className="icon-btn"
            onClick={() => navigate('account')}
            aria-label="Account"
          >
            {user ? (
              <span style={{ fontSize: 16 }}>👤</span>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
