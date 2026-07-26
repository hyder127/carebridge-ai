# CareBridge AI

**CareBridge AI** is an AI-powered Patient Document Navigator that helps patients understand their uploaded medical documents. Users can upload healthcare documents such as discharge summaries, laboratory reports, medication instructions, and care plans, then ask questions in plain language.

The application demonstrates how a **Retrieval-Augmented Generation (RAG)** system works by retrieving information only from uploaded documents and answering user questions with source citations.

> **Educational purposes only.** CareBridge AI does not diagnose diseases, recommend treatments, prescribe medication, or replace licensed healthcare professionals. Always consult a qualified healthcare provider for medical advice.

---

## Features

### Authentication
- Simulated sign-in with email and password
- Remember Me checkbox and Forgot Password link
- Session persistence via `localStorage`
- Protected routes for authenticated pages

### Dashboard
- Personalized welcome message
- Statistics cards: Documents Uploaded, Questions Asked, AI Responses Generated
- Quick action buttons: Upload Document, Ask AI, View Documents
- Recent documents table

### Document Upload
- Upload PDF and DOCX files via drag-and-drop or file picker
- Simulated processing pipeline: Uploading → Extracting text → Preparing document → Ready
- Success state with navigation to AI Chat

### AI Chat
- Split-panel layout: uploaded documents sidebar + chat interface
- Example question chips to get started quickly
- Simulated RAG responses based only on uploaded document content
- Every answer includes a citation (document name + page number)
- Fallback message when information cannot be found in documents
- Chat history and selected document persist across browser refreshes

### Document Viewer
- Browse all uploaded documents in a table
- View document details: file name, upload date, file type, and size
- Select documents to preview mock page content

### Design
- Clean healthcare-inspired UI (blue, white, light gray)
- Responsive layout with mobile sidebar
- Rounded cards, modern typography, and smooth page transitions
- Educational disclaimer displayed on all major pages

---

## Technologies Used

### Frontend (current)
| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 6](https://vitejs.dev/) | Build tool and dev server |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [React Router 7](https://reactrouter.com/) | Client-side routing |
| [React Icons](https://react-icons.github.io/react-icons/) | Icon library |

### Planned backend integration
| Technology | Purpose |
|---|---|
| [FastAPI](https://fastapi.tiangolo.com/) | REST API backend |
| [PostgreSQL](https://www.postgresql.org/) | Relational database |
| [ChromaDB](https://www.trychroma.com/) | Vector store for RAG retrieval |
| [OpenAI API](https://platform.openai.com/) | Language model for answer generation |
| [AWS App Runner](https://aws.amazon.com/apprunner/) | Container deployment |

---

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd carebridge-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open the application**
   ```
   http://localhost:5173
   ```

---

## Running Locally

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server at `http://localhost:5173` |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

### Quick start guide

1. Sign in with any email and password (authentication is simulated).
2. Explore the **Dashboard** to see document stats and quick actions.
3. Go to **Upload** and add a PDF or DOCX file.
4. Open **AI Chat** and try example questions such as:
   - *What medications am I taking?*
   - *Summarize my discharge instructions.*
   - *What follow-up appointment do I have?*
5. Visit **Documents** to browse and preview uploaded files.
6. Refresh the browser — your session, chat history, and selected document will persist.

---

## Project Structure

```
carebridge-ai/
├── public/                     # Static assets
│   └── favicon.svg
├── src/
│   ├── components/             # Reusable UI and feature components
│   │   ├── chat/               # Chat interface components
│   │   ├── documents/          # Document list and table components
│   │   ├── layout/             # App shell, sidebar, page layouts
│   │   ├── ui/                 # Shared design system (Button, Card, Input, etc.)
│   │   └── upload/             # Upload zone and processing animation
│   ├── context/                # React Context providers (auth, documents)
│   ├── data/                   # Mock/seed data for development
│   ├── hooks/                  # Custom React hooks
│   ├── pages/                  # Route-level page components
│   ├── routes/                 # Route guards and routing utilities
│   ├── services/               # API and business logic layer
│   ├── utils/                  # Constants, formatters, storage helpers
│   ├── App.jsx                 # Root component and route definitions
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles and Tailwind config
├── index.html
├── package.json
└── vite.config.js
```

### Folder conventions

| Folder | Responsibility |
|---|---|
| `components/` | Reusable, presentational, and feature-specific UI pieces grouped by domain |
| `components/ui/` | Generic design-system primitives with no business logic |
| `components/layout/` | Page shells, navigation, and shared layout wrappers |
| `pages/` | One component per route; composes components and hooks |
| `context/` | Global state providers |
| `hooks/` | Thin wrappers around context for cleaner imports |
| `services/` | Data fetching, simulated API calls, and backend integration stubs |
| `data/` | Static mock and seed data separated from application config |
| `routes/` | Route protection and routing-related utilities |
| `utils/` | Pure helper functions, constants, and storage utilities |

---

## Architecture Overview

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│   Pages     │────▶│   Context    │────▶│    Services     │
│  (routes)   │     │  (state)     │     │  (mock / API)   │
└─────────────┘     └──────────────┘     └─────────────────┘
       │                    │                      │
       ▼                    ▼                      ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│ Components  │     │ localStorage │     │  data/ mocks    │
└─────────────┘     └──────────────┘     └─────────────────┘
```

- **Pages** compose components and consume hooks — they contain no business logic.
- **Context** manages global state (auth session, documents, chat messages).
- **Services** encapsulate all data operations; currently simulated, ready for FastAPI.
- **localStorage** persists session, chat history, and selected document across refreshes.

The Vite dev server proxies `/api` requests to `http://localhost:8000` for future backend integration.

---

## Future Improvements

### Backend integration
- [ ] Connect FastAPI backend with real authentication (JWT)
- [ ] Store documents and metadata in PostgreSQL
- [ ] Implement document text extraction and chunking pipeline
- [ ] Integrate ChromaDB for vector embeddings and semantic search
- [ ] Connect OpenAI API for RAG-powered answer generation
- [ ] Deploy backend to AWS App Runner

### Frontend enhancements
- [ ] Wire `services/api.js` to replace mock service calls
- [ ] Persist uploaded documents across sessions
- [ ] Filter AI chat queries by selected document
- [ ] Add PDF/DOCX inline document viewer
- [ ] Implement Forgot Password flow
- [ ] Wire Remember Me to session duration
- [ ] Add dark mode support
- [ ] Improve error handling and loading states
- [ ] Add unit and integration tests
- [ ] Migrate to TypeScript

### Production readiness
- [ ] Environment variable configuration (`.env`)
- [ ] CI/CD pipeline
- [ ] Accessibility audit (WCAG compliance)
- [ ] HIPAA-aware security review for production deployment

---

## License

This project is for educational purposes only.
