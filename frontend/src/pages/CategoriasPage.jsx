import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Loading } from '../components/Loading';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Alert } from '../components/Alert';

export function CategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [nombre, setNombre] = useState('');

  useEffect(() => { loadCategorias(); }, []);

  const loadCategorias = async () => {
    try {
      setLoading(true);
      const data = await api.getCategorias();
      setCategorias(data);
      setError('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await api.updateCategoria(editId, nombre);
      else await api.createCategoria(nombre);
      setNombre(''); setShowForm(false); setEditId(null);
      loadCategorias();
    } catch (err) { setError(err.message); }
  };

  const handleEdit = (c) => { setNombre(c.nombre); setEditId(c.id); setShowForm(true); };
  const handleDelete = async (id) => { if (!confirm('Eliminar categoria?')) return; try { await api.deleteCategoria(id); loadCategorias(); } catch (err) { setError(err.message); } };
  const resetForm = () => { setNombre(''); setShowForm(false); setEditId(null); };

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Categorias</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancelar' : '+ Nueva Categoria'}</Button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>{editId ? 'Editar Categoria' : 'Nueva Categoria'}</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <Input label="Nombre de la Categoria" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            <div style={styles.formButtons}>
              <Button type="submit">{editId ? 'Actualizar' : 'Crear'}</Button>
              {editId && <Button type="button" variant="secondary" onClick={resetForm}>Cancelar</Button>}
            </div>
          </form>
        </div>
      )}

      {error && <Alert type="error">{error}</Alert>}

      <div style={styles.grid}>
        {categorias.length === 0 ? (
          <p style={styles.empty}>No hay categorias registradas</p>
        ) : (
          categorias.map((c) => (
            <div key={c.id} style={styles.card}>
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{c.nombre}</h3>
              </div>
              <div style={styles.cardActions}>
                <button onClick={() => handleEdit(c)} style={styles.editBtn}>Editar</button>
                <button onClick={() => handleDelete(c.id)} style={styles.deleteBtn}>Eliminar</button>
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
  formButtons: { display: 'flex', gap: '12px', marginTop: '10px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' },
  empty: { textAlign: 'center', color: '#666', padding: '40px', gridColumn: '1 / -1' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', border: '2px solid #000000' },
  cardContent: { marginBottom: '16px' },
  cardTitle: { margin: 0, fontSize: '18px', color: '#000000' },
  cardActions: { display: 'flex', gap: '10px', borderTop: '1px solid #eee', paddingTop: '15px' },
  editBtn: { flex: 1, padding: '8px', border: '2px solid #000000', borderRadius: '6px', backgroundColor: '#ffffff', color: '#000000', cursor: 'pointer', fontSize: '13px' },
  deleteBtn: { flex: 1, padding: '8px', border: 'none', borderRadius: '6px', backgroundColor: '#ff0000', color: '#ffffff', cursor: 'pointer', fontSize: '13px' },
};