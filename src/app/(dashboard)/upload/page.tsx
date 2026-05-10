"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Upload as UploadIcon, RefreshCw, CloudUpload } from "lucide-react";
import { FileUploader } from "@/components/upload/FileUploader";
import { UploadProgress } from "@/components/upload/UploadProgress";
import { UploadedFileCard } from "@/components/upload/UploadedFileCard";
import { UploadStep, UploadResponse } from "@/types";

const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE === "true";

const INITIAL_STEPS: UploadStep[] = [
  { label: "Parsing document content", status: "pending" },
  { label: "Splitting into chunks", status: "pending" },
  { label: "Generating embeddings", status: "pending" },
  { label: "Saving to database", status: "pending" },
];

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [steps, setSteps] = useState<UploadStep[]>(INITIAL_STEPS);
  const [progress, setProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [error, setError] = useState("");

  const updateStep = (index: number, status: UploadStep["status"]) => {
    setSteps((prev) =>
      prev.map((s, i) => (i === index ? { ...s, status } : s))
    );
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setError("");
    setUploadResult(null);
    setSteps(INITIAL_STEPS);
    setProgress(0);

    try {
      // Step 1: Parsing
      updateStep(0, "active");
      setProgress(10);
      await delay(300);
      updateStep(0, "complete");
      setProgress(25);

      // Step 2: Chunking
      updateStep(1, "active");
      setProgress(35);
      await delay(200);
      updateStep(1, "complete");
      setProgress(50);

      // Step 3: Embedding (longest)
      updateStep(2, "active");
      setProgress(55);

      let data: UploadResponse;

      if (MOCK_MODE) {
        await delay(900);
        updateStep(2, "complete");
        setProgress(85);
        updateStep(3, "active");
        setProgress(90);
        await delay(300);
        data = {
          success: true,
          documentId: crypto.randomUUID(),
          totalChunks: Math.floor(Math.random() * 60) + 10,
          fileName: selectedFile.name,
        };
      } else {
        const formData = new FormData();
        formData.append("file", selectedFile);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        updateStep(2, "complete");
        setProgress(85);

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error ?? "Upload failed");
        }

        // Step 4: Saving
        updateStep(3, "active");
        setProgress(90);
        await delay(200);

        data = await res.json();
      }
      updateStep(3, "complete");
      setProgress(100);

      setUploadResult(data);
      toast.success(`"${data.fileName}" uploaded and embedded successfully!`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setError(msg);
      toast.error(msg);
      setSteps((prev) =>
        prev.map((s) => (s.status === "active" ? { ...s, status: "error" } : s))
      );
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setUploadResult(null);
    setError("");
    setSteps(INITIAL_STEPS);
    setProgress(0);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fadeInUp space-y-6" style={{ animationFillMode: 'both' }}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Upload Document</h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Add documents to your knowledge base. Supported formats: PDF, TXT, MD.
        </p>
      </div>

      <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <FileUploader
          onFileSelect={setSelectedFile}
          selectedFile={selectedFile}
          onClear={handleReset}
          disabled={uploading}
        />

        {uploading && (
          <UploadProgress progress={progress} steps={steps} />
        )}

        {error && !uploading && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm border border-red-100 flex items-start gap-2">
            <div className="shrink-0 mt-0.5">⚠️</div>
            <div>{error}</div>
          </div>
        )}

        {uploadResult && !uploading && (
          <UploadedFileCard
            fileName={uploadResult.fileName}
            totalChunks={uploadResult.totalChunks}
          />
        )}

        <div className="flex gap-3 pt-2">
          {uploadResult ? (
            <button 
              onClick={handleReset} 
              className="flex-1 flex items-center justify-center border border-[var(--border-light)] text-[var(--text-secondary)] font-medium px-5 py-3 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-150"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              Upload Another
            </button>
          ) : (
            <button
              onClick={handleUpload}
              disabled={!selectedFile || uploading}
              className="flex-1 btn-brand flex items-center justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-md"
            >
              {uploading ? (
                <>Processing...</>
              ) : (
                <>
                  <CloudUpload className="w-5 h-5 mr-2" />
                  Upload & Embed
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Info box */}
      <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-6 shadow-sm">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">How it works</h4>
        <ol className="space-y-2.5 text-sm text-[var(--text-secondary)]">
          <li className="flex gap-3 items-start">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 mt-0.5">1</span> 
            <span>Your document is parsed and cleaned</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 mt-0.5">2</span> 
            <span>Text is split into 500-word chunks with 50-word overlap</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 mt-0.5">3</span> 
            <span>Each chunk is embedded using Cohere embed-english-v3.0</span>
          </li>
          <li className="flex gap-3 items-start">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 mt-0.5">4</span> 
            <span>Chunks and embeddings are stored securely</span>
          </li>
        </ol>
      </div>
    </div>
  );
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
