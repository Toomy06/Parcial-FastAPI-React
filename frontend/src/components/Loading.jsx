export function Loading() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.spinner}></div>
      <p style={styles.text}>Cargando...</p>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px' },
  spinner: {
    width: '50px', height: '50px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #e94560',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  text: { marginTop: '16px', color: '#666', fontSize: '16px' },
};

export default Loading;