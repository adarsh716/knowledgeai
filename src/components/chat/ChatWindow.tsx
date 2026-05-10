"use client";

import { useEffect, useRef } from "react";
import { FileText, X } from "lucide-react";
import { ChatMessage as ChatMessageType, Document } from "@/types";
import { ChatMessage, TypingIndicator } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { EmptyChat } from "./EmptyChat";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatWindowProps {
  messages: ChatMessageType[];
  loading: boolean;
  onSend: (message: string) => void;
  selectedDocument: Document;
  onChangeDocument: () => void;
}

export function ChatWindow({ messages, loading, onSend, selectedDocument, onChangeDocument }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex flex-col h-full bg-white relative z-20 shadow-[-4px_0_24px_rgba(0,0,0,0.02)]">
      {/* Document header bar */}
      <div className="flex items-center gap-3 px-5 py-3.5 border-b border-[var(--border-light)] bg-white sticky top-0 z-10 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0 shadow-sm">
          <FileText className="w-4 h-4 text-indigo-500" />
        </div>
        <span className="text-sm font-semibold text-gray-900 truncate flex-1">
          {selectedDocument.file_name}
        </span>
        <button
          type="button"
          onClick={onChangeDocument}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors flex-shrink-0 border border-transparent hover:border-gray-200"
        >
          <X className="w-3.5 h-3.5" />
          Change File
        </button>
      </div>

      <div className="flex-1 overflow-hidden relative">
        {/* Background watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-indigo-50/50 blur-3xl pointer-events-none -z-10" />

        {messages.length === 0 ? (
          <EmptyChat documentName={selectedDocument.file_name} />
        ) : (
          <ScrollArea className="h-full">
            <div className="px-6 py-8 space-y-8 max-w-4xl mx-auto relative z-10">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {loading && <TypingIndicator />}
              <div ref={bottomRef} className="h-4" />
            </div>
          </ScrollArea>
        )}
      </div>
      <ChatInput onSend={onSend} disabled={loading} />
    </div>
  );
}
