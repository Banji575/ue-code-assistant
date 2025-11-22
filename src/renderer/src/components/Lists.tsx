import React from 'react'

interface Props {
  dirs: string[]
  onAdd: () => void
  onRemove: (path: string) => void
}

export const FolderList: React.FC<Props> = ({ dirs, onAdd, onRemove }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: 0, fontSize: '1rem', color: '#ddd' }}>Project Directories</h3>
        <button onClick={onAdd} style={btnStyle}>+</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {dirs.map(dir => (
          <li key={dir} style={{ 
            background: '#333', 
            padding: '8px', 
            marginBottom: '5px', 
            borderRadius: '4px',
            fontSize: '0.85rem',
            display: 'flex', 
            justifyContent: 'space-between',
            wordBreak: 'break-all'
          }}>
            <span>{dir}</span>
            <button onClick={() => onRemove(dir)} style={{...btnStyle, background: '#555', marginLeft: '5px'}}>x</button>
          </li>
        ))}
        {dirs.length === 0 && <li style={{ color: '#888', fontSize: '0.85rem' }}>No directories added.</li>}
      </ul>
    </div>
  )
}

interface DocProps {
  docs: string[]
  onAdd: () => void
  onRemove: (path: string) => void
}

export const DocumentList: React.FC<DocProps> = ({ docs, onAdd, onRemove }) => {
    return (
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <h3 style={{ margin: 0, fontSize: '1rem', color: '#ddd' }}>Extra Documents</h3>
          <button onClick={onAdd} style={btnStyle}>+</button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {docs.map(doc => (
            <li key={doc} style={{ 
              background: '#333', 
              padding: '8px', 
              marginBottom: '5px', 
              borderRadius: '4px',
              fontSize: '0.85rem',
              display: 'flex', 
              justifyContent: 'space-between',
              wordBreak: 'break-all'
            }}>
              <span>{doc}</span>
              <button onClick={() => onRemove(doc)} style={{...btnStyle, background: '#555', marginLeft: '5px'}}>x</button>
            </li>
          ))}
          {docs.length === 0 && <li style={{ color: '#888', fontSize: '0.85rem' }}>No documents added.</li>}
        </ul>
      </div>
    )
  }

const btnStyle = {
  background: '#444',
  color: 'white',
  border: 'none',
  borderRadius: '3px',
  cursor: 'pointer',
  padding: '2px 8px'
}




