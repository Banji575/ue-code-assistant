import { useState, useEffect } from 'react'
import { AppSettings } from '../../../shared/types'

export function useIndexer() {
  const [settings, setSettings] = useState<AppSettings>({
    projectDirectories: [],
    extraDocuments: [],
    fileExtensions: []
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const data = await window.electron.ipcRenderer.invoke('settings:get')
    setSettings(data)
  }

  const addDirectory = async () => {
    const newDirs = await window.electron.ipcRenderer.invoke('index:addDirectory')
    setSettings(prev => ({ ...prev, projectDirectories: newDirs }))
  }

  const removeDirectory = async (path: string) => {
    const newDirs = await window.electron.ipcRenderer.invoke('index:removeDirectory', path)
    setSettings(prev => ({ ...prev, projectDirectories: newDirs }))
  }
  
  const addExtraDocument = async () => {
    const newDocs = await window.electron.ipcRenderer.invoke('index:addExtraDocument')
    setSettings(prev => ({ ...prev, extraDocuments: newDocs }))
  }

  const removeExtraDocument = async (path: string) => {
    const newDocs = await window.electron.ipcRenderer.invoke('index:removeExtraDocument', path)
    setSettings(prev => ({ ...prev, extraDocuments: newDocs }))
  }

  const runIndex = async () => {
    setLoading(true)
    try {
      await window.electron.ipcRenderer.invoke('index:run')
      alert('Indexing complete!')
    } catch (e) {
      console.error(e)
      alert('Indexing failed')
    } finally {
      setLoading(false)
    }
  }

  return {
    settings,
    addDirectory,
    removeDirectory,
    addExtraDocument,
    removeExtraDocument,
    runIndex,
    loading
  }
}




