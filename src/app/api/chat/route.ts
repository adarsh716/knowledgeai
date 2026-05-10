import { NextRequest, NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { embedTexts } from "@/lib/embeddings";
import { askGroq } from "@/lib/groq";

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { question, documentId, conversationId } = body;

    if (!question || typeof question !== "string" || question.trim().length === 0) {
      return NextResponse.json({ error: "Question is required." }, { status: 400 });
    }

    const [queryEmbedding] = await embedTexts([question.trim()], "search_query");

    const serviceClient = createServiceClient();

    const rpcParams: Record<string, unknown> = {
      query_embedding: queryEmbedding,
      match_user_id: user.id,
      match_count: 5,
    };
    if (documentId) rpcParams.match_document_id = documentId;

    const { data: chunks, error: matchError } = await serviceClient.rpc(
      "match_chunks",
      rpcParams
    );

    if (matchError) {
      console.error("Match chunks error:", matchError);
      return NextResponse.json(
        { error: "Failed to retrieve relevant documents." },
        { status: 500 }
      );
    }

    if (!chunks || chunks.length === 0) {
      return NextResponse.json({
        answer:
          "I couldn't find any relevant information in your documents. Please upload some documents first.",
        sources: [],
      });
    }

    const context = chunks
      .map(
        (chunk: { file_name: string; content: string; similarity: number }, i: number) =>
          `[Source ${i + 1}: ${chunk.file_name}]\n${chunk.content}`
      )
      .join("\n\n---\n\n");

    const answer = await askGroq(question, context);

    const sources = [...new Set(chunks.map((c: { file_name: string }) => c.file_name))] as string[];

    await serviceClient.from("chat_history").insert({
      user_id: user.id,
      question: question.trim(),
      answer,
      sources,
      conversation_id: conversationId,
    });

    return NextResponse.json({ answer, sources });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
