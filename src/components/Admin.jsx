import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/carsData';

const ADMIN_TABS = ['Cars', 'Categories', 'Banners', 'Stats'];

/* ---- Modal shell ---- */
function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" id="admin-modal" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-sheet">
        <div className="modal-handle" />
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

/* ---- Car Form ---- */
function CarForm({ initial, onSave, onClose }) {
  const { categories } = useApp();
  const [form, setForm] = useState(initial || {
    name: '', brand: '', category: 'supercar', price: '', year: new Date().getFullYear(),
    image: '', description: '', badge: '',
    specs: { engine: '', power: '', torque: '', transmission: '', drive: '', topSpeed: '', zeroToSixty: '', fuelType: '', evRange: '', weight: '', color: '' },
    features: [],
    inStock: true, featured: false,
  });
  const [featInput, setFeatInput] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setSpec = (k, v) => setForm(f => ({ ...f, specs: { ...f.specs, [k]: v } }));

  const addFeat = () => {
    if (featInput.trim()) {
      setForm(f => ({ ...f, features: [...(f.features || []), featInput.trim()] }));
      setFeatInput('');
    }
  };

  const removeFeat = (i) => setForm(f => ({ ...f, features: f.features.filter((_, idx) => idx !== i) }));

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.brand || !form.price) return;
    onSave({ ...form, price: Number(form.price), year: Number(form.year) });
    onClose();
  };

  const displayCats = categories.filter(c => c.id !== 'all');

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="form-group">
        <label className="form-label">Car Name *</label>
        <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Ferrari SF90 Stradale" required />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="form-group">
          <label className="form-label">Brand *</label>
          <input className="form-input" value={form.brand} onChange={e => set('brand', e.target.value)} placeholder="Ferrari" required />
        </div>
        <div className="form-group">
          <label className="form-label">Year</label>
          <input className="form-input" type="number" value={form.year} onChange={e => set('year', e.target.value)} min="1900" max="2030" />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="form-group">
          <label className="form-label">Price (USD) *</label>
          <input className="form-input" type="number" value={form.price} onChange={e => set('price', e.target.value)} placeholder="625000" required />
        </div>
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
            {displayCats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Image URL</label>
        <input className="form-input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://..." />
      </div>
      <div className="form-group">
        <label className="form-label">Badge</label>
        <select className="form-select" value={form.badge || ''} onChange={e => set('badge', e.target.value)}>
          <option value="">None</option>
          <option value="new">✦ New</option>
          <option value="hot">🔥 Hot</option>
          <option value="ev">⚡ EV</option>
          <option value="classic">🏅 Classic</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={form.description} onChange={e => set('description', e.target.value)} placeholder="Vehicle description…" rows={3} />
      </div>

      {/* Key Specs */}
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Key Specs</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          ['engine','Engine'],['power','Power'],['torque','Torque'],['transmission','Transmission'],
          ['drive','Drive'],['topSpeed','Top Speed'],['zeroToSixty','0-60 mph'],['fuelType','Fuel Type'],
          ['evRange','EV Range'],['weight','Weight'],['color','Color'],
        ].map(([k, label]) => (
          <div className="form-group" key={k}>
            <label className="form-label">{label}</label>
            <input className="form-input" style={{ height: 38, fontSize: 12 }} value={form.specs?.[k] || ''} onChange={e => setSpec(k, e.target.value)} placeholder={label} />
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="form-group">
        <label className="form-label">Features</label>
        <div style={{ display: 'flex', gap: 6 }}>
          <input className="form-input" style={{ flex: 1 }} value={featInput} onChange={e => setFeatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addFeat())} placeholder="Add feature…" />
          <button type="button" className="btn-primary" style={{ padding: '0 14px', height: 48, borderRadius: 'var(--radius-md)', fontSize: 18 }} onClick={addFeat}>+</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          {(form.features || []).map((f, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: 11, color: 'var(--text-secondary)' }}>
              {f}
              <button type="button" onClick={() => removeFeat(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 12, lineHeight: 1 }}>✕</button>
            </span>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div style={{ display: 'flex', gap: 12 }}>
        {[['inStock','In Stock'],['featured','Featured']].map(([k, label]) => (
          <label key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)' }}>
            <input type="checkbox" checked={!!form[k]} onChange={e => set(k, e.target.checked)} style={{ accentColor: 'var(--primary)', width: 16, height: 16 }} />
            {label}
          </label>
        ))}
      </div>

      <button type="submit" className="btn-full" style={{ marginTop: 4 }}>
        {initial ? '💾 Save Changes' : '➕ Add Car'}
      </button>
    </form>
  );
}

/* ---- Banner Form ---- */
function BannerForm({ onSave, onClose }) {
  const [form, setForm] = useState({ title: '', subtitle: '', image: '', badge: 'Featured' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const submit = e => {
    e.preventDefault();
    if (!form.title || !form.image) return;
    onSave(form);
    onClose();
  };
  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="form-group">
        <label className="form-label">Title *</label>
        <input className="form-input" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Ferrari SF90 Stradale" required />
      </div>
      <div className="form-group">
        <label className="form-label">Subtitle</label>
        <input className="form-input" value={form.subtitle} onChange={e => set('subtitle', e.target.value)} placeholder="Up to 1,000 HP Hybrid Beast" />
      </div>
      <div className="form-group">
        <label className="form-label">Image URL *</label>
        <input className="form-input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://images.unsplash.com/…" required />
      </div>
      <div className="form-group">
        <label className="form-label">Badge Label</label>
        <input className="form-input" value={form.badge} onChange={e => set('badge', e.target.value)} placeholder="Featured" />
      </div>
      {form.image && <img src={form.image} alt="Preview" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} onError={e => e.target.style.display='none'} />}
      <button type="submit" className="btn-full">➕ Add Banner</button>
    </form>
  );
}

/* ---- Category Form ---- */
function CategoryForm({ onSave, onClose }) {
  const [form, setForm] = useState({ name: '', icon: '🚗', slug: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const submit = e => {
    e.preventDefault();
    if (!form.name) return;
    onSave({ ...form, slug: form.slug || form.name.toLowerCase().replace(/\s+/g, '-') });
    onClose();
  };
  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="form-group">
        <label className="form-label">Category Name *</label>
        <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Hypercars" required />
      </div>
      <div className="form-group">
        <label className="form-label">Icon (emoji)</label>
        <input className="form-input" value={form.icon} onChange={e => set('icon', e.target.value)} placeholder="🚗" maxLength={2} />
      </div>
      <div className="form-group">
        <label className="form-label">Slug (optional)</label>
        <input className="form-input" value={form.slug} onChange={e => set('slug', e.target.value)} placeholder="hypercars" />
      </div>
      <button type="submit" className="btn-full">➕ Add Category</button>
    </form>
  );
}

/* ---- Main Admin Page ---- */
export default function Admin() {
  const {
    cars, categories, banners, user, isAdmin, navigate,
    adminAddCar, adminUpdateCar, adminDeleteCar,
    adminAddCategory, adminDeleteCategory,
    adminAddBanner, adminDeleteBanner,
  } = useApp();

  const [activeTab, setActiveTab] = useState('Cars');
  const [modal, setModal] = useState(null); // null | 'add-car' | 'edit-car' | 'add-banner' | 'add-cat'
  const [editingCar, setEditingCar] = useState(null);

  if (!user || !isAdmin) {
    return (
      <div className="admin-page" id="admin-page">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3>Admin Access Required</h3>
          <p>Sign in with admin@dreamcar.com to access the dashboard.</p>
          <button className="btn-primary" style={{ marginTop: 12, padding: '0 28px', height: 48 }} onClick={() => navigate('account')}>
            Go to Account
          </button>
        </div>
      </div>
    );
  }

  const displayCats = categories.filter(c => c.id !== 'all');

  return (
    <div className="admin-page" id="admin-page">
      {/* Header */}
      <div className="admin-header-bar">
        <span style={{ fontSize: 24 }}>⚙️</span>
        <h2>Admin Dashboard</h2>
      </div>

      {/* Stats */}
      <div className="admin-stats" id="admin-stats">
        <div className="stat-card">
          <div className="stat-number">{cars.length}</div>
          <div className="stat-label">Total Cars</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{displayCats.length}</div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{banners.length}</div>
          <div className="stat-label">Banners</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{cars.filter(c => c.featured).length}</div>
          <div className="stat-label">Featured</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="admin-tabs" id="admin-tabs">
        {ADMIN_TABS.map(t => (
          <button
            key={t}
            id={`admin-tab-${t.toLowerCase()}`}
            className={`admin-tab${activeTab === t ? ' active' : ''}`}
            onClick={() => setActiveTab(t)}
          >{t}</button>
        ))}
      </div>

      {/* Cars Tab */}
      {activeTab === 'Cars' && (
        <div id="admin-cars-tab">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-primary" id="admin-add-car-btn" style={{ padding: '0 20px', height: 40, borderRadius: 'var(--radius-full)', fontSize: 13 }} onClick={() => setModal('add-car')}>
              ➕ Add Car
            </button>
          </div>
          {cars.map(car => (
            <div className="admin-item" key={car.id} id={`admin-car-${car.id}`}>
              <img src={car.image} alt={car.name} onError={e => { e.target.src = 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=120&q=60'; }} />
              <div className="admin-item-info">
                <div className="admin-item-name">{car.brand} {car.name}</div>
                <div className="admin-item-meta">{car.year} · {formatPrice(car.price)} · {car.category}{car.featured ? ' · ⭐' : ''}</div>
              </div>
              <div className="admin-item-actions">
                <button
                  className="action-btn edit"
                  id={`edit-car-${car.id}`}
                  title="Edit"
                  onClick={() => { setEditingCar(car); setModal('edit-car'); }}
                >✏️</button>
                <button
                  className="action-btn delete"
                  id={`delete-car-${car.id}`}
                  title="Delete"
                  onClick={() => adminDeleteCar(car.id)}
                >🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'Categories' && (
        <div id="admin-categories-tab">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-primary" id="admin-add-cat-btn" style={{ padding: '0 20px', height: 40, borderRadius: 'var(--radius-full)', fontSize: 13 }} onClick={() => setModal('add-cat')}>
              ➕ Add Category
            </button>
          </div>
          {categories.map(cat => (
            <div className="admin-item" key={cat.id}>
              <div style={{ width: 56, height: 42, background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                {cat.icon}
              </div>
              <div className="admin-item-info">
                <div className="admin-item-name">{cat.name}</div>
                <div className="admin-item-meta">slug: {cat.slug || cat.id}</div>
              </div>
              {cat.id !== 'all' && (
                <div className="admin-item-actions">
                  <button
                    className="action-btn delete"
                    title="Delete"
                    onClick={() => adminDeleteCategory(cat.id)}
                  >🗑️</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Banners Tab */}
      {activeTab === 'Banners' && (
        <div id="admin-banners-tab">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
            <button className="btn-primary" id="admin-add-banner-btn" style={{ padding: '0 20px', height: 40, borderRadius: 'var(--radius-full)', fontSize: 13 }} onClick={() => setModal('add-banner')}>
              ➕ Add Banner
            </button>
          </div>
          {banners.map(b => (
            <div className="admin-item" key={b.id}>
              <img src={b.image} alt={b.title} style={{ objectFit: 'cover' }} onError={e => e.target.style.opacity = 0.3} />
              <div className="admin-item-info">
                <div className="admin-item-name">{b.title}</div>
                <div className="admin-item-meta">{b.subtitle || b.badge}</div>
              </div>
              <div className="admin-item-actions">
                <button className="action-btn delete" title="Delete" onClick={() => adminDeleteBanner(b.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Tab */}
      {activeTab === 'Stats' && (
        <div id="admin-stats-tab" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: 16 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 12 }}>Cars by Category</div>
            {displayCats.map(cat => {
              const count = cars.filter(c => c.category === cat.id).length;
              const pct = cars.length > 0 ? (count / cars.length) * 100 : 0;
              return (
                <div key={cat.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>
                    <span>{cat.icon} {cat.name}</span>
                    <span>{count} cars</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--bg-surface)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'var(--gradient-gold)', borderRadius: 3, transition: 'width 0.6s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="stat-card">
              <div className="stat-number">{cars.filter(c => c.inStock !== false).length}</div>
              <div className="stat-label">In Stock</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{cars.filter(c => c.specs?.fuelType === 'Electric').length}</div>
              <div className="stat-label">Electric Cars</div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {modal === 'add-car' && (
        <Modal title="Add New Car" onClose={() => setModal(null)}>
          <CarForm onSave={adminAddCar} onClose={() => setModal(null)} />
        </Modal>
      )}
      {modal === 'edit-car' && editingCar && (
        <Modal title="Edit Car" onClose={() => { setModal(null); setEditingCar(null); }}>
          <CarForm
            initial={editingCar}
            onSave={adminUpdateCar}
            onClose={() => { setModal(null); setEditingCar(null); }}
          />
        </Modal>
      )}
      {modal === 'add-banner' && (
        <Modal title="Add Banner Slide" onClose={() => setModal(null)}>
          <BannerForm onSave={adminAddBanner} onClose={() => setModal(null)} />
        </Modal>
      )}
      {modal === 'add-cat' && (
        <Modal title="Add Category" onClose={() => setModal(null)}>
          <CategoryForm onSave={adminAddCategory} onClose={() => setModal(null)} />
        </Modal>
      )}

      <div style={{ height: 16 }} />
    </div>
  );
}
