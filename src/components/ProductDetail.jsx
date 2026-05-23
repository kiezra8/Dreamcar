import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/carsData';

const TABS = ['Overview', 'Specs', 'Features', 'Enquire'];

const WHATSAPP_NUMBER = '256702370441';

function buildWhatsAppMsg(car, qty = 1) {
  const lines = [
    `🏎️ *DREAMCAR ENQUIRY*`,
    ``,
    `*Vehicle:* ${car.brand} ${car.name} (${car.year})`,
    `*Price:* ${formatPrice(car.price)} USD`,
    `*Quantity:* ${qty}`,
    ``,
    `*Specifications:*`,
    car.specs?.power       ? `• Power: ${car.specs.power}` : null,
    car.specs?.engine      ? `• Engine: ${car.specs.engine}` : null,
    car.specs?.zeroToSixty ? `• 0-60 mph: ${car.specs.zeroToSixty}` : null,
    car.specs?.topSpeed    ? `• Top Speed: ${car.specs.topSpeed}` : null,
    car.specs?.fuelType    ? `• Fuel: ${car.specs.fuelType}` : null,
    ``,
    `Please provide more details and availability. Thank you!`,
  ].filter(Boolean).join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

export default function ProductDetail() {
  const { selectedCar: car, addToCart, navigate } = useApp();
  const [tab, setTab] = useState('Overview');
  const [imgIdx, setImgIdx] = useState(0);

  if (!car) { navigate('home'); return null; }

  const images = car.images?.length ? car.images : [car.image];

  const specRows = car.specs
    ? Object.entries(car.specs).map(([k, v]) => ({
        label: k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase()),
        value: v,
      }))
    : [];

  return (
    <div className="detail-page" id="detail-page">
      {/* Sticky mini header */}
      <div className="detail-header">
        <button
          className="back-btn"
          id="detail-back-btn"
          onClick={() => navigate('home')}
          aria-label="Go back"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5m7-7-7 7 7 7"/>
          </svg>
        </button>
        <div className="detail-title-bar">
          <h2>{car.name}</h2>
          <p>{car.brand} · {car.year}</p>
        </div>
        <button
          className="icon-btn"
          onClick={() => addToCart(car)}
          aria-label="Add to cart"
          title="Add to Enquiry"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </button>
      </div>

      {/* Hero Image */}
      <div className="detail-image-wrap">
        <img
          src={images[imgIdx]}
          alt={car.name}
          loading="eager"
        />
        <div className="detail-image-overlay" />
        <div className="detail-price-bubble">{formatPrice(car.price)}</div>

        {/* Image thumbnails if multiple */}
        {images.length > 1 && (
          <div style={{
            position: 'absolute', bottom: 12, left: 12,
            display: 'flex', gap: 6,
          }}>
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                style={{
                  width: 36, height: 28,
                  borderRadius: 4,
                  overflow: 'hidden',
                  border: i === imgIdx ? '2px solid var(--primary)' : '2px solid transparent',
                  padding: 0,
                  cursor: 'pointer',
                  background: 'none',
                }}
                aria-label={`Image ${i + 1}`}
              >
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick stat chips */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {car.specs?.power && (
          <div style={{
            padding: '6px 12px', background: 'var(--bg-card)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius-full)',
            fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', flexShrink: 0
          }}>
            ⚡ {car.specs.power}
          </div>
        )}
        {car.specs?.zeroToSixty && (
          <div style={{
            padding: '6px 12px', background: 'var(--bg-card)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius-full)',
            fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', flexShrink: 0
          }}>
            🏁 0–60: {car.specs.zeroToSixty}
          </div>
        )}
        {car.specs?.topSpeed && (
          <div style={{
            padding: '6px 12px', background: 'var(--bg-card)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius-full)',
            fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', flexShrink: 0
          }}>
            🚀 {car.specs.topSpeed}
          </div>
        )}
        {car.specs?.fuelType && (
          <div style={{
            padding: '6px 12px', background: 'var(--bg-card)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius-full)',
            fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', flexShrink: 0
          }}>
            ⛽ {car.specs.fuelType}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="detail-tabs" id="detail-tabs" role="tablist">
        {TABS.map(t => (
          <button
            key={t}
            id={`tab-${t.toLowerCase()}`}
            className={`tab-btn${tab === t ? ' active' : ''}`}
            onClick={() => setTab(t)}
            role="tab"
            aria-selected={tab === t}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content" id="tab-content">
        {tab === 'Overview' && (
          <div>
            <p className="detail-description">{car.description}</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              <div style={{
                flex: 1, padding: '12px', background: 'var(--bg-card)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center'
              }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>📅</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Year</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{car.year}</div>
              </div>
              <div style={{
                flex: 1, padding: '12px', background: 'var(--bg-card)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center'
              }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>🏎️</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Brand</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{car.brand}</div>
              </div>
              <div style={{
                flex: 1, padding: '12px', background: 'var(--bg-card)',
                border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center'
              }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>🎨</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Color</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)' }}>{car.specs?.color || 'Custom'}</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'Specs' && (
          <div className="spec-table" id="spec-table">
            {specRows.map(row => (
              <div className="spec-row" key={row.label}>
                <span className="spec-label">{row.label}</span>
                <span className="spec-value">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'Features' && (
          <div>
            {car.features?.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {car.features.map((feat, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 14px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                  }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: 'var(--gradient-gold)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, color: '#000', fontWeight: 700, flexShrink: 0
                    }}>✓</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{feat}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No features listed.</p>
            )}
          </div>
        )}

        {tab === 'Enquire' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{
              padding: 16, background: 'var(--bg-card)',
              border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
            }}>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.6 }}>
                Interested in the <strong style={{ color: 'var(--primary)' }}>{car.name}</strong>?
                Contact us directly via WhatsApp for pricing, test drives, financing options, and delivery.
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary)', marginBottom: 4 }}>
                {formatPrice(car.price)}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Price may vary · Financing available · Worldwide delivery</div>
            </div>

            <button
              className="btn-primary"
              id="add-to-enquiry-btn"
              onClick={() => navigate('chat')}
              style={{ width: '100%' }}
            >
              Contact Us Now
            </button>
          </div>
        )}
      </div>

      {/* Sticky CTA bar */}
      <div className="detail-cta" id="detail-cta">
        <button
          className="btn-primary"
          id="detail-add-cart-btn"
          onClick={() => navigate('chat')}
        >
          {car.category === 'hire' ? 'Hire Now' : 'Order Now'}
        </button>
      </div>
    </div>
  );
}
