-- =============================================
-- KnowledgeAI — Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- =============================================

-- Enable pgvector extension
create extension if not exists vector;

-- =============================================
-- PROFILES TABLE
-- =============================================
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  created_at timestamp with time zone default now()
);

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

-- Trigger for new user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS for profiles
alter table profiles enable row level security;

create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- =============================================
-- DOCUMENTS TABLE
-- =============================================
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  file_name text not null,
  file_size int default 0,
  total_chunks int default 0,
  created_at timestamp with time zone default now()
);

-- RLS for documents
alter table documents enable row level security;

create policy "Users can view own documents"
  on documents for select
  using (auth.uid() = user_id);

create policy "Users can insert own documents"
  on documents for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own documents"
  on documents for delete
  using (auth.uid() = user_id);

-- Index for faster lookups
create index if not exists documents_user_id_idx on documents(user_id);
create index if not exists documents_created_at_idx on documents(created_at desc);

-- =============================================
-- DOCUMENT CHUNKS TABLE
-- =============================================
create table if not exists document_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references documents(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  file_name text,
  content text not null,
  embedding vector(1024),
  chunk_index int default 0,
  created_at timestamp with time zone default now()
);

-- RLS for document_chunks
alter table document_chunks enable row level security;

create policy "Users can view own chunks"
  on document_chunks for select
  using (auth.uid() = user_id);

create policy "Users can insert own chunks"
  on document_chunks for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own chunks"
  on document_chunks for delete
  using (auth.uid() = user_id);

-- Indexes
create index if not exists chunks_user_id_idx on document_chunks(user_id);
create index if not exists chunks_document_id_idx on document_chunks(document_id);

-- Vector index for cosine similarity search (IVFFlat)
create index if not exists chunks_embedding_idx
  on document_chunks
  using ivfflat (embedding vector_cosine_ops)
  with (lists = 100);

-- =============================================
-- CHAT HISTORY TABLE
-- =============================================
create table if not exists chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  question text not null,
  answer text not null,
  sources text[] default '{}',
  conversation_id uuid,
  created_at timestamp with time zone default now()
);

-- RLS for chat_history
alter table chat_history enable row level security;

create policy "Users can view own chat history"
  on chat_history for select
  using (auth.uid() = user_id);

create policy "Users can insert own chat history"
  on chat_history for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own chat history"
  on chat_history for delete
  using (auth.uid() = user_id);

-- Index
create index if not exists chat_history_user_id_idx on chat_history(user_id);
create index if not exists chat_history_conversation_id_idx on chat_history(conversation_id);
create index if not exists chat_history_created_at_idx on chat_history(created_at desc);

-- =============================================
-- MATCH CHUNKS FUNCTION (vector similarity search)
-- =============================================
create or replace function match_chunks(
  query_embedding vector(1024),
  match_user_id uuid,
  match_count int default 5,
  match_document_id uuid default null
)
returns table (
  id uuid,
  content text,
  file_name text,
  similarity float
)
language sql stable
as $$
  select
    dc.id,
    dc.content,
    dc.file_name,
    1 - (dc.embedding <=> query_embedding) as similarity
  from document_chunks dc
  where dc.user_id = match_user_id
    and dc.embedding is not null
    and (match_document_id is null or dc.document_id = match_document_id)
  order by dc.embedding <=> query_embedding
  limit match_count;
$$;
