import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

const SYSTEM_PROMPT = `You are a helpful AI assistant for a personal knowledge base.
Your job is to answer questions ONLY based on the provided context from the user's documents.

Rules:
- Answer ONLY using information from the provided context
- If the answer is not in the context, say "I couldn't find relevant information in your documents to answer this question."
- Be concise, accurate, and helpful
- When citing information, reference the source document naturally in your response
- Format your response with proper markdown when helpful (bullet points, bold, etc.)
- Never make up information or use knowledge outside the provided context`;

export async function askGroq(
  question: string,
  context: string
): Promise<string> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: `Context from documents:\n\n${context}\n\n---\n\nQuestion: ${question}`,
      },
    ],
    temperature: 0.3,
    max_tokens: 1024,
  });

  return completion.choices[0]?.message?.content ?? "Unable to generate a response.";
}
