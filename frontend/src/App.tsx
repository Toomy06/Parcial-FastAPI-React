import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { ProductosPage } from './pages/ProductosPage';
import { CategoriasPage } from './pages/CategoriasPage';
import { IngredientesPage } from './pages/IngredientesPage';

function App() {
  const location = useLocation();

  const getActiveClass = (path: string) => {
    const isActive = location.pathname === path;
    return isActive ? styles.navLinkActive : styles.navLink;
  };

  return (
    <div style={styles.wrapper}>
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <Link to="/" style={styles.logo}>
            <span style={styles.logoIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </span>
            FOODSTORE
          </Link>
          <div style={styles.navLinks}>
            <Link to="/" style={getActiveClass('/')}>Productos</Link>
            <Link to="/categorias" style={getActiveClass('/categorias')}>Categorías</Link>
            <Link to="/ingredientes" style={getActiveClass('/ingredientes')}>Ingredientes</Link>
          </div>
        </div>
      </nav>

      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<ProductosPage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/ingredientes" element={<IngredientesPage />} />
        </Routes>
      </main>

      <footer style={styles.footer}>
        <p>&copy; 2026 FOODSTORE - Panel de Administración</p>
      </footer>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex' as const, flexDirection: 'column' as const, minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", backgroundColor: '#111827' },
  navbar: { backgroundColor: '#1F2937', padding: '0', position: 'sticky' as const, top: 0, zIndex: 100, borderBottom: '1px solid #374151', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)' },
  navContent: { maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px' },
  logo: { fontSize: '22px', fontWeight: '700', color: '#F9FAFB', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '-0.5px' },
  logoIcon: { display: 'flex', color: '#22C55E' },
  navLinks: { display: 'flex', gap: '8px', justifyContent: 'center', flex: 1 },
  navLink: { color: '#9CA3AF', textDecoration: 'none', fontSize: '14px', padding: '10px 16px', borderRadius: '8px', transition: 'all 0.2s', fontWeight: '500', backgroundColor: 'transparent' },
  navLinkActive: { color: '#F9FAFB', textDecoration: 'none', fontSize: '14px', padding: '10px 16px', borderRadius: '8px', transition: 'all 0.2s', fontWeight: '500', backgroundColor: '#273549' },
  main: { flex: 1, padding: '32px 24px', backgroundColor: '#111827' },
  footer: { backgroundColor: '#1F2937', color: '#9CA3AF', textAlign: 'center' as const, padding: '20px', marginTop: 'auto' as const, borderTop: '1px solid #374151', fontSize: '13px' },
};

export default App;