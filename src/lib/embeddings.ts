import { CohereClient } from "cohere-ai";

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY!,
});

const BATCH_SIZE = 96;

export async function embedTexts(
  texts: string[],
  inputType: "search_document" | "search_query" = "search_document"
): Promise<number[][]> {
  const allEmbeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);

    const response = await cohere.embed({
      texts: batch,
      model: "embed-english-v3.0",
      inputType,
      embeddingTypes: ["float"],
    });

    const embeddings = response.embeddings;

    if (Array.isArray(embeddings)) {
      allEmbeddings.push(...(embeddings as number[][]));
    } else if (embeddings && typeof embeddings === "object" && "float" in embeddings) {
      const floatEmbeddings = (embeddings as { float: number[][] }).float;
      allEmbeddings.push(...floatEmbeddings);
    }
  }

  return allEmbeddings;
}
