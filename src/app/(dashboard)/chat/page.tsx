"use client";

import { useState, useEffect, useMemo } from "react";
import { useChat } from "@/hooks/useChat";
import { useDocuments } from "@/hooks/useDocuments";
import { ChatWindow } from "@/components/chat/ChatWindow";
import { DocumentPicker } from "@/components/chat/DocumentPicker";
import type { ChatHistory, Document, ChatMessage } from "@/types";
import { MessageSquare, Plus } from "lucide-react";
import { truncate, formatDate } from "@/lib/utils";
import { MOCK_CHAT_HISTORY } from "@/lib/mock-data";

const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE === "true";

export default function ChatPage() {
  const { messages, loading, sendMessage, clearMessages, loadConversation, conversationId } = useChat();
  const { documents, loading: docsLoading } = useDocuments();
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [history, setHistory] = useState<ChatHistory[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const handleSelectDoc = (doc: Document) => {
    setSelectedDoc(doc);
    clearMessages();
  };

  const handleChangeDocument = () => {
    setSelectedDoc(null);
    clearMessages();
  };

  const handleLoadConversation = (convId: string, items: ChatHistory[]) => {
    // Find the document from sources of the first message
    const firstItem = items[0];
    if (firstItem.sources && firstItem.sources.length > 0) {
      const sourceName = firstItem.sources[0];
      const doc = documents.find((d) => d.file_name === sourceName);
      if (doc) {
        setSelectedDoc(doc);
      }
    }

    // Map ChatHistory items to ChatMessage array
    const msgs: ChatMessage[] = [];
    items.forEach((item) => {
      msgs.push({
        id: `u-${item.id}`,
        role: "user",
        content: item.question,
        timestamp: new Date(item.created_at),
      });
      msgs.push({
        id: `a-${item.id}`,
        role: "assistant",
        content: item.answer,
        sources: item.sources,
        timestamp: new Date(item.created_at),
      });
    });

    loadConversation(msgs, convId);
  };

  useEffect(() => {
    if (MOCK_MODE) {
      setHistory(MOCK_CHAT_HISTORY);
      setLoadingHistory(false);
      return;
    }

    const fetchHistory = async () => {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("chat_history")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(100);

      setHistory(data ?? []);
      setLoadingHistory(false);
    };

    fetchHistory();
  }, [messages]);

  // Group history by conversation_id
  const conversationList = useMemo(() => {
    const grouped = history.reduce((acc, item) => {
      const convId = item.conversation_id || item.id;
      if (!acc[convId]) {
        acc[convId] = [];
      }
      acc[convId].push(item);
      return acc;
    }, {} as Record<string, ChatHistory[]>);

    return Object.entries(grouped)
      .map(([id, items]) => {
        // Sort items within conversation by creation time (ascending)
        const sortedItems = [...items].sort(
          (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
        return {
          id,
          title: sortedItems[0].question,
          latestDate: sortedItems[sortedItems.length - 1].created_at,
          items: sortedItems,
        };
      })
      .sort((a, b) => new Date(b.latestDate).getTime() - new Date(a.latestDate).getTime());
  }, [history]);

  return (
    <div className="h-[calc(100vh-4rem)] flex gap-0 -m-6 animate-fadeInUp bg-white" style={{ animationFillMode: 'both' }}>
      {/* Left panel - Chat history */}
      <div className="hidden md:flex w-[280px] flex-col border-r border-[var(--border-light)] bg-gray-50 flex-shrink-0 z-10 shadow-[2px_0_10px_rgba(0,0,0,0.02)]">
        <div className="p-4 h-[68px] border-b border-[var(--border-light)] flex items-center justify-between shrink-0 bg-white/50 backdrop-blur-sm sticky top-0">
          <h3 className="font-semibold text-sm text-gray-900">Chat History</h3>
          <button
            type="button"
            onClick={handleChangeDocument}
            title="New chat"
            className="p-1.5 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm bg-white border border-gray-200 hover:border-indigo-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {loadingHistory ? (
            <div className="space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 rounded-xl bg-gray-200 animate-pulse" />
              ))}
            </div>
          ) : conversationList.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <MessageSquare className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm font-medium text-gray-900">No history yet</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Your past conversations will appear here.</p>
            </div>
          ) : (
            conversationList.map((conv) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => handleLoadConversation(conv.id, conv.items)}
                className={`w-full text-left px-3.5 py-3 rounded-xl transition-all duration-200 group border ${
                  conversationId === conv.id 
                    ? "bg-white border-indigo-100 shadow-sm shadow-indigo-100/50" 
                    : "bg-transparent border-transparent hover:bg-white hover:border-gray-200 hover:shadow-sm"
                }`}
              >
                <p className={`text-sm font-medium truncate mb-1.5 transition-colors ${
                  conversationId === conv.id ? "text-indigo-900" : "text-gray-700 group-hover:text-gray-900"
                }`}>
                  {truncate(conv.title, 40)}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-[var(--text-muted)] font-medium">
                    {formatDate(conv.latestDate)}
                  </p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                    conversationId === conv.id ? "bg-indigo-50 text-indigo-600" : "bg-gray-100 text-gray-500"
                  }`}>
                    {conv.items.length}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Right panel - Document picker or active chat */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white relative">
        {selectedDoc ? (
          <ChatWindow
            messages={messages}
            loading={loading}
            onSend={(question) => sendMessage(question, selectedDoc.id, selectedDoc.file_name)}
            selectedDocument={selectedDoc}
            onChangeDocument={handleChangeDocument}
          />
        ) : (
          <DocumentPicker
            documents={documents}
            loading={docsLoading}
            onSelect={handleSelectDoc}
          />
        )}
      </div>
    </div>
  );
}
