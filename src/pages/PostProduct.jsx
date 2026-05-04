import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Upload, Plus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function PostProduct() {
  const { user, addProduct } = useAppContext();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [image, setImage] = useState('');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && price && category && image) {
      addProduct({
        title,
        price: parseFloat(price),
        category,
        image
      });
      navigate('/dashboard');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '600px' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Sell an Item</h1>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Product Title</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Sony A7III Camera" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Price ($)</label>
              <input 
                type="number" 
                className="input-field" 
                placeholder="0.00" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Category</label>
              <select 
                className="input-field" 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Electronics">Electronics</option>
                <option value="Computers">Computers</option>
                <option value="Furniture">Furniture</option>
                <option value="Gaming">Gaming</option>
                <option value="Clothing">Clothing</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Image URL (Mock Upload)</label>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input 
                type="url" 
                className="input-field" 
                placeholder="https://images.unsplash.com/..." 
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                style={{ flex: 1 }}
              />
              <button type="button" className="btn-secondary" style={{ padding: '0.75rem', borderRadius: '8px' }}>
                <Upload size={20} />
              </button>
            </div>
            {image && (
              <div style={{ marginTop: '1rem', borderRadius: '8px', overflow: 'hidden', height: '200px', background: 'rgba(0,0,0,0.2)' }}>
                <img src={image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1.1rem' }}>
            <Plus size={20} /> Post Product
          </button>
        </form>
      </div>
    </div>
  );
}
