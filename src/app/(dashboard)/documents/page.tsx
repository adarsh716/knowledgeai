"use client";

import { useDocuments } from "@/hooks/useDocuments";
import { DocumentList } from "@/components/documents/DocumentList";
import { Upload, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function DocumentsPage() {
  const { documents, loading, refetch, deleteDocument } = useDocuments();

  return (
    <div className="max-w-7xl mx-auto animate-fadeInUp space-y-8" style={{ animationFillMode: 'both' }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">My Documents</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {loading ? "Loading documents..." : `${documents.length} document${documents.length !== 1 ? "s" : ""} in your knowledge base`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={refetch}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] bg-white border border-[var(--border-light)] rounded-xl hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <Link 
            href="/upload"
            className="btn-brand flex items-center justify-center gap-2 px-4 py-2"
          >
            <Upload className="w-4 h-4" />
            Upload <span className="hidden sm:inline">New</span>
          </Link>
        </div>
      </div>

      <DocumentList
        documents={documents}
        loading={loading}
        onDelete={deleteDocument}
      />
    </div>
  );
}
