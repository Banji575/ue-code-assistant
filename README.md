# UE Code Assistant

A local desktop application for Unreal Engine projects that indexes source code and documentation, enabling semantic search and context building for AI-assisted development.

## Overview

UE Code Assistant is an Electron-based tool designed to help developers navigate and understand large Unreal Engine codebases. It scans your project files, builds a searchable index, and provides intelligent context retrieval for questions about your codebase. The application generates structured prompts with relevant code snippets that can be used with LLMs or analyzed directly.

## Features

- **📁 Project Indexing**: Automatically scans and indexes Unreal Engine project directories
- **🔍 Full-Text Search**: Fast semantic search across indexed code and documentation using FlexSearch
- **📝 Context Building**: Generates structured prompts with relevant code fragments for your questions
- **💬 Interactive Chat Interface**: Clean React-based UI for querying your codebase
- **📚 Document Management**: Add custom documentation files alongside your project code
- **💾 Local Storage**: All data stored locally using lowdb and electron-store

## Architecture

The application follows Electron's multi-process architecture:

### Main Process (`src/main`)
- **`main.ts`**: Electron entry point, window management, and service initialization
- **`ipcHandlers.ts`**: IPC message handlers for communication between main and renderer processes
- **`indexer/`**: Core indexing module
  - `indexer.ts`: Orchestrates the indexing workflow
  - `fileScanner.ts`: File system scanning using `fast-glob`
  - `chunker.ts`: Text chunking for optimal search granularity
  - `db.ts`: Metadata storage using `lowdb` (JSON database)
  - `search.ts`: Full-text search implementation using `flexsearch`
  - `promptBuilder.ts`: Constructs prompts with relevant code context

### Renderer Process (`src/renderer`)
- **`src/main.tsx`**: React application entry point
- **`src/hooks/`**: Custom React hooks for chat and indexing state management
  - `useChat.ts`: Chat interface state and interactions
  - `useIndexer.ts`: Indexing operations and status
- **`src/components/`**: UI components
  - `Sidebar.tsx`: Project directory and document management
  - `ChatView.tsx`: Main chat interface
  - `Lists.tsx`: Directory and file listings

### Shared (`src/shared`)
- **`types.ts`**: Shared TypeScript interfaces and types

## Tech Stack

- **Electron**: Cross-platform desktop application framework
- **React**: UI library for the renderer process
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **FlexSearch**: High-performance full-text search engine
- **lowdb**: Lightweight JSON database for chunk metadata
- **electron-store**: Persistent settings storage
- **fast-glob**: Fast file system glob matching

## Installation

### Prerequisites

- Node.js 18+ and npm
- Git

### Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ue-code-assistant
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run in development mode**:
   ```bash
   npm run dev
   ```

   This will start the Electron application with hot-reload enabled.

## Usage

### Initial Setup

1. **Configure Indexing**:
   - Click the `+` button next to "Project Directories" in the left sidebar
   - Select your Unreal Engine project root directory
   - Optionally add individual documentation files to "Extra Documents"
   - Click **Rebuild Index** to scan and index all files

   ⚠️ **Note**: Initial indexing may take several minutes for large projects.

### Querying Your Codebase

1. **Ask Questions**:
   - Type your question in the input field at the bottom of the main window
   - The application performs a semantic search across indexed files
   - View the generated prompt in the "Assistant" response, which includes:
     - Your original question
     - Relevant code fragments with file paths and line numbers
     - Structured context for further analysis

2. **Explore Context**:
   - Expand the "Relevant Context" section to see:
     - Source file paths
     - Line number ranges
     - Exact code snippets that matched your query

### Building for Production

```bash
npm run build
```

This creates optimized production builds in the `out/` directory.

## Project Structure

```
ue-code-assistant/
├── src/
│   ├── main/              # Electron main process
│   │   ├── indexer/       # Indexing and search modules
│   │   ├── ipcHandlers.ts # IPC communication
│   │   └── main.ts        # Entry point
│   ├── preload/           # Preload scripts
│   ├── renderer/          # React UI application
│   │   └── src/
│   │       ├── components/
│   │       └── hooks/
│   └── shared/            # Shared types
├── out/                   # Build output (gitignored)
└── package.json
```

## How It Works

1. **Indexing Phase**:
   - Scans specified directories using glob patterns
   - Reads and chunks source files into searchable segments
   - Stores metadata (file paths, line numbers, content) in local database
   - Builds FlexSearch index for fast retrieval

2. **Query Phase**:
   - User submits a question
   - Semantic search finds relevant code chunks
   - Prompt builder assembles context with file references
   - Results displayed in chat interface

## Development

### Available Scripts

- `npm run dev`: Start development server with hot-reload
- `npm run build`: Build for production
- `npm run start`: Preview production build
- `npm run format`: Format code with Prettier

### Code Style

The project uses TypeScript with strict type checking. Follow existing code patterns and maintain type safety throughout.

## License

[Add your license here]

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
