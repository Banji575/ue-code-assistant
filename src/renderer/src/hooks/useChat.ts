import { useState } from 'react'
import { ChatResponse, Chunk } from '../../../shared/types'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  chunks?: Chunk[] // Context chunks for assistant messages
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)

  const askQuestion = async (question: string) => {
    if (!question.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: question
    }

    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      // Call IPC
      const response: ChatResponse = await window.electron.ipcRenderer.invoke('chat:ask', question)
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.prompt, // For now we display the prompt as the "answer"
        chunks: response.chunks
      }
      
      setMessages(prev => [...prev, assistantMsg])
    } catch (e) {
      console.error(e)
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Error generating response.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => setMessages([])

  return {
    messages,
    askQuestion,
    loading,
    clearChat
  }
}




