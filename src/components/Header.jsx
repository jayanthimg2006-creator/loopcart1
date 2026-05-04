import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User, LogIn, PlusCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Header() {
  const { user, cart } = useAppContext();

  return (
    <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      <div className="container flex-between" style={{ padding: '1rem 0' }}>
        <Link to="/" className="logo flex-center" style={{ gap: '0.5rem', fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--primary)' }}>
          <div style={{ background: 'var(--primary)', color: 'white', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            L
          </div>
          LoopCart
        </Link>
        
        <nav className="flex-center" style={{ gap: '1.5rem' }}>
          <Link to="/search" className="flex-center" style={{ gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Search size={20} />
            <span className="hidden-mobile">Search</span>
          </Link>
          
          <Link to="/cart" className="flex-center" style={{ gap: '0.5rem', position: 'relative' }}>
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--accent)', color: 'white', fontSize: '0.75rem', padding: '0 6px', borderRadius: '12px', fontWeight: 'bold' }}>
                {cart.length}
              </span>
            )}
            <span className="hidden-mobile">Cart</span>
          </Link>

          {user ? (
            <>
              <Link to="/post" className="flex-center btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                <PlusCircle size={18} />
                <span>Sell</span>
              </Link>
              <Link to="/dashboard" className="flex-center" style={{ gap: '0.5rem' }}>
                <User size={20} />
                <span className="hidden-mobile">{user.name}</span>
              </Link>
            </>
          ) : (
            <Link to="/login" className="flex-center btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              <LogIn size={18} />
              <span>Login</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
