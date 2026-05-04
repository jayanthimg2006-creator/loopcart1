import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Cart() {
  const { cart, removeFromCart } = useAppContext();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="container flex-center animate-fade-in" style={{ minHeight: '60vh', flexDirection: 'column', gap: '1rem' }}>
        <ShoppingBag size={64} style={{ color: 'var(--text-secondary)' }} />
        <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Looks like you haven't added anything yet.</p>
        <Link to="/search" className="btn-primary" style={{ marginTop: '1rem' }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 0' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.map(item => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
              <img src={item.image} alt={item.title} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.category}</p>
                </div>
                <div className="flex-between">
                  <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success)' }}>${item.price.toLocaleString()}</span>
                  <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--danger)', padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Trash2 size={18} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>Order Summary</h2>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Subtotal ({cart.length} items)</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <div className="flex-between" style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '1rem 0' }} />
          <div className="flex-between" style={{ marginBottom: '2rem', fontSize: '1.2rem', fontWeight: 700 }}>
            <span>Total</span>
            <span>${total.toLocaleString()}</span>
          </div>
          <button className="btn-accent" style={{ width: '100%', padding: '1rem' }}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
