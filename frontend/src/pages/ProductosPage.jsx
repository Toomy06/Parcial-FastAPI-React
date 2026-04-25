import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Loading } from '../components/Loading';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Alert } from '../components/Alert';

export function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [categorias, setCategorias] = useState([]);
  const [materiales, setMateriales] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ nombre: '', precio: '', categoria_id: '', materiales_ids: [] });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodData, catData, matData] = await Promise.all([
        api.getProductos(),
        api.getCategorias(),
        api.getMateriales(),
      ]);
      setProductos(prodData);
      setCategorias(catData);
      setMateriales(matData);
      setError('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const precio = parseFloat(form.precio);
      if (editId) await api.updateProducto(editId, form.nombre, precio, form.categoria_id, form.materiales_ids);
      else await api.createProducto(form.nombre, precio, form.categoria_id, form.materiales_ids);
      resetForm();
      loadData();
    } catch (err) { setError(err.message); }
  };

  const handleEdit = (p) => {
    setForm({ nombre: p.nombre, precio: p.precio?.toString() || '', categoria_id: p.categoria_id, materiales_ids: p.materiales?.map(m => m.id) || [] });
    setEditId(p.id); setShowForm(true);
  };

  const handleDelete = async (id) => { if (!confirm('Eliminar?')) return; try { await api.deleteProducto(id); loadData(); } catch (err) { setError(err.message); } };
  const resetForm = () => { setForm({ nombre: '', precio: '', categoria_id: '', materiales_ids: [] }); setShowForm(false); setEditId(null); };
  const handleCheckbox = (id) => {
    const curr = form.materiales_ids || [];
    setForm({ ...form, materiales_ids: curr.includes(id) ? curr.filter(i => i !== id) : [...curr, id] });
  };
  const getCategoriaNombre = (catId) => categorias.find(c => c.id === catId)?.nombre || 'Sin categoria';
  const formatPrecio = (precio) => precio ? `$${precio.toFixed(2)}` : '$0.00';

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Productos</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancelar' : '+ Nuevo Producto'}</Button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>{editId ? 'Editar Producto' : 'Nuevo Producto'}</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.row}>
              <Input label="Nombre del Producto" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
              <Input label="Precio ($)" type="number" step="0.01" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Categoria</label>
              <select value={form.categoria_id} onChange={(e) => setForm({ ...form, categoria_id: e.target.value })} style={styles.select} required>
                <option value="">Seleccionar...</option>
                {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Materiales</label>
              <div style={styles.checkboxGroup}>
                {materiales.map((m) => (
                  <label key={m.id} style={styles.checkbox}>
                    <input type="checkbox" checked={form.materiales_ids?.includes(m.id)} onChange={() => handleCheckbox(m.id)} />
                    <span style={styles.checkboxLabel}>{m.nombre}</span>
                  </label>
                ))}
              </div>
            </div>
            <div style={styles.formButtons}>
              <Button type="submit">{editId ? 'Actualizar' : 'Crear'}</Button>
              {editId && <Button type="button" variant="secondary" onClick={resetForm}>Cancelar</Button>}
            </div>
          </form>
        </div>
      )}

      {error && <Alert type="error">{error}</Alert>}

      <div style={styles.grid}>
        {productos.length === 0 ? (
          <p style={styles.empty}>No hay productos registrados</p>
        ) : (
          productos.map((p) => (
            <div key={p.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{p.nombre}</h3>
                <span style={styles.precio}>{formatPrecio(p.precio)}</span>
              </div>
              <span style={styles.badge}>{getCategoriaNombre(p.categoria_id)}</span>
              <div style={styles.cardBody}>
                <p style={styles.cardText}>Materiales:</p>
                <div style={styles.tags}>
                  {p.materiales?.length > 0 ? (
                    p.materiales.map((m) => <span key={m.id} style={styles.tag}>{m.nombre}</span>)
                  ) : (
                    <span style={styles.noItems}>Sin materiales</span>
                  )}
                </div>
              </div>
              <div style={styles.cardActions}>
                <button onClick={() => handleEdit(p)} style={styles.editBtn}>Editar</button>
                <button onClick={() => handleDelete(p.id)} style={styles.deleteBtn}>Eliminar</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  title: { fontSize: '28px', color: '#000000', margin: 0 },
  formCard: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', marginBottom: '30px', border: '2px solid #000000' },
  formTitle: { marginTop: 0, marginBottom: '20px', color: '#000000' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  row: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' },
  field: { display: 'flex', flexDirection: 'column' },
  label: { fontWeight: '600', marginBottom: '6px', color: '#000000' },
  select: { padding: '12px', border: '2px solid #000000', borderRadius: '8px', fontSize: '14px', backgroundColor: '#ffffff' },
  checkboxGroup: { display: 'flex', flexWrap: 'wrap', gap: '12px' },
  checkbox: { display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' },
  checkboxLabel: { padding: '6px 12px', backgroundColor: '#f0f0f0', borderRadius: '20px', fontSize: '13px' },
  formButtons: { display: 'flex', gap: '12px', marginTop: '10px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
  empty: { textAlign: 'center', color: '#666', padding: '40px', gridColumn: '1 / -1' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '2px solid #000000' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px', gap: '10px' },
  cardTitle: { margin: 0, fontSize: '20px', color: '#000000' },
  precio: { fontSize: '22px', fontWeight: 'bold', color: '#000000' },
  badge: { display: 'inline-block', backgroundColor: '#000000', color: '#ffffff', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', marginBottom: '12px' },
  cardBody: { marginBottom: '16px' },
  cardText: { margin: '0 0 8px 0', color: '#666', fontSize: '14px' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  tag: { backgroundColor: '#f0f0f0', color: '#000000', padding: '4px 10px', borderRadius: '15px', fontSize: '13px' },
  noItems: { color: '#999', fontStyle: 'italic', fontSize: '13px' },
  cardActions: { display: 'flex', gap: '10px', borderTop: '1px solid #eee', paddingTop: '15px' },
  editBtn: { flex: 1, padding: '8px', border: '2px solid #000000', borderRadius: '6px', backgroundColor: '#ffffff', color: '#000000', cursor: 'pointer', fontSize: '13px' },
  deleteBtn: { flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: '#ff0202', color: '#ffffff', cursor: 'pointer', fontSize: '13px' },
};