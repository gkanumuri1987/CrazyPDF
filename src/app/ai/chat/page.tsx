"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { useState, useRef, useEffect } from "react";
import { Send, FileText, Sparkles, Upload, Lightbulb, BookOpen, List } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const starters = [
  { icon: BookOpen, label: "Summarize this document", query: "Give me a comprehensive summary of this document." },
  { icon: List, label: "List key points", query: "What are the 5 most important points in this document?" },
  { icon: Lightbulb, label: "Extract action items", query: "What action items or next steps are mentioned in this document?" },
  { icon: Sparkles, label: "Identify risks", query: "What risks or concerns are mentioned in this document?" },
];

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasDoc, setHasDoc] = useState(false);
  const [docName, setDocName] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocName(file.name);
      setHasDoc(true);
      setMessages([]);
    }
  };

  const send = async (text?: string) => {
    const query = (text ?? input).trim();
    if (!query || !hasDoc) return;
    setInput("");

    setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content: query }]);
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 600));

    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "This is a demo response. Connect an AI backend (OpenAI, Claude, etc.) to get real answers from your document.",
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen">
      <TopBar title="Chat with PDF" subtitle="Ask questions, get summaries, and extract insights from any document" />

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel */}
        <div className="w-72 flex-shrink-0 border-r border-[#1e1e2e] flex flex-col p-5 gap-4 overflow-y-auto">
          <div className="flex items-center gap-2">
            <Badge variant="accent">AI Powered</Badge>
          </div>

          {!hasDoc ? (
            <label className="upload-zone flex flex-col items-center justify-center py-8 gap-3 cursor-pointer text-center">
              <input type="file" accept=".pdf,application/pdf" className="hidden" onChange={handleFile} />
              <div className="w-12 h-12 rounded-xl bg-[#6c63ff]/10 border border-[#6c63ff]/20 flex items-center justify-center">
                <Upload className="w-5 h-5 text-[#6c63ff]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#f0f0f5]">Upload a PDF</p>
                <p className="text-xs text-[#8b8ba0] mt-0.5">to start chatting</p>
              </div>
            </label>
          ) : (
            <div className="card p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#6c63ff]/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 text-[#6c63ff]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#f0f0f5] truncate">{docName}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400">Ready</span>
                </div>
              </div>
            </div>
          )}

          {hasDoc && (
            <div>
              <p className="text-xs font-semibold text-[#8b8ba0] uppercase tracking-wide mb-3">Quick Actions</p>
              <div className="space-y-2">
                {starters.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      onClick={() => send(s.query)}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#1e1e2e] border border-[#2a2a3e] text-sm text-[#8b8ba0] hover:text-[#f0f0f5] hover:border-[#6c63ff]/30 transition-all text-left"
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0 text-[#6c63ff]" />
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center animate-float shadow-xl shadow-[#6c63ff]/30">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#f0f0f5]">Chat with your PDF</h3>
                  <p className="text-sm text-[#8b8ba0] mt-1 max-w-sm">
                    {hasDoc ? "Ask anything about your document." : "Upload a PDF on the left to get started."}
                  </p>
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex gap-3 animate-fade-in", msg.role === "user" ? "justify-end" : "justify-start")}>
                {msg.role === "assistant" && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div className={cn(
                  "max-w-xl rounded-2xl px-4 py-3 text-sm",
                  msg.role === "user"
                    ? "bg-[#6c63ff] text-white rounded-tr-sm"
                    : "bg-[#1e1e2e] border border-[#2a2a3e] text-[#f0f0f5] rounded-tl-sm"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-[#1e1e2e] border border-[#2a2a3e] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#6c63ff] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-[#1e1e2e] p-4">
            <div className="flex items-end gap-3 bg-[#1e1e2e] border border-[#2a2a3e] rounded-2xl px-4 py-3 focus-within:border-[#6c63ff]/50 transition-colors">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder={hasDoc ? "Ask anything about your PDF..." : "Upload a PDF first to start chatting"}
                rows={1}
                disabled={!hasDoc}
                className="flex-1 bg-transparent text-sm text-[#f0f0f5] placeholder-[#8b8ba0] resize-none focus:outline-none disabled:cursor-not-allowed"
                style={{ maxHeight: "120px" }}
              />
              <button
                onClick={() => send()}
                disabled={!hasDoc || !input.trim() || loading}
                className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#6c63ff]/30 transition-all"
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
            <p className="text-center text-[10px] text-[#8b8ba0] mt-2">AI may make mistakes · Always verify important information</p>
          </div>
        </div>
      </div>
    </div>
  );
}
