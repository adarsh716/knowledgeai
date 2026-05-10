import { Brain, User, Copy, Check } from "lucide-react";
import { useState } from "react";
import { ChatMessage as ChatMessageType } from "@/types";
import { SourceCitations } from "./SourceCitations";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  return (
    <div
      className={cn(
        "flex gap-4 animate-fadeInUp group",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
      style={{ animationFillMode: 'both' }}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm",
          isUser
            ? "bg-indigo-100 border border-indigo-200"
            : "bg-violet-100 border border-violet-200"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-indigo-700" />
        ) : (
          <Brain className="w-4 h-4 text-violet-700" />
        )}
      </div>

      {/* Bubble */}
      <div className={cn("max-w-[80%] flex flex-col", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl text-[15px] leading-relaxed relative shadow-sm",
            isUser
              ? "bg-indigo-600 text-white rounded-tr-sm px-5 py-3.5"
              : "bg-white border border-[var(--border-light)] text-gray-800 rounded-tl-sm"
          )}
        >
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <>
              <div className="px-5 py-4 prose prose-sm max-w-none prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-1 prose-pre:bg-gray-50 prose-pre:border prose-pre:border-[var(--border-light)] prose-pre:p-4 prose-pre:rounded-xl prose-code:text-indigo-600 prose-headings:text-gray-900 prose-strong:text-gray-900 text-gray-700">
                {formatContent(message.content)}
              </div>
              {!isUser && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="absolute -top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-xl bg-white border border-[var(--border-light)] hover:bg-gray-50 text-gray-500 hover:text-gray-900 shadow-sm"
                  title="Copy response"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              )}
            </>
          )}
        </div>

        {!isUser && message.sources && message.sources.length > 0 && (
          <SourceCitations sources={message.sources} />
        )}

        <span className="text-xs text-[var(--text-muted)] font-medium mt-1.5 px-1">
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-fadeInUp" style={{ animationFillMode: 'both' }}>
      <div className="w-9 h-9 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
        <Brain className="w-4 h-4 text-violet-700" />
      </div>
      <div className="bg-white border border-[var(--border-light)] rounded-2xl rounded-tl-sm px-5 py-4 shadow-sm">
        <div className="flex items-center gap-1.5 h-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-indigo-300"
              style={{ animation: `typingDot 1.4s ${i * 0.2}s infinite ease-in-out` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function formatContent(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  // Split by code blocks (triple backticks)
  const codeBlockRegex = /```([\s\S]*?)```/g;
  let match;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    // Add text before code block
    if (match.index > lastIndex) {
      parts.push(
        <div key={`text-${lastIndex}`}>
          {formatMarkdown(text.slice(lastIndex, match.index))}
        </div>
      );
    }

    // Add code block
    const code = match[1].trim();
    parts.push(
      <pre key={`code-${match.index}`} className="bg-gray-50 border border-[var(--border-light)] rounded-xl p-4 overflow-x-auto my-3 shadow-inner">
        <code className="text-indigo-600 text-xs font-mono">{code}</code>
      </pre>
    );

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    parts.push(
      <div key={`text-${lastIndex}`}>
        {formatMarkdown(text.slice(lastIndex))}
      </div>
    );
  }

  return parts.length > 0 ? parts : formatMarkdown(text);
}

function formatMarkdown(text: string): React.ReactNode {
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 rounded-md text-indigo-600 text-[0.85em] font-medium border border-gray-200">$1</code>')
    .replace(/^### (.+)$/gm, '<h3 class="font-bold text-gray-900 text-base mt-4 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-bold text-gray-900 text-lg mt-5 mb-2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="font-bold text-gray-900 text-xl mt-5 mb-3">$1</h1>')
    .replace(/^\* (.+)$/gm, '<li class="ml-5 list-disc pl-1 marker:text-gray-400">$1</li>')
    .replace(/^- (.+)$/gm, '<li class="ml-5 list-disc pl-1 marker:text-gray-400">$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-5 list-decimal pl-1 marker:text-gray-400">$2</li>')
    .replace(/(<li[^>]*>[\s\S]*?<\/li>)/g, "<ul class='my-2 space-y-1'>$1</ul>")
    .replace(/\n\n/g, "</p><p class='my-2.5'>")
    .replace(/\n/g, "<br/>");

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: `<p class="my-2">${html}</p>`,
      }}
    />
  );
}
