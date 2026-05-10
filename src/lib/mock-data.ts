import { Document, ChatHistory } from "@/types";

export const MOCK_USER = {
  id: "mock-user-id",
  email: "demo@example.com",
  created_at: "2024-01-01T00:00:00.000Z",
};

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: "doc-1",
    user_id: "mock-user-id",
    file_name: "Product Roadmap 2024.pdf",
    file_size: 245760,
    total_chunks: 42,
    created_at: "2024-03-20T16:45:00.000Z",
  },
  {
    id: "doc-2",
    user_id: "mock-user-id",
    file_name: "Company Handbook.md",
    file_size: 89600,
    total_chunks: 18,
    created_at: "2024-03-15T10:30:00.000Z",
  },
  {
    id: "doc-3",
    user_id: "mock-user-id",
    file_name: "Q4 Financial Report.pdf",
    file_size: 512000,
    total_chunks: 76,
    created_at: "2024-02-28T09:15:00.000Z",
  },
  {
    id: "doc-4",
    user_id: "mock-user-id",
    file_name: "Meeting Notes March.txt",
    file_size: 12800,
    total_chunks: 8,
    created_at: "2024-03-10T14:22:00.000Z",
  },
];

export const MOCK_CHAT_HISTORY: ChatHistory[] = [
  {
    id: "chat-1",
    conversation_id: "conv-1",
    user_id: "mock-user-id",
    question: "What are the key features planned for Q2?",
    answer:
      "Based on the Product Roadmap 2024, the key Q2 features include enhanced search capabilities, real-time collaboration tools, and mobile app improvements.",
    sources: ["Product Roadmap 2024.pdf"],
    created_at: "2024-03-21T11:00:00.000Z",
  },
  {
    id: "chat-2",
    conversation_id: "conv-2",
    user_id: "mock-user-id",
    question: "What is the vacation policy?",
    answer:
      "According to the Company Handbook, employees receive 20 days of paid vacation per year, with an additional 5 days after 3 years of service.",
    sources: ["Company Handbook.md"],
    created_at: "2024-03-19T09:30:00.000Z",
  },
  {
    id: "chat-3",
    conversation_id: "conv-3",
    user_id: "mock-user-id",
    question: "What was the revenue in Q4?",
    answer:
      "The Q4 Financial Report shows total revenue of $2.4M, representing a 23% increase year-over-year.",
    sources: ["Q4 Financial Report.pdf"],
    created_at: "2024-03-18T15:20:00.000Z",
  },
];
