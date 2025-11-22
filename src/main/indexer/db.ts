import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'
import { Chunk } from '../../shared/types'
import path from 'path'
import { app } from 'electron'
import fs from 'fs-extra'

// Database schema
type Data = {
  chunks: Chunk[]
}

const defaultData: Data = { chunks: [] }

// Initialize the DB
let db: Low<Data>

export async function initDB() {
  const userDataPath = app.getPath('userData')
  const dbPath = path.join(userDataPath, 'index.json')
  
  // Ensure directory exists
  await fs.ensureDir(userDataPath)

  const adapter = new JSONFile<Data>(dbPath)
  db = new Low(adapter, defaultData)
  await db.read()
  
  if (!db.data) {
      db.data = defaultData
      await db.write()
  }
}

export async function getDB(): Promise<Low<Data>> {
  if (!db) {
    await initDB()
  }
  return db
}

export async function saveChunks(newChunks: Chunk[]) {
  const database = await getDB()
  // Simple append/replace strategy: for now we might want to clear old chunks for a file if we re-index it
  // But for MVP, let's just add them. 
  // A better strategy is: if re-indexing a file, remove its old chunks first.
  // But since we might be re-indexing everything or specific folders, let's provide a way to clear or upsert.
  
  // For now, let's implement a "replace all" for the MVP re-index flow, 
  // or "append" for new docs.
  // Let's just expose the db and let indexer handle logic.
  
  database.data.chunks.push(...newChunks)
  await database.write()
}

export async function clearDB() {
  const database = await getDB()
  database.data.chunks = []
  await database.write()
}




