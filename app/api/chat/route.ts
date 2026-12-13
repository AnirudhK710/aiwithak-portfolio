import { answerPortfolioQuestion } from "@/lib/portfolioAnswers";

const bad = (error: string, status = 400) => Response.json({ error }, { status });

export async function POST(request: Request) {
  // Only accept a small JSON turn and a public topic identifier, not chat history.
  const reader = request.body?.getReader();
  if (!reader) return bad("Please enter a question.");
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel().catch(() => {});
        return bad("That question is too long.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    const body: unknown = JSON.parse(text + decoder.decode());
    if (!body || typeof body !== "object" || !("message" in body)
        || typeof body.message !== "string" || !body.message.trim()) {
      return bad("Please enter a question.");
    }
    if (body.message.trim().length > 600) return bad("Please keep questions under 600 characters.");
    return Response.json(answerPortfolioQuestion(body.message, "topic" in body ? body.topic : null));
  } catch {
    return bad("Please send a valid question.");
  }
}
