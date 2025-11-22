import React, { useState, useRef, useEffect } from 'react'
import { useChat, Message } from '../hooks/useChat'
import { Chunk } from '../../../shared/types'

export const ChatView: React.FC = () => {
  const { messages, askQuestion, loading } = useChat()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return
    askQuestion(input)
    setInput('')
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: '#1e1e1e', color: '#d4d4d4' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
        {messages.map(msg => (
          <MessageItem key={msg.id} message={msg} />
        ))}
        {loading && <div style={{ padding: '10px', color: '#888' }}>Thinking...</div>}
        <div ref={bottomRef} />
      </div>
      
      <form onSubmit={handleSubmit} style={{ padding: '20px', borderTop: '1px solid #333', display: 'flex' }}>
        <input 
          type="text" 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask about your project..."
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '4px',
            border: '1px solid #444',
            background: '#2d2d2d',
            color: 'white',
            marginRight: '10px'
          }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{
            padding: '10px 20px',
            background: '#007acc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </form>
    </div>
  )
}

const MessageItem: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user'
  return (
    <div style={{ marginBottom: '20px', alignSelf: isUser ? 'flex-end' : 'flex-start' }}>
      <div style={{ fontWeight: 'bold', marginBottom: '5px', color: isUser ? '#569cd6' : '#4ec9b0' }}>
        {isUser ? 'You' : 'Assistant (Prompt Preview)'}
      </div>
      <div style={{ 
        background: isUser ? '#264f78' : '#252526', 
        padding: '15px', 
        borderRadius: '8px',
        whiteSpace: 'pre-wrap',
        maxWidth: '800px',
        lineHeight: '1.5'
      }}>
        {message.content}
      </div>
      {message.chunks && message.chunks.length > 0 && (
        <ContextList chunks={message.chunks} />
      )}
    </div>
  )
}

const ContextList: React.FC<{ chunks: Chunk[] }> = ({ chunks }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <div style={{ marginTop: '10px', border: '1px solid #333', borderRadius: '4px', overflow: 'hidden' }}>
      <button 
        onClick={() => setExpanded(!expanded)}
        style={{ 
          width: '100%', 
          textAlign: 'left', 
          padding: '8px', 
          background: '#333', 
          color: '#ccc',
          border: 'none',
          cursor: 'pointer',
          fontSize: '0.85rem'
        }}
      >
        {expanded ? '▼ Hide' : '► Show'} Relevant Context ({chunks.length} fragments)
      </button>
      
      {expanded && (
        <div style={{ background: '#1e1e1e', padding: '10px' }}>
          {chunks.map((chunk, i) => (
            <div key={chunk.id} style={{ marginBottom: '10px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
              <div style={{ color: '#888', fontSize: '0.8rem', marginBottom: '4px' }}>
                {chunk.sourcePath} (Lines {chunk.startLine}-{chunk.endLine})
              </div>
              <pre style={{ 
                margin: 0, 
                fontSize: '0.8rem', 
                color: '#ce9178', 
                overflowX: 'auto' 
              }}>
                {chunk.content}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}




