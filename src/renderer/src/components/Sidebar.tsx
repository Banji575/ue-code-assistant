import React from 'react'
import { FolderList, DocumentList } from './Lists'
import { useIndexer } from '../hooks/useIndexer'

export const Sidebar: React.FC = () => {
  const { settings, addDirectory, removeDirectory, addExtraDocument, removeExtraDocument, runIndex, loading } = useIndexer()

  return (
    <div style={{ 
      width: '300px', 
      background: '#252526', 
      color: '#ccc', 
      display: 'flex', 
      flexDirection: 'column',
      padding: '15px',
      borderRight: '1px solid #333',
      overflowY: 'auto'
    }}>
      <h2 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '20px' }}>UE Assistant</h2>
      
      <FolderList 
        dirs={settings.projectDirectories} 
        onAdd={addDirectory} 
        onRemove={removeDirectory} 
      />
      
      <DocumentList 
        docs={settings.extraDocuments} 
        onAdd={addExtraDocument} 
        onRemove={removeExtraDocument} 
      />
      
      <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
        <button 
          onClick={runIndex} 
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            background: loading ? '#555' : '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'wait' : 'pointer'
          }}
        >
          {loading ? 'Indexing...' : 'Rebuild Index'}
        </button>
      </div>
    </div>
  )
}




