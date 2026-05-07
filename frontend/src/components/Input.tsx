interface InputProps {
  label?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  step?: string;
}

export function Input({ label, value, onChange, type = 'text', placeholder, required = false }: InputProps) {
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
  wrapper: { display: 'flex', flexDirection: 'column' as const, gap: '8px' },
  label: { fontWeight: '500', color: '#F9FAFB', fontSize: '14px' },
  input: { 
    padding: '14px 16px', 
    border: '1px solid #374151', 
    borderRadius: '10px', 
    fontSize: '14px', 
    transition: 'all 0.2s',
    backgroundColor: '#1F2937',
    color: '#F9FAFB',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
};

export default Input;