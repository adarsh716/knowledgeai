"use client";

import { useCallback, useEffect, useState } from "react";
import { Document } from "@/types";
import { toast } from "sonner";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";

const MOCK_MODE = typeof window !== "undefined" && (window as any).__MOCK_MODE === true;

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = useCallback(async () => {
    setLoading(true);
    try {
      if (MOCK_MODE) {
        // Simulate network delay
        await new Promise((r) => setTimeout(r, 500));
        setDocuments(MOCK_DOCUMENTS);
        return;
      }

      const res = await fetch("/api/documents");
      if (!res.ok) throw new Error("Failed to fetch documents");
      const data = await res.json();
      setDocuments(data.documents ?? []);
    } catch {
      toast.error("Failed to load documents");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  const deleteDocument = async (id: string) => {
    try {
      if (MOCK_MODE) {
        // Simulate network delay
        await new Promise((r) => setTimeout(r, 300));
        setDocuments((prev) => prev.filter((d) => d.id !== id));
        toast.success("Document deleted successfully");
        return;
      }

      const res = await fetch(`/api/documents/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete document");
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      toast.success("Document deleted successfully");
    } catch {
      toast.error("Failed to delete document");
    }
  };

  return { documents, loading, refetch: fetchDocuments, deleteDocument };
}
