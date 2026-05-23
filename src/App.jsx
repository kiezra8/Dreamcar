import { useApp, AppProvider } from './context/AppContext';
import Header from './components/Header';
import Home from './components/Home';
import Categories from './components/Categories';
import ProductDetail from './components/ProductDetail';
import Chat from './components/Chat';
import Account from './components/Account';
import Admin from './components/Admin';

/* ---- Toast Notifications ---- */
function Toasts() {
  const { toasts } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span style={{ fontSize: 16 }}>
            {t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ---- Bottom Navigation ---- */
function BottomNav() {
  const { currentPage, navigate, isAdmin } = useApp();

  const items = [
    {
      id: 'home',
      label: 'Home',
      page: 'home',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
    },
    {
      id: 'categories',
      label: 'Categories',
      page: 'categories',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
        </svg>
      ),
    },
    {
      id: 'chat',
      label: 'Chat',
      page: 'chat',
      badge: 0,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
    },
    {
      id: 'account',
      label: 'Account',
      page: 'account',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      ),
    },
  ];

  const active = ['detail', 'admin'].includes(currentPage)
    ? currentPage === 'admin' ? 'account' : 'home'
    : currentPage;

  return (
    <nav className="bottom-nav" id="bottom-nav" aria-label="Main navigation">
      {items.map(item => (
        <button
          key={item.id}
          id={`nav-${item.id}`}
          className={`nav-item${active === item.page ? ' active' : ''}`}
          onClick={() => navigate(item.page)}
          aria-label={item.label}
          aria-current={active === item.page ? 'page' : undefined}
        >
          <span className="nav-icon" style={{ position: 'relative' }}>
            {item.icon}
          </span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ---- Page Router ---- */
function PageRouter() {
  const { currentPage } = useApp();

  const showHeader = currentPage !== 'detail';

  return (
    <div className="app-shell" id="app-shell">
      <Toasts />
      {showHeader && <Header />}

      <main className="page-content" id="page-content" role="main">
        {currentPage === 'home'       && <Home />}
        {currentPage === 'categories' && <Categories />}
        {currentPage === 'chat'       && <Chat />}
        {currentPage === 'account'    && <Account />}
        {currentPage === 'admin'      && <Admin />}
        {currentPage === 'detail'     && <ProductDetail />}
      </main>

      <BottomNav />
    </div>
  );
}

/* ---- Root App ---- */
export default function App() {
  return (
    <AppProvider>
      <PageRouter />
    </AppProvider>
  );
}
