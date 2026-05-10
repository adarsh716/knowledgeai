import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { FileText, Hash, MessageSquare, Clock } from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { formatDate, formatBytes, truncate } from "@/lib/utils";
import { MOCK_DOCUMENTS, MOCK_CHAT_HISTORY, MOCK_USER } from "@/lib/mock-data";

const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_MODE === "true";

export default async function DashboardPage() {
  let user = MOCK_USER;
  let documents = MOCK_DOCUMENTS;
  let chatHistory = MOCK_CHAT_HISTORY;

  if (!MOCK_MODE) {
    const supabase = createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();
    if (!authUser) redirect("/login");
    user = authUser as any;

    // Fetch stats in parallel
    const [documentsResult, chunksResult, chatResult] = await Promise.all([
      supabase
        .from("documents")
        .select("id, file_name, file_size, total_chunks, created_at", { count: "exact" })
        .eq("user_id", authUser.id)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase
        .from("document_chunks")
        .select("id", { count: "exact" })
        .eq("user_id", authUser.id),
      supabase
        .from("chat_history")
        .select("id, question, answer, created_at", { count: "exact" })
        .eq("user_id", authUser.id)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

    documents = (documentsResult.data as any) ?? [];
    chatHistory = (chatResult.data as any) ?? [];
  }

  const totalDocuments = documents.length;
  const totalChunks = documents.reduce((sum, doc) => sum + doc.total_chunks, 0);
  const questionsAsked = chatHistory.length;
  const lastUpload =
    documents.length > 0 ? formatDate(documents[0].created_at) : null;

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-[fadeInUp_0.4s_ease_forwards]">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Hi, {user.email?.split("@")[0] || "User"} 👋
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Here's an overview of your knowledge base.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 animate-fadeInUp" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
        <StatsCard
          title="Total Documents"
          value={totalDocuments}
          icon={FileText}
          color="indigo"
        />
        <StatsCard
          title="Total Chunks"
          value={totalChunks.toLocaleString()}
          icon={Hash}
          color="purple"
        />
        <StatsCard
          title="Questions Asked"
          value={questionsAsked}
          icon={MessageSquare}
          color="cyan"
        />
        <StatsCard
          title="Last Upload"
          value={lastUpload ?? "None yet"}
          icon={Clock}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-8">
        {/* Recent documents */}
        <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 shadow-sm animate-fadeInUp" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2 text-lg">
            Recent Documents
          </h3>
          {documents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-3">
                <FileText className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm font-medium text-gray-900">No documents</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Upload files to see them here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.slice(0, 2).map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-100 transition-colors">
                    <FileText className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="flex-1 min-w-0 border-b border-[var(--border-light)] pb-4 group-last:border-0 group-last:pb-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-medium text-gray-900 truncate pr-4">
                        {doc.file_name}
                      </p>
                      <span className="text-[11px] text-[var(--text-muted)] flex-shrink-0 font-medium">
                        {formatDate(doc.created_at)}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {doc.total_chunks} chunks · {formatBytes(doc.file_size)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent chat history */}
        <div className="bg-white border border-[var(--border-light)] rounded-2xl p-6 shadow-sm animate-fadeInUp" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2 text-lg">
            Recent Chats
          </h3>
          {chatHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-3">
                <MessageSquare className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm font-medium text-gray-900">No questions asked</p>
              <p className="text-xs text-[var(--text-muted)] mt-1">Start chatting with your documents.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {chatHistory.slice(0, 3).map((chat) => (
                <div
                  key={chat.id}
                  className="group"
                >
                  <div className="border-b border-[var(--border-light)] pb-4 group-last:border-0 group-last:pb-0">
                    <p className="text-sm font-medium text-gray-900 mb-1.5 leading-snug">
                      {truncate(chat.question, 80)}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-1 pr-4">
                        {truncate(chat.answer, 120)}
                      </p>
                      <span className="text-[11px] text-[var(--text-muted)] font-medium flex-shrink-0">
                        {formatDate(chat.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
