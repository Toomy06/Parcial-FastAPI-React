import React from 'react';
import { Button } from './Button';
import { Input } from './Input';
import { Categoria } from '../services/categoriaService';
import { Ingrediente } from '../services/ingredienteService';

interface ProductoModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (data: ProductoFormData) => void;
  categorias: Categoria[];
  ingredientes: Ingrediente[];
  editData?: ProductoFormData;
  isEdit: boolean;
}

export interface ProductoFormData {
  nombre: string;
  precio: string;
  categoria_id: string;
  ingredientes_ids: number[];
}

export function ProductoModal({ show, onClose, onSubmit, categorias, ingredientes, editData, isEdit }: ProductoModalProps) {
  const [form, setForm] = React.useState<ProductoFormData>(
    editData || { nombre: '', precio: '', categoria_id: '', ingredientes_ids: [] }
  );

  React.useEffect(() => {
    if (editData) setForm(editData);
    else setForm({ nombre: '', precio: '', categoria_id: '', ingredientes_ids: [] });
  }, [editData, show]);

  if (!show) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleCheckbox = (id: number) => {
    const curr = form.ingredientes_ids || [];
    setForm({
      ...form,
      ingredientes_ids: curr.includes(id) ? curr.filter(i => i !== id) : [...curr, id],
    });
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h3 style={titleStyle}>{isEdit ? 'Editar Producto' : 'Nuevo Producto'}</h3>
          <button onClick={onClose} style={closeButton}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={rowStyle}>
            <Input
              label="Nombre del Producto"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
            <Input
              label="Precio ($)"
              type="number"
              step="0.01"
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
              required
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Categoria</label>
            <select
              value={form.categoria_id}
              onChange={(e) => setForm({ ...form, categoria_id: e.target.value })}
              style={selectStyle}
              required
            >
              <option value="">Seleccionar...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Ingredientes</label>
            <div style={checkboxGroupStyle}>
              {ingredientes.length === 0 ? (
                <p style={noIngredients}>No hay ingredientes disponibles</p>
              ) : (
                ingredientes.map((i) => (
                  <label key={i.id} style={checkboxStyle}>
                    <input
                      type="checkbox"
                      checked={form.ingredientes_ids?.includes(i.id)}
                      onChange={() => handleCheckbox(i.id)}
                      style={checkboxInput}
                    />
                    <span style={checkboxLabelStyle}>{i.nombre}</span>
                  </label>
                ))
              )}
            </div>
          </div>
          <div style={buttonsStyle}>
            <Button type="submit" fullWidth>{isEdit ? 'Guardar Cambios' : 'Crear Producto'}</Button>
            <Button type="button" variant="secondary" fullWidth onClick={onClose}>Cancelar</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  animation: 'fadeIn 0.2s ease-out',
};

const modalStyle: React.CSSProperties = {
  backgroundColor: '#1F2937', borderRadius: '20px', padding: '28px',
  width: '90%', maxWidth: '560px', border: '1px solid #374151',
  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
  animation: 'scaleIn 0.2s ease-out',
};

const headerStyle: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px',
};

const closeButton: React.CSSProperties = {
  background: 'none', border: 'none', color: '#9CA3AF', cursor: 'pointer', padding: '8px',
  borderRadius: '8px', transition: 'all 0.2s',
};

const titleStyle: React.CSSProperties = { margin: 0, color: '#F9FAFB', fontSize: '22px', fontWeight: '600' };

const formStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '20px' };

const rowStyle: React.CSSProperties = { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' };

const fieldStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column' };

const labelStyle: React.CSSProperties = { fontWeight: '600', marginBottom: '8px', color: '#F9FAFB', fontSize: '14px' };

const selectStyle: React.CSSProperties = {
  padding: '14px 16px', border: '1px solid #374151', borderRadius: '10px',
  fontSize: '14px', backgroundColor: '#273549', color: '#F9FAFB', outline: 'none',
  cursor: 'pointer',
};

const checkboxGroupStyle: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: '10px' };

const checkboxStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' };

const checkboxInput: React.CSSProperties = {
  width: '18px', height: '18px', accentColor: '#22C55E', cursor: 'pointer',
};

const checkboxLabelStyle: React.CSSProperties = {
  padding: '6px 14px', backgroundColor: '#273549', color: '#F9FAFB',
  borderRadius: '20px', fontSize: '13px', border: '1px solid #374151',
};

const noIngredients: React.CSSProperties = { margin: 0, color: '#6B7280', fontSize: '13px', fontStyle: 'italic' };

const buttonsStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' };

export default ProductoModal;