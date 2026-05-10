export interface Profile {
  id: string;
  email: string;
  created_at: string;
}

export interface Document {
  id: string;
  user_id: string;
  file_name: string;
  file_size: number;
  total_chunks: number;
  created_at: string;
}

export interface DocumentChunk {
  id: string;
  document_id: string;
  user_id: string;
  file_name: string;
  content: string;
  embedding: number[];
  chunk_index: number;
  created_at: string;
}

export interface ChatHistory {
  id: string;
  user_id: string;
  question: string;
  answer: string;
  sources: string[];
  conversation_id: string;
  created_at: string;
}

export interface MatchedChunk {
  id: string;
  content: string;
  file_name: string;
  similarity: number;
}

export interface UploadResponse {
  success: boolean;
  documentId: string;
  totalChunks: number;
  fileName: string;
}

export interface ChatResponse {
  answer: string;
  sources: string[];
}

export interface DocumentsResponse {
  documents: Document[];
}

export interface StatsData {
  totalDocuments: number;
  totalChunks: number;
  questionsAsked: number;
  lastUpload: string | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  timestamp: Date;
}

export type FileType = "pdf" | "txt" | "md";

export interface UploadStep {
  label: string;
  status: "pending" | "active" | "complete" | "error";
}
