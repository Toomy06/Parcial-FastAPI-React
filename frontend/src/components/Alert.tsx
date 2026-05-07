interface AlertProps {
  type?: 'error' | 'success' | 'info' | 'warning';
  children: React.ReactNode;
}

export function Alert({ type = 'error', children }: AlertProps) {
  const stylesMap: Record<string, { bg: string; border: string; color: string; icon: string }> = {
    error: { bg: '#451a1a', border: '#EF4444', color: '#FCA5A5', icon: '✕' },
    success: { bg: '#14532d', border: '#22C55E', color: '#86EFAC', icon: '✓' },
    info: { bg: '#1e3a5f', border: '#3B82F6', color: '#93C5FD', icon: 'ℹ' },
    warning: { bg: '#451a03', border: '#F59E0B', color: '#FCD34D', icon: '!' },
  };

  const style = stylesMap[type];

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '14px 18px',
      borderRadius: '10px',
      border: `1px solid ${style.border}`,
      backgroundColor: style.bg,
      color: style.color,
      fontSize: '14px',
      marginBottom: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    }}>
      <span style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        width: '20px', 
        height: '20px', 
        borderRadius: '50%', 
        backgroundColor: style.border,
        color: '#111827',
        fontSize: '12px',
        fontWeight: 'bold',
      }}>
        {style.icon}
      </span>
      <span>{children}</span>
    </div>
  );
}

export default Alert;