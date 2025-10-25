import { useState } from 'react'
import '../styles/pages/Transactions.scss'

// Maquette statique inspirée du wireframe fourni
const initialTransactions = [
  {
    id: 1,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$5.00',
    balance: '$2082.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  },
  {
    id: 2,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$10.00',
    balance: '$2087.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  },
  {
    id: 3,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$20.00',
    balance: '$2097.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  },
  {
    id: 4,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$30.00',
    balance: '$2117.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  },
  {
    id: 5,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$40.00',
    balance: '$2147.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  },
  {
    id: 6,
    date: 'June 20th, 2020',
    description: 'Golden Sun Bakery',
    amount: '$50.00',
    balance: '$2187.79',
    type: 'Electronic',
    category: 'Food',
    notes: ''
  }
]

export default function Transactions() {
  const [expanded, setExpanded] = useState(new Set())
  const [rows, setRows] = useState(initialTransactions)
  const [editing, setEditing] = useState({}) // { [id]: {category: bool, notes: bool} }

  const toggleRow = (id) => {
    const next = new Set(expanded)
    next.has(id) ? next.delete(id) : next.add(id)
    setExpanded(next)
  }

  const startEdit = (id, field) => {
    setEditing((e) => ({ ...e, [id]: { ...e[id], [field]: true } }))
  }
  const stopEdit = (id, field) => {
    setEditing((e) => ({ ...e, [id]: { ...e[id], [field]: false } }))
  }
  const updateField = (id, field, value) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)))
  }

  return (
    <main className="main bg-dark">
      <section className="account-summary">
        <div className="summary-inner">
          <h2>Argent Bank Checking (x8349)</h2>
          <div className="balance">$2,082.79</div>
          <div className="sub">Available Balance</div>
        </div>
      </section>

      <section className="transactions">
        <h2 className="sr-only">Transactions</h2>
        <div className="table">
          <div className="row head">
            <div className="col arrow" aria-hidden></div>
            <div className="col date">DATE</div>
            <div className="col description">DESCRIPTION</div>
            <div className="col amount">AMOUNT</div>
            <div className="col balance">BALANCE</div>
          </div>

          {rows.map((t) => {
            const isOpen = expanded.has(t.id)
            const isEditingCat = editing[t.id]?.category
            const isEditingNotes = editing[t.id]?.notes
            return (
              <div key={t.id} className={`group ${isOpen ? 'open' : ''}`}>
                <div className="row">
                  <button
                    className={`col arrow toggle ${isOpen ? 'open' : ''}`}
                    aria-label={isOpen ? 'Collapse' : 'Expand'}
                    onClick={() => toggleRow(t.id)}
                  >
                    <i className={`fa fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
                  </button>
                  <div className="col date">{t.date}</div>
                  <div className="col description">{t.description}</div>
                  <div className="col amount">{t.amount}</div>
                  <div className="col balance">{t.balance}</div>
                </div>

                {isOpen && (
                  <div className="details">
                    <div className="detail"><span>Transaction Type:</span> {t.type}</div>
                    <div className="detail">
                      <span>Category:</span>
                      {isEditingCat ? (
                        <>
                          <select
                            value={t.category}
                            onChange={(e) => updateField(t.id, 'category', e.target.value)}
                          >
                            <option>Food</option>
                            <option>Transport</option>
                            <option>Housing</option>
                            <option>Other</option>
                          </select>
                          <button className="icon" onClick={() => stopEdit(t.id, 'category')} aria-label="Save category">
                            <i className="fa fa-check"></i>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="value">{t.category}</span>
                          <button className="icon" onClick={() => startEdit(t.id, 'category')} aria-label="Edit category">
                            <i className="fa fa-pencil"></i>
                          </button>
                        </>
                      )}
                    </div>
                    <div className="detail">
                      <span>Notes:</span>
                      {isEditingNotes ? (
                        <>
                          <input
                            type="text"
                            value={t.notes}
                            onChange={(e) => updateField(t.id, 'notes', e.target.value)}
                            placeholder="Add a note"
                          />
                          <button className="icon" onClick={() => stopEdit(t.id, 'notes')} aria-label="Save notes">
                            <i className="fa fa-check"></i>
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="value">{t.notes || '\u00A0'}</span>
                          <button className="icon" onClick={() => startEdit(t.id, 'notes')} aria-label="Edit notes">
                            <i className="fa fa-pencil"></i>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
