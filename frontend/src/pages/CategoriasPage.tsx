import { useState, useEffect } from 'react';
import { categoriaService, Categoria } from '../services/categoriaService';
import { Button } from '../components/Button';
import { Alert } from '../components/Alert';
import { Loading } from '../components/Loading';
import { CategoriaModal } from '../components/CategoriaModal';
import { ConfirmModal } from '../components/ConfirmModal';

export function CategoriasPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editNombre, setEditNombre] = useState<string>('');
  const [deleteModal, setDeleteModal] = useState<{ show: boolean; id: number | null; nombre: string }>({ show: false, id: null, nombre: '' });

  useEffect(() => { loadCategorias(); }, []);

  const loadCategorias = async () => {
    try {
      setLoading(true);
      const data = await categoriaService.getAll();
      setCategorias(data);
      setError('');
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (nombre: string) => {
    try {
      if (editId) await categoriaService.update(editId, nombre);
      else await categoriaService.create(nombre);
      closeModal();
      loadCategorias();
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
  };

  const handleEdit = (c: Categoria) => {
    setEditId(c.id);
    setEditNombre(c.nombre);
    setShowModal(true);
  };

  const handleDelete = (id: number, nombre: string) => {
    setDeleteModal({ show: true, id, nombre });
  };

  const confirmDelete = async () => {
    if (!deleteModal.id) return;
    try {
      await categoriaService.delete(deleteModal.id);
      setDeleteModal({ show: false, id: null, nombre: '' });
      loadCategorias();
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
  };

  const closeModal = () => { setShowModal(false); setEditId(null); setEditNombre(''); };
  const closeDeleteModal = () => { setDeleteModal({ show: false, id: null, nombre: '' }); };

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Categorías</h1>
          <p style={styles.subtitle}>Organiza tus productos por categorías</p>
        </div>
        <Button onClick={() => setShowModal(true)}>+ Nueva Categoría</Button>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div style={styles.grid}>
        {categorias.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>📂</div>
            <p>No hay categorías registradas</p>
            <Button onClick={() => setShowModal(true)}>Crear primera categoría</Button>
          </div>
        ) : (
          categorias.map((c) => (
            <div key={c.id} style={styles.card}>
              <div style={styles.cardContent}>
                <div style={styles.iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <h3 style={styles.cardTitle}>{c.nombre}</h3>
              </div>
              <div style={styles.cardActions}>
                <button onClick={() => handleEdit(c)} style={styles.editBtn}>Editar</button>
                <button onClick={() => handleDelete(c.id, c.nombre)} style={styles.deleteBtn}>Eliminar</button>
              </div>
            </div>
          ))
        )}
      </div>

      <CategoriaModal
        show={showModal}
        onClose={closeModal}
        onSubmit={handleSubmit}
        editNombre={editNombre}
        isEdit={!!editId}
      />

      <ConfirmModal
        show={deleteModal.show}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Eliminar Categoría"
        message={`¿Estás seguro de eliminar "${deleteModal.nombre}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
}

const styles = {
  container: { maxWidth: '1400px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid #374151' },
  title: { fontSize: '28px', color: '#F9FAFB', margin: 0, fontWeight: '700', letterSpacing: '-0.5px' },
  subtitle: { fontSize: '14px', color: '#9CA3AF', margin: '4px 0 0 0' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' },
  empty: { gridColumn: '1 / -1', textAlign: 'center' as const, padding: '60px', color: '#9CA3AF', backgroundColor: '#1F2937', borderRadius: '16px', border: '1px dashed #374151', display: 'flex', flexDirection: 'column' as const, gap: '16px', alignItems: 'center', justifyContent: 'center' as const },
  emptyIcon: { fontSize: '48px', marginBottom: '8px' },
  card: { backgroundColor: '#273549', borderRadius: '16px', padding: '20px', border: '1px solid #374151', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column' as const, gap: '16px' },
  cardContent: { display: 'flex', alignItems: 'center', gap: '14px' },
  iconBox: { width: '44px', height: '44px', backgroundColor: 'rgba(34, 197, 94, 0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#22C55E', flexShrink: 0 },
  cardTitle: { margin: 0, fontSize: '16px', color: '#F9FAFB', fontWeight: '600' },
  cardActions: { display: 'flex', gap: '10px', borderTop: '1px solid #374151', paddingTop: '16px' },
  editBtn: { flex: 1, padding: '10px', border: '1px solid #374151', borderRadius: '8px', backgroundColor: 'transparent', color: '#F9FAFB', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: 'all 0.2s' },
  deleteBtn: { flex: 1, padding: '10px', border: 'none', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: 'all 0.2s' },
};

export default CategoriasPage;