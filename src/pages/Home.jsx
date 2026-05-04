import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../context/AppContext';

export default function Home() {
  const { products } = useAppContext();
  
  // Just show 4 latest products on home
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section style={{ padding: '4rem 0', position: 'relative' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1, background: 'linear-gradient(135deg, #fff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Give pre-loved items a <span style={{ color: 'var(--accent)', WebkitTextFillColor: 'var(--accent)' }}>new life</span>.
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
            Buy and sell high-quality second-hand products. Join the circular economy with LoopCart today.
          </p>
          <div className="flex-center" style={{ gap: '1rem' }}>
            <Link to="/search" className="btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Start Shopping
            </Link>
            <Link to="/post" className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Sell an Item
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '3rem 0', background: 'rgba(255, 255, 255, 0.02)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div className="container grid-auto" style={{ gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <ShoppingBag size={40} style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'inline-block' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Premium Goods</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Quality checked items from verified sellers.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <ShieldCheck size={40} style={{ color: 'var(--success)', marginBottom: '1rem', display: 'inline-block' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Secure Transactions</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Your payments and data are always protected.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
            <RefreshCw size={40} style={{ color: 'var(--accent)', marginBottom: '1rem', display: 'inline-block' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Eco-Friendly</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Reduce waste by giving products a second home.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Fresh Finds</h2>
            <Link to="/search" className="flex-center" style={{ color: 'var(--primary)', fontWeight: 600, gap: '0.5rem' }}>
              View all <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid-auto">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
