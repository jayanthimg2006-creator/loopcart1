import { ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart } = useAppContext();

  return (
    <div className="glass-panel animate-fade-in" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ position: 'relative', paddingBottom: '70%', overflow: 'hidden' }}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--glass-bg)', backdropFilter: 'blur(4px)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {product.category}
        </div>
      </div>
      
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 600 }}>{product.title}</h3>
        <p style={{ color: 'var(--success)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>${product.price.toLocaleString()}</p>
        
        <button 
          className="btn-primary" 
          style={{ width: '100%', marginTop: 'auto' }}
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
