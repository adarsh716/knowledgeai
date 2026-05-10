"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileType, X } from "lucide-react";
import { cn, formatBytes, getFileType } from "@/lib/utils";

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
  disabled?: boolean;
}

export function FileUploader({ onFileSelect, selectedFile, onClear, disabled }: FileUploaderProps) {
  const [dragOver, setDragOver] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles[0]) {
        onFileSelect(acceptedFiles[0]);
      }
      setDragOver(false);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    onDragEnter: () => setDragOver(true),
    onDragLeave: () => setDragOver(false),
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
      "text/markdown": [".md"],
    },
    maxFiles: 1,
    disabled,
  });

  if (selectedFile) {
    const fileType = getFileType(selectedFile.name);
    
    // Light theme colors for file types
    const iconColor =
      fileType === "pdf" ? "text-red-500" : fileType === "md" ? "text-purple-500" : "text-blue-500";
    const bgColor =
      fileType === "pdf" ? "bg-red-50" : fileType === "md" ? "bg-purple-50" : "bg-blue-50";

    return (
      <div className="border border-indigo-200 bg-indigo-50/50 rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-4 shadow-sm relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white rounded-full opacity-50 blur-2xl pointer-events-none"></div>

        <div className={cn("p-4 rounded-2xl shadow-sm border border-white/50 relative z-10 bg-white", bgColor)}>
          <FileType className={cn("w-10 h-10", iconColor)} />
        </div>
        <div className="text-center relative z-10">
          <p className="font-semibold text-gray-900 mb-1">{selectedFile.name}</p>
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {formatBytes(selectedFile.size)} · {fileType.toUpperCase()}
          </p>
        </div>
        {!disabled && (
          <button
            onClick={onClear}
            className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-red-600 transition-colors px-4 py-2 rounded-xl hover:bg-red-50 relative z-10 mt-2 border border-transparent hover:border-red-100"
          >
            <X className="w-4 h-4" />
            Remove file
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        "border-2 border-dashed rounded-2xl p-8 sm:p-12 flex flex-col items-center gap-5 cursor-pointer transition-all duration-200 group relative overflow-hidden",
        dragOver
          ? "border-indigo-400 bg-indigo-50/50 scale-[1.01]"
          : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50",
        disabled && "opacity-50 cursor-not-allowed hover:border-gray-200 hover:bg-transparent hover:scale-100"
      )}
    >
      <input {...getInputProps()} />
      <div
        className={cn(
          "p-5 rounded-2xl transition-colors duration-200 relative z-10 shadow-sm",
          dragOver ? "bg-indigo-100" : "bg-gray-100 group-hover:bg-white"
        )}
      >
        <Upload
          className={cn(
            "w-8 h-8 transition-colors duration-200",
            dragOver ? "text-indigo-600 scale-110" : "text-gray-400 group-hover:text-indigo-500"
          )}
        />
      </div>
      <div className="text-center relative z-10">
        <p className="font-semibold text-gray-900 mb-2 text-lg">
          Drop your file here or{" "}
          <span className="text-indigo-600 group-hover:text-indigo-700 underline decoration-indigo-200 underline-offset-4">click to browse</span>
        </p>
        <p className="text-sm text-[var(--text-secondary)]">Supports PDF, TXT, and MD files up to 10MB</p>
      </div>
      <div className="flex flex-wrap justify-center items-center gap-3 mt-4 relative z-10">
        {["PDF", "TXT", "MD"].map((type) => (
          <span
            key={type}
            className="text-xs font-semibold px-3 py-1 rounded-lg bg-white text-gray-500 border border-[var(--border-light)] shadow-sm"
          >
            .{type.toLowerCase()}
          </span>
        ))}
      </div>
    </div>
  );
}
