"use client";

import { useState, KeyboardEvent } from "react";
import { Send, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-[var(--border-light)] bg-white/90 backdrop-blur-md p-4 relative z-30">
      <div className="flex items-end gap-3 max-w-4xl mx-auto">
        <div className="flex-1 relative group">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your documents..."
            rows={1}
            disabled={disabled}
            className={cn(
              "w-full bg-gray-50 border border-[var(--border-light)] rounded-2xl px-5 py-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 resize-none focus:outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50/50 transition-all duration-200 leading-relaxed shadow-sm",
              "min-h-[52px] max-h-[160px]",
              disabled && "opacity-60 cursor-not-allowed bg-gray-100"
            )}
            style={{
              height: "auto",
              overflowY: value.split("\n").length > 3 ? "auto" : "hidden",
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "auto";
              target.style.height = Math.min(target.scrollHeight, 160) + "px";
            }}
          />
        </div>
        <button
          onClick={handleSend}
          disabled={!value.trim() || disabled}
          className={cn(
            "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 flex-shrink-0 mb-0.5",
            value.trim() && !disabled
              ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg"
              : "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed"
          )}
        >
          <Send className={cn("w-5 h-5", value.trim() && !disabled ? "ml-0.5" : "")} />
        </button>
      </div>
      <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[var(--text-muted)] font-medium">
        <span className="flex items-center gap-1">
          Powered by <span className="text-indigo-600 font-semibold">Groq</span> + <span className="text-violet-600 font-semibold">Cohere</span>
        </span>
        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
        <span>Press Enter to send</span>
      </div>
    </div>
  );
}
