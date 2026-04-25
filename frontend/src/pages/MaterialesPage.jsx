import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Loading } from '../components/Loading';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Alert } from '../components/Alert';

export function MaterialesPage() {
  const [materiales, setMateriales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [nombre, setNombre] = useState('');

  useEffect(() => { loadMateriales(); }, []);

  const loadMateriales = async () => {
    try {
      setLoading(true);
      const data = await api.getMateriales();
      setMateriales(data);
      setError('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await api.updateMaterial(editId, nombre);
      else await api.createMaterial(nombre);
      setNombre(''); setShowForm(false); setEditId(null);
      loadMateriales();
    } catch (err) { setError(err.message); }
  };

  const handleEdit = (m) => { setNombre(m.nombre); setEditId(m.id); setShowForm(true); };
  const handleDelete = async (id) => { if (!confirm('Eliminar material?')) return; try { await api.deleteMaterial(id); loadMateriales(); } catch (err) { setError(err.message); } };
  const resetForm = () => { setNombre(''); setShowForm(false); setEditId(null); };

  if (loading) return <Loading />;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Materiales</h1>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancelar' : '+ Nuevo Material'}</Button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>{editId ? 'Editar Material' : 'Nuevo Material'}</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <Input label="Nombre del Material" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            <div style={styles.formButtons}>
              <Button type="submit">{editId ? 'Actualizar' : 'Crear'}</Button>
              {editId && <Button type="button" variant="secondary" onClick={resetForm}>Cancelar</Button>}
            </div>
          </form>
        </div>
      )}

      {error && <Alert type="error">{error}</Alert>}

      <div style={styles.grid}>
        {materiales.length === 0 ? (
          <p style={styles.empty}>No hay materiales registrados</p>
        ) : (
          materiales.map((m) => (
            <div key={m.id} style={styles.card}>
              <div style={styles.cardContent}>
                <h3 style={styles.cardTitle}>{m.nombre}</h3>
              </div>
              <div style={styles.cardActions}>
                <button onClick={() => handleEdit(m)} style={styles.editBtn}>Editar</button>
                <button onClick={() => handleDelete(m.id)} style={styles.deleteBtn}>Eliminar</button>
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