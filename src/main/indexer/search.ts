import { Document } from 'flexsearch'
import { Chunk, SearchResult } from '../../shared/types'

// We use Document index to store fields
// flexsearch types can be tricky in TS, using 'any' for the index instance to avoid complex generics issues for scaffolding
let index: any 

export function initSearch() {
  index = new Document({
    document: {
      id: 'id',
      index: ['content', 'sourcePath'],
      store: ['id', 'content', 'sourcePath', 'startLine', 'endLine', 'type']
    },
    tokenize: 'forward',
    charset: 'latin:extra', // Supports some extra chars; for full unicode might need advanced config
    cache: true
  })
}

export function addToIndex(chunks: Chunk[]) {
  if (!index) initSearch()
  
  chunks.forEach(chunk => {
    index.add(chunk)
  })
}

export function clearIndex() {
  initSearch()
}

export async function searchIndex(query: string, limit: number = 10): Promise<SearchResult[]> {
  if (!index) return []

  // Perform search
  const results = await index.search(query, {
    limit,
    enrich: true // This brings back the stored document fields
  })
  
  // Results format from flexsearch with enrich: true is:
  // [ { field: 'content', result: [ { id, doc: {...} }, ... ] }, ... ]
  
  const combinedResults = new Map<string, SearchResult>()
  
  results.forEach((fieldResult: any) => {
    fieldResult.result.forEach((item: any) => {
      if (!combinedResults.has(item.id)) {
        combinedResults.set(item.id, {
          chunk: item.doc as Chunk,
          score: 0 // Flexsearch doesn't expose score easily in this mode, we simulate ranking by order
        })
      }
    })
  })
  
  // Convert map to array
  return Array.from(combinedResults.values()).slice(0, limit)
}




