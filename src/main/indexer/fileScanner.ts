import fg from 'fast-glob'
import path from 'path'
import fs from 'fs-extra'

// Default patterns if none provided
const DEFAULT_PATTERNS = [
  '**/*.h', '**/*.cpp', '**/*.cs', '**/*.ts', '**/*.tsx', '**/*.js', 
  '**/*.md', '**/*.txt', '**/*.ini', '**/*.config'
]

const IGNORE_PATTERNS = [
  '**/node_modules/**', '**/Binaries/**', '**/Intermediate/**', 
  '**/Saved/**', '**/Build/**', '**/.git/**'
]

export async function scanDirectory(dirPath: string, patterns: string[] = DEFAULT_PATTERNS): Promise<string[]> {
  // fast-glob requires forward slashes even on Windows
  const normalizePath = (p: string) => p.split(path.sep).join('/')
  
  const searchPath = normalizePath(dirPath)
  
  const entries = await fg(patterns, {
    cwd: searchPath,
    ignore: IGNORE_PATTERNS,
    absolute: true,
    dot: true
  })
  
  return entries
}

export async function readFile(filePath: string): Promise<string> {
  return fs.readFile(filePath, 'utf-8')
}




