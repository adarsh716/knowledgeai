# KnowledgeAI — RAG-Based Personal Knowledge Base

A production-ready personal knowledge base powered by **Retrieval-Augmented Generation (RAG)**. Upload documents, ask questions, and get precise answers with source citations.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom dark theme |
| Auth | Supabase Auth |
| Database | Supabase (PostgreSQL + pgvector) |
| Embeddings | Cohere `embed-english-v3.0` (1024 dims) |
| LLM | Groq `llama-3.3-70b-versatile` |
| PDF Parsing | pdf-parse |
| Deployment | Vercel-ready |

---

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd aidocreader
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the **SQL Editor** in your Supabase dashboard
3. Copy and paste the entire contents of `supabase/schema.sql` and run it
4. This creates all tables, indexes, RLS policies, and the vector similarity function

### 3. Set Up Cohere

1. Go to [cohere.com](https://cohere.com) and create an account
2. Navigate to API Keys and create a new key

### 4. Set Up Groq

1. Go to [console.groq.com](https://console.groq.com) and create an account
2. Navigate to API Keys and create a new key

### 5. Configure Environment Variables

Copy `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
COHERE_API_KEY=your_cohere_api_key_here
GROQ_API_KEY=your_groq_api_key_here
```

**Where to find these values:**
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Dashboard → Project Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase Dashboard → Project Settings → API → anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase Dashboard → Project Settings → API → service_role key (**keep secret**)
- `COHERE_API_KEY` — Cohere Dashboard → API Keys
- `GROQ_API_KEY` — Groq Console → API Keys

### 6. Run the App

**UI Testing Mode** (no backend needed):

```bash
npm run dev
```

The app starts with `NEXT_PUBLIC_MOCK_MODE=true` by default, which provides:
- Mock Supabase auth (no login required)
- Sample documents and chat history
- Simulated API responses
- Full UI/UX testing without backend dependencies

You'll see a yellow bar at the top confirming mock mode is active.

**Production Mode** (with real backend):

To connect to your real backend, edit `.env.local`:

```env
NEXT_PUBLIC_MOCK_MODE=false
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
COHERE_API_KEY=your_cohere_api_key_here
GROQ_API_KEY=your_groq_api_key_here
```

Then restart the server.

Open [http://localhost:3000](http://localhost:3000).

---

## Features

- **Authentication** — Supabase email/password auth with session management
- **Document Upload** — Drag-and-drop support for PDF, TXT, and Markdown files (up to 10MB)
- **Smart Chunking** — Text split into 500-word chunks with 50-word overlap
- **Vector Embeddings** — Cohere `embed-english-v3.0` with 1024 dimensions
- **Similarity Search** — pgvector cosine similarity via Supabase RPC
- **RAG Answering** — Groq Llama 3.3 70B answers strictly from retrieved context
- **Source Citations** — Every answer shows which documents were used
- **Chat History** — All Q&A sessions persisted per user
- **Dashboard** — Stats overview with recent documents and questions
- **Dark UI** — Glassmorphism design with animated gradients

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout + Sonner toaster
│   ├── page.tsx                      # Landing page
│   ├── globals.css                   # Global styles + animations
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                # Dashboard shell with sidebar
│   │   ├── dashboard/page.tsx        # Stats overview (RSC)
│   │   ├── upload/page.tsx           # File upload with step progress
│   │   ├── documents/page.tsx        # Document grid with delete
│   │   └── chat/page.tsx             # Chat interface
│   └── api/
│       ├── upload/route.ts           # Parse + embed + store
│       ├── chat/route.ts             # RAG query pipeline
│       └── documents/
│           ├── route.ts              # GET all documents
│           └── [id]/route.ts         # DELETE document
├── components/
│   ├── ui/                           # Base shadcn-style components
│   ├── layout/                       # Sidebar, Header, MobileSidebar
│   ├── upload/                       # FileUploader, UploadProgress
│   ├── chat/                         # ChatWindow, ChatMessage, ChatInput
│   ├── documents/                    # DocumentCard, DocumentList
│   └── dashboard/                    # StatsCard
├── hooks/
│   ├── useAuth.ts
│   ├── useDocuments.ts
│   └── useChat.ts
├── lib/
│   ├── supabase/client.ts            # Browser client
│   ├── supabase/server.ts            # Server + service clients
│   ├── chunker.ts                    # Text chunking logic
│   ├── embeddings.ts                 # Cohere embedding batches
│   ├── groq.ts                       # Groq LLM client
│   └── utils.ts                      # cn, formatBytes, etc.
├── types/index.ts                    # All TypeScript types
└── middleware.ts                     # Auth protection
```

---

## Deployment (Vercel)

1. Push your code to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Add all environment variables in the Vercel project settings
4. Deploy — Next.js is auto-detected

---

## Supabase SQL Schema

The full SQL schema is in `supabase/schema.sql`. It includes:

- `profiles` table with auto-creation trigger on signup
- `documents` table for file metadata
- `document_chunks` table with `vector(1024)` column
- `chat_history` table for Q&A persistence
- `match_chunks()` RPC function for cosine similarity search
- Row Level Security (RLS) policies on all tables
- IVFFlat vector index for fast similarity search

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (server-only) |
| `COHERE_API_KEY` | Yes | Cohere API key for embeddings |
| `GROQ_API_KEY` | Yes | Groq API key for LLM |

---

## How RAG Works Here

```
User Question
    │
    ▼
Cohere embed query → 1024-dim vector
    │
    ▼
Supabase match_chunks() → Top 5 similar chunks (cosine similarity)
    │
    ▼
Build context string from chunks + file names
    │
    ▼
Groq Llama 3.3 70B → Answer grounded in context only
    │
    ▼
Save Q&A to chat_history → Return answer + sources
```
