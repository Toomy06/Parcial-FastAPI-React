import React from 'react';

interface ConfirmModalProps {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

export function ConfirmModal({ 
  show, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText = 'Eliminar',
  cancelText = 'Cancelar',
}: ConfirmModalProps) {
  if (!show) return null;

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={iconContainer}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18"/>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            <line x1="10" y1="11" x2="10" y2="17"/>
            <line x1="14" y1="11" x2="14" y2="17"/>
          </svg>
        </div>
        <h3 style={titleStyle}>{title}</h3>
        <p style={messageStyle}>{message}</p>
        <div style={buttonsContainer}>
          <button style={cancelButton} onClick={onClose} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4B5563'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#374151'}>
            {cancelText}
          </button>
          <button style={confirmButton} onClick={onConfirm} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#B91C1C'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#DC2626'}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(4px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 2000,
  animation: 'fadeIn 0.2s ease-out',
};

const modalStyle: React.CSSProperties = {
  backgroundColor: '#1F2937',
  borderRadius: '16px',
  padding: '32px',
  width: '90%',
  maxWidth: '420px',
  border: '1px solid #374151',
  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
  textAlign: 'center',
  animation: 'scaleIn 0.2s ease-out',
};

const iconContainer: React.CSSProperties = {
  width: '56px',
  height: '56px',
  margin: '0 auto 20px',
  backgroundColor: 'rgba(220, 38, 38, 0.15)',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#EF4444',
};

const titleStyle: React.CSSProperties = {
  margin: '0 0 12px 0',
  fontSize: '20px',
  fontWeight: '600',
  color: '#F9FAFB',
};

const messageStyle: React.CSSProperties = {
  margin: '0 0 28px 0',
  fontSize: '14px',
  color: '#9CA3AF',
  lineHeight: '1.6',
};

const buttonsContainer: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  justifyContent: 'center',
};

const cancelButton: React.CSSProperties = {
  flex: 1,
  padding: '12px 24px',
  border: '1px solid #374151',
  borderRadius: '10px',
  backgroundColor: '#374151',
  color: '#F9FAFB',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s',
};

const confirmButton: React.CSSProperties = {
  flex: 1,
  padding: '12px 24px',
  border: 'none',
  borderRadius: '10px',
  backgroundColor: '#DC2626',
  color: '#FFFFFF',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s',
  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
};

export default ConfirmModal;