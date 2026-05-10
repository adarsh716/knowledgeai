"use client";

import { usePathname } from "next/navigation";
import { Menu, Bell } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const pageTitles: Record<string, { title: string }> = {
  "/dashboard": { title: "Dashboard" },
  "/upload": { title: "Upload Documents" },
  "/documents": { title: "My Documents" },
  "/chat": { title: "Chat with Docs" },
};

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const pageInfo = pageTitles[pathname] ?? { title: "KnowledgeAI" };
  const { user } = useAuth();

  return (
    <header className="h-16 border-b border-[var(--border-light)] bg-white/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30 transition-all duration-200">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">{pageInfo.title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 font-medium border border-indigo-200 shadow-sm shrink-0">
          {user?.email?.[0].toUpperCase() || "U"}
        </div>
      </div>
    </header>
  );
}
