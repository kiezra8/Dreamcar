import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/carsData';

const WHATSAPP_NUMBER = '256702370441';

function buildCartWhatsApp(cart, total) {
  const lines = [
    '🏎️ *DREAMCAR – ENQUIRY LIST*',
    '',
    ...cart.map((item, i) =>
      `${i + 1}. *${item.brand} ${item.name}*\n   Price: ${formatPrice(item.price)} × ${item.qty} = ${formatPrice(item.price * item.qty)}`
    ),
    '',
    `*Total Enquiry Value: ${formatPrice(total)}*`,
    '',
    'Please contact me with availability, financing options, and next steps. Thank you!',
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

export default function Cart() {
  const { cart, cartTotal, removeFromCart, updateQty, clearCart, navigate } = useApp();

  if (cart.length === 0) {
    return (
      <div className="cart-page" id="cart-page">
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800,
          background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 20,
        }}>Enquiry List</h1>

        <div className="cart-empty" id="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h3>Your enquiry list is empty</h3>
          <p>Browse our premium collection and add vehicles you're interested in.</p>
          <button
            className="btn-primary"
            id="cart-browse-btn"
            onClick={() => navigate('home')}
            style={{ marginTop: 8, padding: '0 28px', height: 48 }}
          >
            Browse Cars
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page" id="cart-page">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 800,
          background: 'var(--gradient-gold)', WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>
          Enquiry List <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-muted)', WebkitTextFillColor: 'var(--text-muted)' }}>({cart.length})</span>
        </h1>
        <button
          id="cart-clear-btn"
          onClick={clearCart}
          style={{
            background: 'none', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-full)', color: 'var(--text-muted)',
            fontSize: 12, padding: '4px 12px', cursor: 'pointer',
            transition: 'var(--transition)', fontFamily: 'var(--font-sans)',
          }}
          onMouseEnter={e => { e.target.style.borderColor = '#e74c3c'; e.target.style.color = '#e74c3c'; }}
          onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-muted)'; }}
        >
          Clear All
        </button>
      </div>

      {/* Items */}
      <div id="cart-items">
        {cart.map(item => (
          <div className="cart-item" key={item.id} id={`cart-item-${item.id}`}>
            <img
              className="cart-item-img"
              src={item.image}
              alt={item.name}
              loading="lazy"
            />
            <div className="cart-item-info">
              <div className="cart-item-brand">{item.brand}</div>
              <div className="cart-item-name">{item.name}</div>
              <div className="qty-control">
                <button
                  className="qty-btn"
                  id={`qty-dec-${item.id}`}
                  onClick={() => updateQty(item.id, -1)}
                  aria-label="Decrease quantity"
                >−</button>
                <span className="qty-num">{item.qty}</span>
                <button
                  className="qty-btn"
                  id={`qty-inc-${item.id}`}
                  onClick={() => updateQty(item.id, 1)}
                  aria-label="Increase quantity"
                >+</button>
                <span className="cart-item-price" style={{ marginLeft: 6 }}>
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            </div>
            <button
              className="remove-btn"
              id={`remove-${item.id}`}
              onClick={() => removeFromCart(item.id)}
              aria-label="Remove from cart"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="cart-summary" id="cart-summary">
        <div className="summary-row">
          <span>Vehicles ({cart.reduce((a, i) => a + i.qty, 0)})</span>
          <span>{formatPrice(cartTotal)}</span>
        </div>
        <div className="summary-row">
          <span>Enquiry Service</span>
          <span style={{ color: '#1a9e6a' }}>Free</span>
        </div>
        <div className="summary-row">
          <span>Financing Available</span>
          <span style={{ color: 'var(--primary)' }}>✓ Yes</span>
        </div>
        <div className="summary-row total">
          <span>Total Value</span>
          <span className="price">{formatPrice(cartTotal)}</span>
        </div>

        <a
          href={buildCartWhatsApp(cart, cartTotal)}
          target="_blank"
          rel="noopener noreferrer"
          className="checkout-btn"
          id="checkout-whatsapp-btn"
          style={{ textDecoration: 'none' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
          Send Enquiry via WhatsApp
        </a>
      </div>

      <div style={{ height: 16 }} />
    </div>
  );
}
