import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: "indigo" | "purple" | "cyan" | "green";
  subtitle?: string;
}

const colorMap = {
  indigo: {
    bg: "bg-indigo-50",
    icon: "text-indigo-500",
  },
  purple: {
    bg: "bg-violet-50",
    icon: "text-violet-500",
  },
  cyan: {
    bg: "bg-cyan-50",
    icon: "text-cyan-500",
  },
  green: {
    bg: "bg-emerald-50",
    icon: "text-emerald-500",
  },
};

export function StatsCard({
  title,
  value,
  icon: Icon,
  color = "indigo",
  subtitle,
}: StatsCardProps) {
  const colors = colorMap[color];

  return (
    <div
      className={cn(
        "bg-white border border-[var(--border-light)] rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
      )}
    >
      <div className="flex flex-col h-full">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", colors.bg)}>
          <Icon className={cn("w-5 h-5", colors.icon)} />
        </div>
        <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
        <p className="text-sm font-medium text-[var(--text-secondary)]">{title}</p>
        {subtitle && <p className="text-xs text-[var(--text-muted)] mt-2">{subtitle}</p>}
      </div>
    </div>
  );
}

export function StatsCardSkeleton() {
  return (
    <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 shadow-sm animate-pulse">
      <div className="flex flex-col h-full">
        <div className="w-10 h-10 rounded-xl bg-gray-100 mb-4" />
        <div className="h-8 w-16 bg-gray-100 rounded-lg mb-2" />
        <div className="h-4 w-24 bg-gray-100 rounded-lg" />
      </div>
    </div>
  );
}
