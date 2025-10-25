import { useEffect, useState } from 'react'

const DEV_MODE = String(import.meta.env.VITE_DEV_MODE).toLowerCase() === 'true'

export default function DevModeBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (DEV_MODE) setVisible(true)
  }, [])

  if (!DEV_MODE || !visible) return null

  return (
    <div style={styles.container} role="status" aria-live="polite">
      <div style={styles.content}>
        <strong style={{ marginRight: 8 }}>Mode développeur activé</strong>
        <span style={{ opacity: 0.85 }}>Certaines données sont mockées.</span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          style={styles.button}
          aria-label="Masquer la notification de mode développeur"
        >
          ×
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    position: 'fixed',
    right: 16,
    bottom: 16,
    zIndex: 9999,
  },
  content: {
    background: 'linear-gradient(135deg,#1f2937,#111827)',
    color: 'white',
    border: '1px solid #374151',
    borderRadius: 10,
    padding: '10px 14px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  button: {
    marginLeft: 10,
    background: 'transparent',
    color: '#9CA3AF',
    border: 'none',
    cursor: 'pointer',
    fontSize: 16,
    lineHeight: 1,
  },
}
