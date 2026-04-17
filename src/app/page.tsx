"use client";

import { TopBar } from "@/components/TopBar";
import {
  FileImage, FileText, GitMerge, Scissors, Minimize2, PenLine,
  MessageSquare, Mic, Languages, ArrowRight, FileUp,
} from "lucide-react";
import Link from "next/link";

const tools = [
  { href: "/tools/image-to-pdf", icon: FileImage, label: "Image to PDF", desc: "Convert photos with AI enhancement & perspective fix", color: "from-[#6c63ff] to-[#a78bfa]" },
  { href: "/tools/pdf-to-text", icon: FileText, label: "PDF to Text", desc: "High-accuracy OCR with table & handwriting support", color: "from-[#38bdf8] to-[#6366f1]" },
  { href: "/tools/merge", icon: GitMerge, label: "Merge PDFs", desc: "Combine multiple PDFs in any order", color: "from-[#f59e0b] to-[#f97316]" },
  { href: "/tools/split", icon: Scissors, label: "Split PDF", desc: "Extract individual pages or ranges", color: "from-[#ec4899] to-[#a855f7]" },
  { href: "/tools/compress", icon: Minimize2, label: "Compress PDF", desc: "Reduce file size without quality loss", color: "from-[#22c55e] to-[#16a34a]" },
  { href: "/tools/annotate", icon: PenLine, label: "Annotate & Sign", desc: "Highlights, sticky notes, digital signatures", color: "from-[#ef4444] to-[#e11d48]" },
];

const aiTools = [
  { href: "/ai/chat", icon: MessageSquare, label: "Chat with PDF", desc: "Ask questions, get summaries and extract insights using AI", color: "#6c63ff" },
  { href: "/ai/voice-notes", icon: Mic, label: "Voice to PDF", desc: "Record audio and auto-convert to structured PDF notes", color: "#a78bfa" },
  { href: "/ai/translate", icon: Languages, label: "Auto-Translate", desc: "Translate PDFs into 50+ languages, layout preserved", color: "#38bdf8" },
];

export default function DashboardPage() {
  return (
    <div>
      <TopBar title="Dashboard" subtitle="Welcome to CrazyPDF — your AI-powered PDF suite." />
      <div className="p-8 space-y-10 animate-fade-in">

        {/* PDF Tools */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#f0f0f5]">PDF Tools</h2>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <Link key={t.href} href={t.href}>
                  <div className="card p-5 group cursor-pointer relative overflow-hidden">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(ellipse at top left,rgba(108,99,255,0.06) 0%,transparent 70%)" }} />
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-3 shadow-lg transition-transform group-hover:scale-105`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="font-semibold text-[#f0f0f5] text-sm mb-1">{t.label}</p>
                    <p className="text-xs text-[#8b8ba0] leading-relaxed">{t.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* AI Features */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold text-[#f0f0f5]">AI-Powered Features</h2>
            <span className="text-[10px] font-bold bg-[#6c63ff]/20 text-[#a78bfa] border border-[#6c63ff]/30 px-2 py-0.5 rounded-full">BETA</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {aiTools.map((t) => {
              const Icon = t.icon;
              return (
                <Link key={t.href} href={t.href}>
                  <div className="card p-5 group cursor-pointer relative overflow-hidden border-[#6c63ff]/10 hover:border-[#6c63ff]/30">
                    <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-[0.07] blur-2xl group-hover:opacity-[0.14] transition-opacity" style={{ background: t.color }} />
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: `${t.color}18`, border: `1px solid ${t.color}30` }}>
                      <Icon className="w-5 h-5" style={{ color: t.color }} />
                    </div>
                    <p className="font-semibold text-[#f0f0f5] text-sm mb-1">{t.label}</p>
                    <p className="text-xs text-[#8b8ba0] leading-relaxed">{t.desc}</p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-medium" style={{ color: t.color }}>
                      Try it <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent Documents — empty state */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#f0f0f5]">Recent Documents</h2>
            <Link href="/documents" className="text-sm text-[#6c63ff] hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="card p-12 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center">
              <FileUp className="w-6 h-6 text-[#8b8ba0]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#f0f0f5]">No documents yet</p>
              <p className="text-xs text-[#8b8ba0] mt-1">Upload or process a PDF to see it here</p>
            </div>
            <Link href="/tools/image-to-pdf">
              <button className="btn-gradient px-5 py-2.5 rounded-xl text-white text-sm font-semibold">
                Upload your first PDF
              </button>
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
