import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KnowledgeAI — RAG-Based Personal Knowledge Base",
  description:
    "Upload your documents and ask questions powered by RAG, Cohere embeddings, and Groq LLM.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockMode = process.env.NEXT_PUBLIC_MOCK_MODE === "true";

  return (
    <html lang="en">
      <head>
        {mockMode && (
          <script
            dangerouslySetInnerHTML={{
              __html: "window.__MOCK_MODE = true;",
            }}
          />
        )}
      </head>
      <body className={`${inter.className} bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased`}>
        {mockMode && (
          <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-100 border-b border-yellow-200 px-4 py-2 text-xs text-yellow-800 flex items-center justify-between shadow-sm">
            <span>🎭 MOCK MODE - UI Testing Only (No Backend)</span>
            <a
              href="https://github.com/anthropics/claude-code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-600 hover:text-yellow-800 underline font-medium"
            >
              Docs
            </a>
          </div>
        )}
        {mockMode && <div className="h-8" />}
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              border: '1px solid var(--border-light)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
              background: 'white',
              color: 'var(--text-primary)'
            }
          }}
        />
      </body>
    </html>
  );
}
