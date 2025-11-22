import { scanDirectory, readFile } from './fileScanner'
import { chunkText } from './chunker'
import { addToIndex, clearIndex, initSearch } from './search'
import { saveChunks, clearDB, getDB } from './db'
import { Chunk } from '../../shared/types'
import path from 'path'

// In-memory check to avoid double indexing if needed, but for now we trust the caller
let isIndexing = false

export async function indexAll(directories: string[], extraDocs: string[]) {
  if (isIndexing) return
  isIndexing = true
  console.log('Starting full index...')

  try {
    // 1. Clear existing index/db
    await clearDB()
    clearIndex()
    
    // 2. Scan and index directories
    for (const dir of directories) {
      await indexDirectory(dir, false) // false = don't clear db, we just cleared it
    }
    
    // 3. Scan and index extra docs
    for (const docPath of extraDocs) {
      await indexFile(docPath)
    }
    
    // 4. Load chunks from DB into FlexSearch (if we had persistence across restarts)
    // But here we are building DB and Index simultaneously. 
    // If we restarted the app, we would need a loadIndexFromDB() function.
    // For this MVP, we re-index on demand or in memory.
    // TODO: Implement loadFromDB on app startup.
    
  } catch (err) {
    console.error('Indexing failed:', err)
  } finally {
    isIndexing = false
    console.log('Indexing complete.')
  }
}

export async function loadIndexFromDB() {
   const db = await getDB()
   const chunks = db.data.chunks
   if (chunks.length > 0) {
     console.log(`Loading ${chunks.length} chunks from DB into search index...`)
     addToIndex(chunks)
   }
}

export async function indexDirectory(dirPath: string, clear = true) {
  console.log(`Indexing directory: ${dirPath}`)
  const files = await scanDirectory(dirPath)
  
  const allChunks: Chunk[] = []
  
  for (const file of files) {
    try {
      const content = await readFile(file)
      // Determine type based on extension
      const ext = path.extname(file).toLowerCase()
      const type = (ext === '.md' || ext === '.txt') ? 'doc' : 'code'
      
      const chunks = chunkText(content, file, type)
      allChunks.push(...chunks)
    } catch (e) {
      console.warn(`Failed to read/chunk file ${file}:`, e)
    }
  }
  
  await saveChunks(allChunks)
  addToIndex(allChunks)
}

export async function indexFile(filePath: string) {
  console.log(`Indexing file: ${filePath}`)
  try {
    const content = await readFile(filePath)
    const ext = path.extname(filePath).toLowerCase()
    const type = (ext === '.md' || ext === '.txt') ? 'doc' : 'code'
    
    const chunks = chunkText(content, filePath, type)
    await saveChunks(chunks)
    addToIndex(chunks)
  } catch (e) {
    console.warn(`Failed to index file ${filePath}:`, e)
  }
}




