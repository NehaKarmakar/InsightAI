
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bot,
  Send,
  User,
  Sparkles,
  ArrowLeft,
  Loader2,
  MessageSquare,
} from "lucide-react";

interface ChatMessage {
  role: "user" | "ai";
  text: string;
}

export default function AIAssistantPage() {
  const router = useRouter();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "ai",
      text: "Hello! I'm InsightAI, your AI analytics assistant. Ask me about business growth, revenue, analytics, or strategies. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const message = input.trim();

    if (!message || loading) return;

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ message }),
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.replace("/login");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "AI response failed");
      }

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to InsightAI"
      );
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "How can I increase my business revenue?",
    "Explain my analytics dashboard",
    "Suggest strategies to grow my users",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">

        {/* Header */}
        <header className="mb-6 flex items-center justify-between border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="rounded-xl border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={20} />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600">
              <Bot size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold">InsightAI Assistant</h1>
              <p className="text-sm text-slate-400">
                AI-powered business insights
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-800 bg-emerald-950/40 px-3 py-2 text-xs text-emerald-400 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            AI Assistant
          </div>
        </header>

        {/* Chat area */}
        <section className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">

          <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "ai" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600">
                    <Bot size={20} />
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 sm:max-w-[75%] ${
                    message.role === "user"
                      ? "rounded-br-sm bg-indigo-600 text-white"
                      : "rounded-bl-sm border border-slate-700 bg-slate-800 text-slate-200"
                  }`}
                >
                  {message.text}
                </div>

                {message.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-700">
                    <User size={20} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
                  <Bot size={20} />
                </div>

                <div className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-400">
                  <Loader2 size={16} className="animate-spin" />
                  InsightAI is thinking...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="px-4 pb-4 sm:px-6">
              <p className="mb-3 flex items-center gap-2 text-xs text-slate-400">
                <Sparkles size={15} />
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-indigo-500 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mx-4 mb-3 rounded-xl border border-red-900 bg-red-950/40 p-3 text-sm text-red-300 sm:mx-6">
              {error}
            </div>
          )}

          {/* Message input */}
          <div className="border-t border-slate-800 p-4 sm:p-6">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800 p-2 focus-within:border-indigo-500">
              <MessageSquare
                size={20}
                className="ml-2 shrink-0 text-slate-500"
              />

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Ask InsightAI anything..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-500"
              />

              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-slate-500">
              InsightAI can make mistakes. Verify important information.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
