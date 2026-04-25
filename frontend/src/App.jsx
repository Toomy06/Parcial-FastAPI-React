import { Routes, Route, Link } from 'react-router-dom';
import { ProductosPage } from './pages/ProductosPage';
import { CategoriasPage } from './pages/CategoriasPage';
import { MaterialesPage } from './pages/MaterialesPage';

function App() {
  return (
    <div style={styles.wrapper}>
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <Link to="/" style={styles.logo}>VANEQUIPMENT</Link>{/* Manteneme ese nombre en la navbar */}
          <div style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>Productos</Link>
            <Link to="/categorias" style={styles.navLink}>Categorias</Link>
            <Link to="/materiales" style={styles.navLink}>Materiales</Link>
          </div>
        </div>
      </nav>

      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<ProductosPage />} />
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/materiales" element={<MaterialesPage />} />
        </Routes>
      </main>

      <footer style={styles.footer}>
        <p>2026 VANEQUIPMENT - Todos los derechos reservados</p>
      </footer>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', minHeight: '100vh', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  navbar: { backgroundColor: '#000000', padding: '0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 10px rgba(0,0,0,0.3)' },
  navContent: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '15px 20px' },
  logo: { fontSize: '24px', fontWeight: 'bold', color: '#ffffff', textDecoration: 'none' },
  navLinks: { display: 'flex', gap: '30px', justifyContent: 'center', flex: 1 },
  navLink: { color: '#ffffff', textDecoration: 'none', fontSize: '16px', padding: '8px 16px', borderRadius: '6px' },
  main: { flex: 1, padding: '30px 20px', backgroundColor: '#ffffff' },
  footer: { backgroundColor: '#000000', color: '#ffffff', textAlign: 'center', padding: '20px', marginTop: 'auto' },
};

export default App;