"use client";

import { Check, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { UploadStep } from "@/types";

interface UploadProgressProps {
  progress: number;
  steps: UploadStep[];
}

export function UploadProgress({ progress, steps }: UploadProgressProps) {
  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs font-medium text-[var(--text-secondary)] mb-2">
          <span>Processing document...</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-4 bg-gray-50/50 p-5 rounded-2xl border border-[var(--border-light)]">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-4">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-sm",
                step.status === "complete"
                  ? "bg-emerald-100 border border-emerald-200"
                  : step.status === "active"
                  ? "bg-indigo-100 border border-indigo-200"
                  : step.status === "error"
                  ? "bg-red-100 border border-red-200"
                  : "bg-white border border-gray-200"
              )}
            >
              {step.status === "complete" ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : step.status === "active" ? (
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              ) : step.status === "error" ? (
                <AlertCircle className="w-4 h-4 text-red-600" />
              ) : (
                <div className="w-2.5 h-2.5 rounded-full bg-gray-200" />
              )}
            </div>
            <span
              className={cn(
                "text-sm font-medium transition-colors duration-300",
                step.status === "complete"
                  ? "text-emerald-700"
                  : step.status === "active"
                  ? "text-indigo-900"
                  : step.status === "error"
                  ? "text-red-700"
                  : "text-gray-400"
              )}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
