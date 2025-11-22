import { ipcMain, dialog } from 'electron'
import Store from 'electron-store'
import { AppSettings, ChatResponse } from '../shared/types'
import { indexAll, indexDirectory, indexFile } from './indexer/indexer'
import { buildPromptForQuestion } from './indexer/promptBuilder'

// Schema for electron-store
type StoreType = {
  settings: AppSettings
}

const store = new Store<StoreType>({
  defaults: {
    settings: {
      projectDirectories: [],
      extraDocuments: [],
      fileExtensions: ['**/*.h', '**/*.cpp', '**/*.ts', '**/*.md'] // defaults
    }
  }
})

export function registerIpcHandlers() {
  // Settings
  ipcMain.handle('settings:get', () => {
    return store.get('settings')
  })

  ipcMain.handle('settings:update', (_, newSettings: Partial<AppSettings>) => {
    const current = store.get('settings')
    store.set('settings', { ...current, ...newSettings })
  })

  // Indexing
  ipcMain.handle('index:run', async () => {
    const { projectDirectories, extraDocuments } = store.get('settings')
    await indexAll(projectDirectories, extraDocuments)
  })

  ipcMain.handle('index:addDirectory', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory']
    })
    
    if (!result.canceled && result.filePaths.length > 0) {
      const dir = result.filePaths[0]
      const current = store.get('settings')
      if (!current.projectDirectories.includes(dir)) {
        const newDirs = [...current.projectDirectories, dir]
        store.set('settings.projectDirectories', newDirs)
        // Trigger partial index? or let user click rebuild? 
        // For better UX, let's index it immediately in background
        indexDirectory(dir, false).catch(console.error)
        return newDirs
      }
      return current.projectDirectories
    }
    return store.get('settings.projectDirectories')
  })

  ipcMain.handle('index:removeDirectory', (_, path: string) => {
    const current = store.get('settings')
    const newDirs = current.projectDirectories.filter(d => d !== path)
    store.set('settings.projectDirectories', newDirs)
    return newDirs
  })

  ipcMain.handle('index:addExtraDocument', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'Text/Code', extensions: ['txt', 'md', 'cpp', 'h', 'cs', 'ts', 'js', 'json'] }]
    })
    
    if (!result.canceled && result.filePaths.length > 0) {
      const file = result.filePaths[0]
      const current = store.get('settings')
      if (!current.extraDocuments.includes(file)) {
        const newDocs = [...current.extraDocuments, file]
        store.set('settings.extraDocuments', newDocs)
        indexFile(file).catch(console.error)
        return newDocs
      }
      return current.extraDocuments
    }
    return store.get('settings.extraDocuments')
  })
  
  ipcMain.handle('index:removeExtraDocument', (_, path: string) => {
    const current = store.get('settings')
    const newDocs = current.extraDocuments.filter(d => d !== path)
    store.set('settings.extraDocuments', newDocs)
    return newDocs
  })

  // Chat
  ipcMain.handle('chat:ask', async (_, question: string): Promise<ChatResponse> => {
    return await buildPromptForQuestion(question)
  })
}




