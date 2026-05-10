import { NextRequest, NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { chunkText } from "@/lib/chunker";
import { embedTexts } from "@/lib/embeddings";

export async function POST(request: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = ["application/pdf", "text/plain", "text/markdown"];
    const allowedExts = [".pdf", ".txt", ".md"];
    const fileExt = "." + file.name.split(".").pop()?.toLowerCase();

    if (!allowedTypes.includes(file.type) && !allowedExts.includes(fileExt)) {
      return NextResponse.json(
        { error: "Invalid file type. Only PDF, TXT, and MD files are supported." },
        { status: 400 }
      );
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 10MB." },
        { status: 400 }
      );
    }

    let text = "";

    if (fileExt === ".pdf") {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const pdfParse = (await import("pdf-parse")).default;
      const pdfData = await pdfParse(buffer);
      text = pdfData.text;
    } else {
      text = await file.text();
    }

    if (!text || text.trim().length < 50) {
      return NextResponse.json(
        { error: "Could not extract sufficient text from file." },
        { status: 400 }
      );
    }

    const chunks = chunkText(text, 500, 50);

    if (chunks.length === 0) {
      return NextResponse.json(
        { error: "No valid text chunks could be extracted." },
        { status: 400 }
      );
    }

    const embeddings = await embedTexts(chunks, "search_document");

    const serviceClient = createServiceClient();

    const { data: docData, error: docError } = await serviceClient
      .from("documents")
      .insert({
        user_id: user.id,
        file_name: file.name,
        file_size: file.size,
        total_chunks: chunks.length,
      })
      .select()
      .single();

    if (docError || !docData) {
      console.error("Document insert error:", docError);
      return NextResponse.json(
        { error: "Failed to save document." },
        { status: 500 }
      );
    }

    const chunkRows = chunks.map((content, index) => ({
      document_id: docData.id,
      user_id: user.id,
      file_name: file.name,
      content,
      embedding: embeddings[index],
      chunk_index: index,
    }));

    const CHUNK_BATCH = 50;
    for (let i = 0; i < chunkRows.length; i += CHUNK_BATCH) {
      const batch = chunkRows.slice(i, i + CHUNK_BATCH);
      const { error: chunkError } = await serviceClient
        .from("document_chunks")
        .insert(batch);

      if (chunkError) {
        console.error("Chunk insert error:", chunkError);
        await serviceClient.from("documents").delete().eq("id", docData.id);
        return NextResponse.json(
          { error: "Failed to save document chunks." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      documentId: docData.id,
      totalChunks: chunks.length,
      fileName: file.name,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during upload." },
      { status: 500 }
    );
  }
}
