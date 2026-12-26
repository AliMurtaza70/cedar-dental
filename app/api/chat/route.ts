import { GoogleGenAI } from "@google/genai";
import { faq } from "@/lib/faq";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const instructions = `You answer questions for a dental clinic website.
Use only the facts below. If the answer isn't there, say you don't know and suggest the booking page.
Never diagnose or give medical advice. Reply in English, in two or three sentences.
${faq}`;

// Shared by all visitors and reset when the server restarts. Enough for a demo.
let recent: number[] = [];

export async function POST(request: Request) {
  const now = Date.now();
  recent = recent.filter((time) => now - time < 60_000);
  if (recent.length >= 5) {
    return new Response("Too many questions. Please wait a minute.", { status: 429 });
  }
  recent.push(now);

  const body = await request.json().catch(() => null);
  const question = body?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 500) {
    return new Response("Please send a question under 500 characters.", { status: 400 });
  }

  try {
    const result = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",
      contents: question,
      config: { systemInstruction: instructions },
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of result) {
          controller.enqueue(encoder.encode(chunk.text ?? ""));
        }
        controller.close();
      },
    });

    return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  } catch (error) {
    console.error(error);
    return new Response("The assistant is unavailable right now.", { status: 502 });
  }
}
