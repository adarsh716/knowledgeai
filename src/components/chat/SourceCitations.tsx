import { FileText } from "lucide-react";

interface SourceCitationsProps {
  sources: string[];
}

export function SourceCitations({ sources }: SourceCitationsProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-[var(--border-light)]">
      <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mr-1">Sources:</span>
      {sources.map((source, i) => (
        <span
          key={i}
          className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100 hover:bg-indigo-100 transition-colors cursor-default"
        >
          <FileText className="w-3.5 h-3.5 text-indigo-500" />
          {source}
        </span>
      ))}
    </div>
  );
}
