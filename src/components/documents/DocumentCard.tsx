"use client";

import { useState } from "react";
import { FileText, FileType, Hash, Calendar, Trash2 } from "lucide-react";
import { Document } from "@/types";
import { formatBytes, formatDate, getFileType } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface DocumentCardProps {
  document: Document;
  onDelete: (id: string) => void;
}

const fileIconMap = {
  pdf: { icon: FileType, color: "text-red-500", bg: "bg-red-50 border-red-100", label: "PDF" },
  txt: { icon: FileText, color: "text-blue-500", bg: "bg-blue-50 border-blue-100", label: "TXT" },
  md: { icon: FileText, color: "text-purple-500", bg: "bg-purple-50 border-purple-100", label: "MD" },
};

export function DocumentCard({ document, onDelete }: DocumentCardProps) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const fileType = getFileType(document.file_name);
  const { icon: Icon, color, bg, label } = fileIconMap[fileType];

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(document.id);
    setDeleting(false);
    setOpen(false);
  };

  return (
    <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group relative">
      <div className="flex items-start justify-between mb-5">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${bg}`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 text-base mb-3 truncate" title={document.file_name}>
        {document.file_name}
      </h3>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
          <Hash className="w-4 h-4 text-gray-400" />
          <span>{document.total_chunks} chunks</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
          <FileText className="w-4 h-4 text-gray-400" />
          <span>{formatBytes(document.file_size)}</span>
        </div>
        <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{formatDate(document.created_at)}</span>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button className="flex items-center justify-center gap-2 w-full px-4 py-2 mt-2 rounded-xl text-sm font-medium text-gray-400 hover:text-red-600 hover:bg-red-50 border border-transparent transition-all duration-150">
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </DialogTrigger>
        <DialogContent className="bg-white border-[var(--border-light)] shadow-lg rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl text-gray-900">Delete Document</DialogTitle>
            <DialogDescription className="text-[var(--text-secondary)] pt-2">
              Are you sure you want to delete &ldquo;{document.file_name}&rdquo;? This will
              permanently remove the document and all its chunks. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-3 pt-4 border-t border-[var(--border-light)] mt-4">
            <button 
              className="px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] bg-white border border-[var(--border-light)] rounded-xl hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button
              className="px-5 py-2.5 text-sm font-medium text-white bg-red-600 rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors shadow-sm"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
