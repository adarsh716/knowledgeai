import { CheckCircle, FileText, Hash } from "lucide-react";

interface UploadedFileCardProps {
  fileName: string;
  totalChunks: number;
}

export function UploadedFileCard({ fileName, totalChunks }: UploadedFileCardProps) {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm animate-scaleIn">
      <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0 shadow-sm border border-emerald-200">
        <CheckCircle className="w-6 h-6 text-emerald-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">{fileName}</p>
        <p className="text-xs font-medium text-emerald-700 mt-1">
          Successfully processed · {totalChunks} chunks embedded
        </p>
      </div>
      <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-700 bg-emerald-100/50 border border-emerald-200 px-3 py-1.5 rounded-lg shadow-sm">
        <Hash className="w-4 h-4 text-emerald-600" />
        {totalChunks}
      </div>
    </div>
  );
}
