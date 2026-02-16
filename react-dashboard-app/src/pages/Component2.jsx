import { useState } from 'react'
import '../App.css'

function Component2() {
  const [items, setItems] = useState(['Learn React', 'Build Projects', 'Master Routing'])
  const [newItem, setNewItem] = useState('')

  const addItem = () => {
    if (newItem.trim()) {
      setItems([...items, newItem])
      setNewItem('')
    }
  }

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div className="page-container">
      <h2 className="page-title">Component 2</h2>
      <div className="page-content">
        <p>This is the second component featuring a simple to-do list manager.</p>
        
        <div style={{ marginBottom: '2rem' }}>
          <h3>To-Do List</h3>
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              placeholder="Add a new item"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addItem()}
              style={{
                padding: '0.5rem',
                fontSize: '1rem',
                borderRadius: '4px',
                border: '1px solid #646cff',
                color: '#000',
                flex: 1,
                maxWidth: '300px'
              }}
            />
            <button onClick={addItem}>Add Item</button>
          </div>

          <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            {items.map((item, index) => (
              <li
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem',
                  marginBottom: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px'
                }}
              >
                <span>{item}</span>
                <button
                  onClick={() => removeItem(index)}
                  style={{
                    padding: '0.4rem 0.8rem',
                    fontSize: '0.9rem',
                    background: '#ff6b6b'
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
          {items.length === 0 && <p style={{ color: '#999' }}>No items yet. Add one to get started!</p>}
        </div>
      </div>
    </div>
  )
}

export default Component2
