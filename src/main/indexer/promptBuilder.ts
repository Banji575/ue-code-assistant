import { searchIndex } from './search'
import { Chunk } from '../../shared/types'

export async function buildPromptForQuestion(question: string): Promise<{ prompt: string, chunks: Chunk[] }> {
  const results = await searchIndex(question, 8)
  const chunks = results.map(r => r.chunk)
  
  let contextText = ''
  
  chunks.forEach((chunk, index) => {
    contextText += `
=== Fragment ${index + 1} (path: ${chunk.sourcePath}, lines ${chunk.startLine}-${chunk.endLine}) ===
${chunk.content}
`
  })
  
  const prompt = `
User question: "${question}"

Relevant project context:
${contextText}

(End of context)
`

  return { prompt, chunks }
}

export async function callOpenAI(prompt: string): Promise<string | null> {
  // Placeholder
  // In future: import OpenAI from 'openai' ...
  // For now:
  console.log('Prompt generated for OpenAI:', prompt)
  return null // Throw or return null to indicate "not implemented"
}




