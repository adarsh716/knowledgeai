"use client";

import { FileText, MessageSquare, Upload } from "lucide-react";
import Link from "next/link";
import { Document } from "@/types";
import { formatBytes, formatDate } from "@/lib/utils";

interface DocumentPickerProps {
  documents: Document[];
  loading: boolean;
  onSelect: (doc: Document) => void;
}

export function DocumentPicker({ documents, loading, onSelect }: DocumentPickerProps) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 bg-white">
        <div className="w-full max-w-2xl space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 rounded-2xl bg-gray-50 border border-[var(--border-light)] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6 text-center bg-white">
        <div className="w-20 h-20 rounded-3xl bg-gray-50 border border-[var(--border-light)] flex items-center justify-center mb-6 shadow-sm">
          <FileText className="w-10 h-10 text-gray-300" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No documents yet</h3>
        <p className="text-[var(--text-secondary)] mb-8 max-w-sm">
          Upload a document first to start asking questions and extracting insights.
        </p>
        <Link
          href="/upload"
          className="btn-brand inline-flex items-center gap-2 px-6 py-3"
        >
          <Upload className="w-5 h-5" />
          Upload Document
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 py-8 overflow-y-auto bg-white">
      <div className="w-full max-w-2xl animate-[fadeInUp_0.4s_ease_forwards]">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-5 shadow-sm">
            <MessageSquare className="w-8 h-8 text-indigo-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Select a document to chat with
          </h2>
          <p className="text-[var(--text-secondary)]">
            Choose a file below and start asking questions
          </p>
        </div>

        <div className="space-y-3">
          {documents.map((doc, i) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => onSelect(doc)}
              className="w-full flex items-center gap-4 px-5 py-4 bg-white border border-[var(--border-light)] rounded-2xl hover:border-indigo-300 hover:shadow-md transition-all duration-200 text-left group animate-fadeInUp"
              style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-100 transition-colors border border-indigo-100">
                <FileText className="w-6 h-6 text-indigo-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate mb-1">
                  {doc.file_name}
                </p>
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  {doc.total_chunks} chunks · {formatBytes(doc.file_size)}
                </p>
              </div>
              <span className="text-xs font-medium text-[var(--text-muted)] flex-shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg border border-[var(--border-light)]">
                {formatDate(doc.created_at)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
