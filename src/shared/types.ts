export interface Chunk {
  id: string;
  sourcePath: string;
  startLine: number;
  endLine: number;
  content: string;
  type: 'code' | 'doc';
}

export interface SearchResult {
  chunk: Chunk;
  score: number;
}

export interface ChatResponse {
  prompt: string;
  chunks: Chunk[];
}

export interface AppSettings {
  projectDirectories: string[];
  extraDocuments: string[];
  fileExtensions: string[];
}

export interface IPCChannels {
  'settings:get': () => Promise<AppSettings>;
  'settings:update': (settings: Partial<AppSettings>) => Promise<void>;
  'index:run': () => Promise<void>;
  'index:addDirectory': () => Promise<string[]>; // Returns new list
  'index:removeDirectory': (path: string) => Promise<string[]>; // Returns new list
  'index:addExtraDocument': () => Promise<string[]>; // Returns new list
  'index:removeExtraDocument': (path: string) => Promise<string[]>;
  'chat:ask': (question: string) => Promise<ChatResponse>;
}




