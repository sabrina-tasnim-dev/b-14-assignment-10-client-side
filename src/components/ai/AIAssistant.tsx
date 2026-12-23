
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
  role: "assistant" | "user";
  content: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm CaterPro Assistant. Tell me about your event, and I'll help you find the right catering package.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const question = message.trim();

    if (!question || loading) return;

    const userMessage: Message = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
        console.log("AI API URL:", `${API_URL}/api/ai/chat`);
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
          ...(budget.trim() && { budget: Number(budget) }),
          ...(guestCount.trim() && {
            guestCount: Number(guestCount),
          }),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "AI service is unavailable.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: result.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100]">
      {isOpen && (
        <div className="mb-4 flex h-[min(600px,75vh)] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[#D6AD60]/30 bg-[#F7F3E8] shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#173F35] px-5 py-4 text-white">
            <div>
              <h3 className="font-semibold">CaterPro Assistant</h3>
              <p className="text-xs text-[#A8CFA5]">
                Your catering planning partner
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="rounded-full px-2 py-1 text-xl hover:bg-white/10"
            >
              ×
            </button>
          </div>

          {/* Budget and guests */}
          <div className="grid grid-cols-2 gap-3 border-b border-[#173F35]/10 p-3">
            <label className="text-xs font-medium text-[#173F35]">
              Total Budget (৳)
              <input
                type="number"
                min="1"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. 30000"
                className="mt-1 w-full rounded-lg border border-[#173F35]/20 bg-white px-3 py-2 text-sm outline-none focus:border-[#D6AD60]"
              />
            </label>

            <label className="text-xs font-medium text-[#173F35]">
              Guest Count
              <input
                type="number"
                min="1"
                step="1"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="e.g. 50"
                className="mt-1 w-full rounded-lg border border-[#173F35]/20 bg-white px-3 py-2 text-sm outline-none focus:border-[#D6AD60]"
              />
            </label>
          </div>

          {/* Chat messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    item.role === "user"
                      ? "rounded-br-sm bg-[#173F35] text-white"
                      : "rounded-bl-sm border border-[#173F35]/10 bg-white text-[#243B35]"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="w-fit rounded-xl bg-white px-4 py-3 text-sm text-[#173F35]">
                Thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Message input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#173F35]/10 bg-white p-3"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                placeholder="Ask about catering..."
                disabled={loading}
                className="min-w-0 flex-1 rounded-xl border border-[#173F35]/20 px-4 py-3 text-sm text-[#173F35] outline-none focus:border-[#D6AD60] disabled:bg-gray-100"
              />

              <button
                type="submit"
                disabled={loading || !message.trim()}
                aria-label="Send message"
                className="rounded-xl bg-[#173F35] px-4 py-3 font-medium text-white transition hover:bg-[#245C4D] disabled:cursor-not-allowed disabled:opacity-50"
              >
                ➤
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-gray-400">
              AI responses may not always be accurate.
            </p>
          </form>
        </div>
      )}

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open CaterPro AI Assistant"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#173F35] text-2xl text-white shadow-xl transition hover:scale-105 hover:bg-[#245C4D]"
      >
        {isOpen ? "×" : "✦"}
      </button>
    </div>
  );
}

export default AIAssistant;
