export function Loading() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.spinner}>
        <div style={styles.spinnerInner}></div>
      </div>
      <p style={styles.text}>Cargando datos...</p>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', justifyContent: 'center', padding: '80px', gap: '16px' },
  spinner: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)',
  },
  spinnerInner: {
    width: '36px',
    height: '36px',
    border: '3px solid rgba(255,255,255,0.2)',
    borderTop: '3px solid #FFFFFF',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  text: { color: '#9CA3AF', fontSize: '14px', fontWeight: '500' },
};

export default Loading;