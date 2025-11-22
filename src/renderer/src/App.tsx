import React from 'react'
import { Sidebar } from './components/Sidebar'
import { ChatView } from './components/ChatView'

export default function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <Sidebar />
      <ChatView />
    </div>
  )
}




