export function Input({ label, value, onChange, type = 'text', placeholder, required = false }) {
  return (
    <div style={styles.wrapper}>
      {label && <label style={styles.label}>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column' },
  label: { fontWeight: '600', marginBottom: '6px', color: '#444', fontSize: '14px' },
  input: { padding: '12px', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', transition: 'border-color 0.2s' },
};

export default Input;