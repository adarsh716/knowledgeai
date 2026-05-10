"use client";

import { FileText, Plus } from "lucide-react";
import { Document } from "@/types";
import { DocumentCard } from "./DocumentCard";
import Link from "next/link";

interface DocumentListProps {
  documents: Document[];
  loading: boolean;
  onDelete: (id: string) => void;
}

function DocumentSkeleton() {
  return (
    <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 shadow-sm animate-pulse">
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-gray-100" />
      </div>
      <div className="h-5 w-3/4 bg-gray-100 rounded-lg mb-4" />
      <div className="space-y-3">
        <div className="h-4 w-1/2 bg-gray-100 rounded-lg" />
        <div className="h-4 w-1/3 bg-gray-100 rounded-lg" />
        <div className="h-4 w-2/5 bg-gray-100 rounded-lg" />
      </div>
    </div>
  );
}

export function DocumentList({ documents, loading, onDelete }: DocumentListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <DocumentSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4 bg-white border border-dashed border-gray-300 rounded-3xl mt-8">
        <div className="w-20 h-20 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-6 shadow-sm">
          <FileText className="w-10 h-10 text-indigo-300" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No documents yet</h3>
        <p className="text-[var(--text-secondary)] text-center max-w-sm mb-8">
          Upload your first document to start building your personal knowledge base. Supported formats: PDF, TXT, MD.
        </p>
        <Link 
          href="/upload"
          className="btn-brand inline-flex items-center gap-2 px-6 py-3"
        >
          <Plus className="w-5 h-5" />
          Upload Document
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {documents.map((doc, i) => (
        <div key={doc.id} className="animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}>
          <DocumentCard document={doc} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}
