import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'danger' | 'secondary';
  disabled?: boolean;
  fullWidth?: boolean;
}

export function Button({ children, onClick, type = 'button', variant = 'primary', disabled = false, fullWidth = false }: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '10px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  };

  const variants: Record<string, React.CSSProperties> = {
    primary: { 
      backgroundColor: '#22C55E', 
      color: '#FFFFFF',
      boxShadow: '0 2px 4px rgba(34, 197, 94, 0.3)',
    },
    danger: { 
      backgroundColor: '#EF4444', 
      color: '#FFFFFF',
      boxShadow: '0 2px 4px rgba(239, 68, 68, 0.3)',
    },
    secondary: { 
      backgroundColor: '#374151', 
      color: '#F9FAFB',
      border: '1px solid #4B5563',
      boxShadow: 'none',
    },
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled} 
      style={{ ...baseStyle, ...variants[variant] }}
      onMouseEnter={(e) => {
        if (!disabled && variant === 'primary') {
          e.currentTarget.style.backgroundColor = '#16A34A';
          e.currentTarget.style.transform = 'translateY(-1px)';
        } else if (!disabled && variant === 'danger') {
          e.currentTarget.style.backgroundColor = '#DC2626';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && variant === 'primary') {
          e.currentTarget.style.backgroundColor = '#22C55E';
          e.currentTarget.style.transform = 'translateY(0)';
        } else if (!disabled && variant === 'danger') {
          e.currentTarget.style.backgroundColor = '#EF4444';
        }
      }}
    >
      {children}
    </button>
  );
}

export default Button;