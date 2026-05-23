import { useApp } from '../context/AppContext';

export default function Categories() {
  const { categories, cars, setActiveCategory, navigate } = useApp();

  const displayCats = categories.filter(c => c.id !== 'all');

  const countBySlug = slug =>
    slug === 'all' ? cars.length : cars.filter(c => c.category === slug).length;

  const handleCatClick = (cat) => {
    setActiveCategory(cat.id);
    navigate('home');
  };

  return (
    <div className="categories-page" id="categories-page">
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 22,
          fontWeight: 800,
          background: 'var(--gradient-gold)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: 4,
        }}>
          Browse Categories
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Select a category to explore our curated collection
        </p>
      </div>

      {/* All Cars Tile */}
      <div
        className="cat-card"
        id="cat-card-all"
        style={{ marginBottom: 12, aspectRatio: '21/8' }}
        onClick={() => handleCatClick({ id: 'all' })}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && handleCatClick({ id: 'all' })}
      >
        <img src={categories.find(c => c.id === 'all')?.image} alt="All Cars" loading="lazy" />
        <div className="cat-card-overlay">
          <div className="cat-card-icon">🚗</div>
          <div className="cat-card-name">All Cars</div>
          <div className="cat-card-count">{cars.length} vehicles available</div>
        </div>
      </div>

      {/* Category Grid */}
      <div className="cat-grid" id="category-grid">
        {displayCats.map(cat => (
          <div
            className="cat-card"
            key={cat.id}
            id={`cat-card-${cat.id}`}
            onClick={() => handleCatClick(cat)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && handleCatClick(cat)}
          >
            <img
              src={cat.image}
              alt={cat.name}
              loading="lazy"
            />
            <div className="cat-card-overlay">
              <div className="cat-card-name" style={{ fontSize: '15px' }}>{cat.name}</div>
              <div className="cat-card-count">{countBySlug(cat.id)} vehicles</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 16 }} />
    </div>
  );
}
