import { useState, useEffect } from 'react';
import { productoService, Producto, ProductoCreate } from '../services/productoService';
import { categoriaService, Categoria } from '../services/categoriaService';
import { ingredienteService, Ingrediente } from '../services/ingredienteService';
import { Button } from '../components/Button';
import { Alert } from '../components/Alert';
import { Loading } from '../components/Loading';
import { ProductoModal, ProductoFormData } from '../components/ProductoModal';
import { ConfirmModal } from '../components/ConfirmModal';

export function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<ProductoFormData | undefined>();
  const [deleteModal, setDeleteModal] = useState<{ show: boolean; id: number | null; nombre: string }>({ show: false, id: null, nombre: '' });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodData, catData, ingData] = await Promise.all([
        productoService.getAll(),
        categoriaService.getAll(),
        ingredienteService.getAll(),
      ]);
      setProductos(prodData);
      setCategorias(catData);
      setIngredientes(ingData);
      setError('');
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (data: ProductoFormData) => {
    try {
      const productoData: ProductoCreate = {
        nombre: data.nombre,
        precio: parseFloat(data.precio),
        categoria_id: data.categoria_id ? parseInt(data.categoria_id) : null,
        ingredientes_ids: data.ingredientes_ids,
      };
      if (editId) await productoService.update(editId, productoData);
      else await productoService.create(productoData);
      closeModal();
      loadData();
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
  };

  const handleEdit = (p: Producto) => {
    setEditId(p.id);
    setEditData({
      nombre: p.nombre,
      precio: p.precio?.toString() || '',
      categoria_id: p.categoria_id?.toString() || '',
      ingredientes_ids: p.ingredientes?.map(m => m.id) || [],
    });
    setShowModal(true);
  };

  const handleDelete = (id: number, nombre: string) => {
    setDeleteModal({ show: true, id, nombre });
  };

  const confirmDelete = async () => {
    if (!deleteModal.id) return;
    try {
      await productoService.delete(deleteModal.id);
      setDeleteModal({ show: false, id: null, nombre: '' });
      loadData();
    } catch (err: unknown) { setError(err instanceof Error ? err.message : 'Error'); }
  };

  const closeModal = () => { setShowModal(false); setEditId(null); setEditData(undefined); };
  const closeDeleteModal = () => { setDeleteModal({ show: false, id: null, nombre: '' }); };

  const getCategoriaNombre = (catId: number | null) => categorias.find(c => c.id === catId)?.nombre || 'Sin categoría';
  const formatPrecio = (precio: number | null) => precio ? `$${precio.toFixed(2)}` : '$0.00';

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Productos</h1>
          <p style={styles.subtitle}>Gestiona el menú de tu restaurante</p>
        </div>
        <Button onClick={() => setShowModal(true)}>+ Nuevo Producto</Button>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      <div style={styles.grid}>
        {productos.length === 0 ? (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>📦</div>
            <p>No hay productos registrados</p>
            <Button onClick={() => setShowModal(true)}>Agregar primer producto</Button>
          </div>
        ) : (
          productos.map((p) => (
            <div key={p.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <h3 style={styles.cardTitle}>{p.nombre}</h3>
                  <span style={styles.badge}>{getCategoriaNombre(p.categoria_id)}</span>
                </div>
                <span style={styles.precio}>{formatPrecio(p.precio)}</span>
              </div>
              <div style={styles.cardBody}>
                <p style={styles.cardLabel}>Ingredientes:</p>
                <div style={styles.tags}>
                  {p.ingredientes?.length > 0 ? (
                    p.ingredientes.map((i) => <span key={i.id} style={styles.tag}>{i.nombre}</span>)
                  ) : (
                    <span style={styles.noItems}>Sin ingredientes</span>
                  )}
                </div>
              </div>
              <div style={styles.cardActions}>
                <button onClick={() => handleEdit(p)} style={styles.editBtn}>Editar</button>
                <button onClick={() => handleDelete(p.id, p.nombre)} style={styles.deleteBtn}>Eliminar</button>
              </div>
            </div>
          ))
        )}
      </div>

      <ProductoModal
        show={showModal}
        onClose={closeModal}
        onSubmit={handleSubmit}
        categorias={categorias}
        ingredientes={ingredientes}
        editData={editData}
        isEdit={!!editId}
      />

      <ConfirmModal
        show={deleteModal.show}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Eliminar Producto"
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
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' },
  empty: { gridColumn: '1 / -1', textAlign: 'center' as const, padding: '60px', color: '#9CA3AF', backgroundColor: '#1F2937', borderRadius: '16px', border: '1px dashed #374151', display: 'flex', flexDirection: 'column' as const, gap: '16px', alignItems: 'center', justifyContent: 'center' as const },
  emptyIcon: { fontSize: '48px', marginBottom: '8px' },
  card: { backgroundColor: '#273549', borderRadius: '16px', padding: '20px', border: '1px solid #374151', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', transition: 'all 0.2s', display: 'flex', flexDirection: 'column' as const },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', gap: '12px' },
  cardTitle: { margin: 0, fontSize: '18px', color: '#F9FAFB', fontWeight: '600' },
  precio: { fontSize: '20px', fontWeight: '700', color: '#22C55E', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '6px 12px', borderRadius: '8px' },
  badge: { display: 'inline-block', backgroundColor: '#1F2937', color: '#9CA3AF', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', marginTop: '8px', border: '1px solid #374151' },
  cardBody: { flex: 1, marginBottom: '16px' },
  cardLabel: { margin: '0 0 10px 0', color: '#9CA3AF', fontSize: '13px', fontWeight: '500' },
  tags: { display: 'flex', flexWrap: 'wrap' as const, gap: '8px' },
  tag: { backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '500', border: '1px solid rgba(34, 197, 94, 0.3)' },
  noItems: { color: '#6B7280', fontSize: '13px', fontStyle: 'italic' },
  cardActions: { display: 'flex', gap: '10px', borderTop: '1px solid #374151', paddingTop: '16px', marginTop: 'auto' },
  editBtn: { flex: 1, padding: '10px', border: '1px solid #374151', borderRadius: '8px', backgroundColor: 'transparent', color: '#F9FAFB', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: 'all 0.2s' },
  deleteBtn: { flex: 1, padding: '10px', border: 'none', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', cursor: 'pointer', fontSize: '13px', fontWeight: '500', transition: 'all 0.2s' },
};

export default ProductosPage;