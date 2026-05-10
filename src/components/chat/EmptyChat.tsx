import { MessageSquare, Sparkles, FileText, Zap } from "lucide-react";

interface EmptyChatProps {
  documentName: string;
}

export function EmptyChat({ documentName }: EmptyChatProps) {
  const suggestions = [
    `What are the main topics in ${documentName}?`,
    `Summarize the key points from ${documentName}`,
    "What does the document say about...",
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-12 max-w-xl mx-auto text-center animate-[fadeInUp_0.4s_ease_forwards] relative z-10">
      <div className="w-20 h-20 rounded-3xl bg-white border border-indigo-100 flex items-center justify-center mb-6 shadow-[0_8px_30px_rgba(91,108,248,0.12)]">
        <MessageSquare className="w-10 h-10 text-indigo-500" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Ask your document anything
      </h2>
      <p className="text-[15px] text-[var(--text-secondary)] mb-10 leading-relaxed max-w-md">
        Your questions are answered using only the content from your uploaded
        documents — no hallucinations, just accurate answers with source citations.
      </p>

      <div className="w-full space-y-3 mb-10">
        <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-4">
          Try asking
        </p>
        {suggestions.map((s, i) => (
          <button
            key={i}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-[var(--border-light)] rounded-2xl text-[14px] text-gray-700 hover:text-indigo-700 font-medium text-left hover:border-indigo-200 hover:shadow-sm transition-all duration-200 animate-fadeInUp"
            style={{ animationDelay: `${i * 0.1 + 0.1}s`, animationFillMode: 'both' }}
          >
            <Sparkles className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center gap-5 text-xs font-semibold text-[var(--text-muted)]">
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-[var(--border-light)]">
          <FileText className="w-4 h-4 text-cyan-600" />
          RAG-powered
        </div>
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-[var(--border-light)]">
          <Zap className="w-4 h-4 text-violet-600" />
          Groq LLM
        </div>
      </div>
    </div>
  );
}
