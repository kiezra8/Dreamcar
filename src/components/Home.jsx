import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/carsData';

/* ---- Banner Slider ---- */
function BannerSlider({ banners }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, [banners.length]);

  const prev = () => setIdx(i => (i - 1 + banners.length) % banners.length);
  const next = () => setIdx(i => (i + 1) % banners.length);

  if (!banners.length) return null;

  return (
    <div className="banner-slider" id="banner-slider">
      <div className="banner-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {banners.map((b, i) => (
          <div className="banner-slide" key={b.id}>
            <img src={b.image} alt={b.title} loading={i === 0 ? 'eager' : 'lazy'} />
            <div className="banner-overlay">
              <div className="banner-sub">{b.badge || 'Featured'}</div>
              <div className="banner-title">{b.title}</div>
              {b.subtitle && (
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>{b.subtitle}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {banners.length > 1 && (
        <>
          <button className="banner-arrow prev" onClick={prev} aria-label="Previous">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button className="banner-arrow next" onClick={next} aria-label="Next">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
          <div className="banner-dots">
            {banners.map((_, i) => (
              <button
                key={i}
                className={`banner-dot${i === idx ? ' active' : ''}`}
                onClick={() => setIdx(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---- Category Nav (Pills) ---- */
function CategoryNav() {
  const { categories, activeCategory, setActiveCategory } = useApp();
  return (
    <nav className="category-nav" id="category-nav" aria-label="Car categories">
      {categories.map(cat => (
        <button
          key={cat.id}
          id={`cat-pill-${cat.id}`}
          className={`cat-pill${activeCategory === cat.id ? ' active' : ''}`}
          onClick={() => setActiveCategory(cat.id)}
        >
          <div className="pill-img">
            <img src={cat.image} alt={cat.name} loading="lazy" />
          </div>
          <span>{cat.name}</span>
        </button>
      ))}
    </nav>
  );
}

/* ---- Product Card ---- */
function ProductCard({ car }) {
  const { navigate, activeCategory } = useApp();
  const [fav, setFav] = useState(false);

  const badgeClass = car.badge ? `badge badge-${car.badge}` : '';
  const badgeLabel = car.badge
    ? { hot: '🔥 Hot', new: '✦ New', ev: '⚡ EV', classic: '🏅 Classic' }[car.badge] || car.badge
    : null;

  const isHire = activeCategory === 'hire';
  const actionText = isHire ? 'Hire' : 'Order';

  const handleAction = (e) => {
    e.stopPropagation();
    navigate('chat');
  };

  return (
    <article
      className="product-card"
      id={`car-card-${car.id}`}
      onClick={() => navigate('detail', car)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate('detail', car)}
      aria-label={`View ${car.name}`}
    >
      <div className="card-image-wrap">
        <img src={car.image} alt={car.name} loading="lazy" />
        {badgeLabel && <span className={badgeClass}>{badgeLabel}</span>}
        <button
          className={`card-fav${fav ? ' active' : ''}`}
          onClick={e => { e.stopPropagation(); setFav(f => !f); }}
          aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
          title="Favourite"
        >
          {fav ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-body">
        <div className="card-brand">{car.brand}</div>
        <div className="card-name">{car.name}</div>
        <div className="card-specs">
          {car.specs?.power && (
            <span className="spec-chip">⚡ {car.specs.power.split(' ')[0]}</span>
          )}
          {car.specs?.zeroToSixty && (
            <span className="spec-chip">🏁 {car.specs.zeroToSixty}</span>
          )}
          <span className="spec-chip">📅 {car.year}</span>
        </div>
        <div className="card-footer">
          <div className="card-price">
            {formatPrice(car.price)}
          </div>
          <button
            className="add-btn order-btn"
            id={`add-cart-${car.id}`}
            onClick={handleAction}
            aria-label={`${actionText} ${car.name}`}
            title={actionText}
          >
            {actionText}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---- Home Page ---- */
export default function Home() {
  const { filteredCars, banners, navigate, categories, activeCategory, searchQuery } = useApp();

  const featured = filteredCars.filter(c => c.featured);
  const regular  = filteredCars.filter(c => !c.featured);

  const showBanner = !searchQuery && activeCategory === 'all';

  return (
    <div id="home-page">
      {/* Banner */}
      {showBanner && <BannerSlider banners={banners} />}

      {/* Category Nav */}
      <CategoryNav />

      {/* Search result indicator */}
      {searchQuery && (
        <div style={{ padding: '10px 16px', fontSize: 13, color: 'var(--text-muted)' }}>
          {filteredCars.length} result{filteredCars.length !== 1 ? 's' : ''} for <strong style={{ color: 'var(--primary)' }}>"{searchQuery}"</strong>
        </div>
      )}

      {/* Featured */}
      {!searchQuery && featured.length > 0 && (
        <>
          <div className="section-header">
            <span className="section-title">⭐ Featured Cars</span>
            <button className="section-link" onClick={() => navigate('categories')}>Browse All</button>
          </div>
          <div className="product-grid" id="featured-grid">
            {featured.map(car => <ProductCard key={car.id} car={car} />)}
          </div>
        </>
      )}

      {/* All / Filtered */}
      {filteredCars.length > 0 ? (
        <>
          <div className="section-header">
            <span className="section-title">
              {searchQuery ? '🔍 Results' : activeCategory === 'all' ? '🚗 All Cars' : categories.find(c => c.id === activeCategory)?.name || 'Cars'}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filteredCars.length} cars</span>
          </div>
          <div className="product-grid" id="cars-grid">
            {(searchQuery ? filteredCars : regular.length > 0 ? regular : filteredCars).map(car => (
              <ProductCard key={car.id} car={car} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state" id="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No Cars Found</h3>
          <p>Try a different search or browse another category.</p>
        </div>
      )}

      <div style={{ height: 16 }} />
    </div>
  );
}
