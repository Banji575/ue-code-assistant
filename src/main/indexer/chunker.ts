import { v4 as uuidv4 } from 'uuid'
import { Chunk } from '../../shared/types'

const CHUNK_SIZE = 1000 // approx characters
const OVERLAP = 100

export function chunkText(content: string, filePath: string, type: 'code' | 'doc'): Chunk[] {
  const lines = content.split('\n')
  const chunks: Chunk[] = []
  
  let currentChunkLines: string[] = []
  let currentLength = 0
  let startLine = 1
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const lineLength = line.length + 1 // +1 for newline
    
    currentChunkLines.push(line)
    currentLength += lineLength
    
    // If chunk is big enough, save it
    if (currentLength >= CHUNK_SIZE) {
      const endLine = startLine + currentChunkLines.length - 1
      
      chunks.push({
        id: uuidv4(),
        sourcePath: filePath,
        startLine,
        endLine,
        content: currentChunkLines.join('\n'),
        type
      })
      
      // Handle overlap
      // Keep the last few lines for context overlap
      // Simple strategy: keep last N chars roughly? 
      // Or just keep last 3-5 lines if possible.
      const overlapLinesCount = Math.min(currentChunkLines.length, 5)
      const overlapLines = currentChunkLines.slice(-overlapLinesCount)
      
      // Reset for next chunk, starting with overlap
      currentChunkLines = [...overlapLines]
      currentLength = currentChunkLines.reduce((sum, l) => sum + l.length + 1, 0)
      startLine = endLine - overlapLinesCount + 1 + 1 // Start next chunk after the non-overlapped part
      // Wait, startLine logic needs to be precise.
      // Let's simplify: just set startLine for the NEXT chunk.
      // The current chunk started at `startLine`. It ended at `endLine`.
      // The next chunk starts at `endLine - overlapLinesCount + 1`.
      startLine = endLine - overlapLinesCount + 1
    }
  }
  
  // Remaining content
  if (currentChunkLines.length > 0) {
    chunks.push({
      id: uuidv4(),
      sourcePath: filePath,
      startLine,
      endLine: startLine + currentChunkLines.length - 1,
      content: currentChunkLines.join('\n'),
      type
    })
  }
  
  return chunks
}




