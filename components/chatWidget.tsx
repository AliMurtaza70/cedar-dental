"use client";
import { useState } from "react";

type Message = { from: "visitor" | "bot"; text: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Hi! Ask me about our services or booking." },
  ]);

  function showReply(text: string) {
    setMessages((old) => [...old.slice(0, -1), { from: "bot", text }]);
  }

  async function send(event: React.FormEvent) {
    event.preventDefault();
    const text = question.trim();
    if (!text || waiting) return;

    setQuestion("");
    setWaiting(true);
    setMessages((old) => [...old, { from: "visitor", text }, { from: "bot", text: "Typing..." }]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ question: text }),
      });
      const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
      let reply = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        reply += value;
        showReply(reply);
      }
      if (!reply) showReply("Sorry, I couldn't answer that. Please try again.");
    } catch {
      showReply("Something went wrong. Please try again.");
    } finally {
      setWaiting(false);
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white">
        Ask a question
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 flex h-[32rem] max-h-[80dvh] w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-start justify-between bg-slate-900 p-4 text-white">
        <div>
          <p className="font-bold">Ask Cedar Dental</p>
          <p className="text-sm">Automated assistant, not a dentist</p>
        </div>
        <button onClick={() => setOpen(false)}>Close</button>
      </div>

      <div aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <p
            key={index}
            className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              message.from === "visitor" ? "self-end bg-blue-700 text-white" : "self-start bg-slate-100"
            }`}
          >
            {message.text}
          </p>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2 p-3">
        <input
          aria-label="Your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={500}
          placeholder="Type your question"
          className="min-w-0 flex-1 rounded-lg border border-slate-500 p-3"
        />
        <button disabled={waiting} className="rounded-lg bg-blue-700 px-4 font-semibold text-white disabled:opacity-50">
          Send
        </button>
      </form>
    </div>
  );
}
