"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface Msg {
  role: "user" | "assistant";
  content: string;
  options?: string[];
}

const DEFAULT_WELCOME =
  "Hi! Ask me how many full tile boxes your floor or wall needs, what cut-waste percentage fits your layout, or which tile cutter, leveling system, and spacers match your project.";

const DEFAULT_SUGGESTIONS = [
  "How many boxes of 12x24 tile do I need for a 120 sq ft floor?",
  "Should I add 10%, 15%, or 20% waste for herringbone?",
  "Manual score-and-snap cutter vs wet saw for porcelain?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: DEFAULT_WELCOME, options: DEFAULT_SUGGESTIONS },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const visitorIdRef = useRef<string>("anon");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("tbp_visitor_id");
      if (!vid) {
        vid = "tbp_" + Math.random().toString(36).slice(2, 11);
        localStorage.setItem("tbp_visitor_id", vid);
      }
      visitorIdRef.current = vid;
    } catch {
      visitorIdRef.current = "tbp_guest";
    }

    const handleOpenEvent = (e: Event) => {
      setOpen(true);
      const custom = e as CustomEvent<{ prompt?: string }>;
      if (custom.detail?.prompt) {
        sendMessage(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          session_id: sessionId,
          visitor_id: visitorIdRef.current,
          page_url: typeof window !== "undefined" ? window.location.href : "https://tileboxplanner.com",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Try our interactive Tile Box Calculator at the top of the page to compare full boxes and total cost side by side.",
          options: Array.isArray(data.suggested_options) ? data.suggested_options : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection interrupted. Please try again in a moment or use the Tile Box Calculator above.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#1e293b] px-5 py-3 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#0f172a] cursor-pointer"
          aria-label="Open TileBoxPlanner AI Assistant"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>Tile Box AI</span>
        </button>
      ) : (
        <div className="flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#d6cfc4] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#1e293b] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">TileBoxPlanner AI</p>
              <p className="text-[11px] text-slate-300">Box Math, Waste &amp; Tool Advisor</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close Chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f8f6f2] p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#b84a27] text-white"
                      : "border border-[#e5dfd6] bg-white text-[#16181a]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.options && m.options.length > 0 && idx === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.options.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#d6cfc4] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#1e293b] hover:border-[#b84a27] hover:text-[#b84a27] cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#6b7280] animate-pulse">Calculating answer...</div>
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e5dfd6] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about boxes, waste %, cutters..."
              className="flex-1 rounded-lg border border-[#d6cfc4] px-3 py-2 text-xs text-[#16181a] focus:border-[#b84a27] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-[#b84a27] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#93381b] disabled:opacity-50 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
