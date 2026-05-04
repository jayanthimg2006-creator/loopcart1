export default function Footer() {
  return (
    <footer style={{ marginTop: 'auto', padding: '2rem 0', borderTop: '1px solid var(--glass-border)', background: 'rgba(15, 23, 42, 0.8)' }}>
      <div className="container flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>LoopCart</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>The premium second-hand marketplace.</p>
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} LoopCart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
