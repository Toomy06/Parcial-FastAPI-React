export function Button({ children, onClick, type = 'button', variant = 'primary', disabled = false }) {
  const baseStyle = {
    padding: '10px 20px',
    border: '2px solid #000000',
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    opacity: disabled ? 0.6 : 1,
    transition: 'all 0.2s',
  };

  const variants = {
    primary: { backgroundColor: '#ff0000', color: '#ffffff' },
    danger: { backgroundColor: '#ff0000', color: '#ffffff' },
    secondary: { backgroundColor: '#ffffff', color: '#000000' },
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{ ...baseStyle, ...variants[variant] }}>
      {children}
    </button>
  );
}

export default Button;