export function Alert({ type = 'error', children }) {
  const styles = {
    error: { backgroundColor: '#fee', borderColor: '#fcc', color: '#c00' },
    success: { backgroundColor: '#efe', borderColor: '#cfc', color: '#060' },
    info: { backgroundColor: '#eef', borderColor: '#ccf', color: '#006' },
    warning: { backgroundColor: '#ffe', borderColor: '#ffc', color: '#660' },
  };

  const icons = {
    error: '❌',
    success: '✅',
    info: 'ℹ️',
    warning: '⚠️',
  };

  return (
    <div style={{ ...styles.base, ...styles[type] }}>
      <span style={styles.icon}>{icons[type]}</span>
      <span>{children}</span>
    </div>
  );
}

const styles = {
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid',
    fontSize: '14px',
    marginBottom: '20px',
  },
  icon: { fontSize: '16px' },
};

export default Alert;