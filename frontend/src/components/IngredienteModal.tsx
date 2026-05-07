import React from 'react';
import { Button } from './Button';
import { Input } from './Input';

interface IngredienteModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (nombre: string) => void;
  editNombre?: string;
  isEdit: boolean;
}

export function IngredienteModal({ show, onClose, onSubmit, editNombre, isEdit }: IngredienteModalProps) {
  const [nombre, setNombre] = React.useState(editNombre || '');

  React.useEffect(() => {
    if (editNombre) setNombre(editNombre);
    else setNombre('');
  }, [editNombre, show]);

  if (!show) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(nombre);
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div style={headerStyle}>
          <h3 style={titleStyle}>{isEdit ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}</h3>
          <button onClick={onClose} style={closeButton}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} style={formStyle}>
          <Input
            label="Nombre del Ingrediente"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <div style={buttonsStyle}>
            <Button type="submit" fullWidth>{isEdit ? 'Guardar Cambios' : 'Crear Ingrediente'}</Button>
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
  width: '90%', maxWidth: '440px', border: '1px solid #374151',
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

const buttonsStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' };

export default IngredienteModal;