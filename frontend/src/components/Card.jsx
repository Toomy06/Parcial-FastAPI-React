export function Card({ children, title, onDelete, onEdit }) {
  return (
    <div style={styles.card}>
      {title && <h3 style={styles.title}>{title}</h3>}
      <div style={styles.content}>{children}</div>
      {(onDelete || onEdit) && (
        <div style={styles.actions}>
          {onEdit && <button onClick={onEdit} style={styles.editBtn}>✏️</button>}
          {onDelete && <button onClick={onDelete} style={styles.deleteBtn}>🗑️</button>}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: { border: '1px solid #e0e0e0', borderRadius: '10px', padding: '16px', backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  title: { margin: '0 0 12px 0', fontSize: '18px', color: '#1a1a2e' },
  content: { marginBottom: '12px' },
  actions: { display: 'flex', gap: '8px', justifyContent: 'flex-end', borderTop: '1px solid #f0f0f0', paddingTop: '12px' },
  editBtn: { padding: '6px 12px', border: 'none', borderRadius: '6px', backgroundColor: '#f0f0f0', cursor: 'pointer', fontSize: '14px' },
  deleteBtn: { padding: '6px 12px', border: 'none', borderRadius: '6px', backgroundColor: '#ffe0e0', color: '#c00', cursor: 'pointer', fontSize: '14px' },
};

export default Card;