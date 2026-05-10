"use client";

import { useCallback, useState } from "react";
import { ChatMessage } from "@/types";
import { toast } from "sonner";

const MOCK_MODE = typeof window !== "undefined" && (window as any).__MOCK_MODE === true;

const MOCK_RESPONSES: Record<string, { answer: string; sources: string[] }> = {
  default:
    {
      answer:
        "Based on your documents, I found relevant information. This is a mock response demonstrating the RAG system. In production, this would contain actual answers extracted from your uploaded documents with precise source citations.",
      sources: ["Product Roadmap 2024.pdf", "Company Handbook.md"],
    },
};

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const sendMessage = useCallback(async (question: string, documentId?: string, documentName?: string) => {
    // Generate conversationId if it doesn't exist
    let currentId = conversationId;
    if (!currentId) {
      currentId = crypto.randomUUID();
      setConversationId(currentId);
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      if (MOCK_MODE) {
        await new Promise((r) => setTimeout(r, 1500));

        const mockResponse = MOCK_RESPONSES.default;

        const aiMessage: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: mockResponse.answer,
          sources: documentName ? [documentName] : mockResponse.sources,
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, aiMessage]);
        return;
      }

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, documentId, conversationId: currentId }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error ?? "Failed to get response");
      }

      const data = await res.json();

      const aiMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
        sources: data.sources ?? [],
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : "Failed to send message";
      toast.error(errMsg);
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
    } finally {
      setLoading(false);
    }
  }, [conversationId]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setConversationId(null);
  }, []);

  const loadConversation = useCallback((msgs: ChatMessage[], convId: string) => {
    setMessages(msgs);
    setConversationId(convId);
  }, []);

  return { messages, loading, sendMessage, clearMessages, loadConversation, conversationId };
}
