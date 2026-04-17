"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { Brain, Table, Languages, PenLine, Copy, Search } from "lucide-react";

const capabilities = [
  { icon: Brain, label: "Smart AI OCR", desc: "Understands context not just characters" },
  { icon: Table, label: "Table Detection", desc: "Preserves table structure in output" },
  { icon: PenLine, label: "Handwriting", desc: "Recognizes cursive and print handwriting" },
  { icon: Languages, label: "50+ Languages", desc: "Multilingual OCR built-in" },
  { icon: Copy, label: "Copy-ready", desc: "Searchable, copyable text output" },
  { icon: Search, label: "Searchable PDF", desc: "Create text-layer PDFs for search" },
];

export default function PDFToTextPage() {
  return (
    <div>
      <TopBar title="PDF to Text (OCR)" subtitle="Extract text from scanned documents with AI-powered accuracy" />
      <div className="p-8 space-y-8 animate-fade-in max-w-4xl">

        <div className="flex items-center gap-3">
          <Badge variant="accent">AI OCR Engine</Badge>
          <Badge variant="success">99.2% Accuracy</Badge>
          <Badge variant="default">Supports Scanned PDFs</Badge>
        </div>

        <DropZone
          accept=".pdf,application/pdf"
          multiple={false}
          label="Drop a PDF to extract text"
          sublabel="Works great with scanned documents"
          actionLabel="Extract Text with OCR"
        />

        {/* Output format */}
        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Output Options</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "txt", label: "Plain Text (.txt)", desc: "Simple, clean text output" },
              { id: "docx", label: "Word Document (.docx)", desc: "Editable with formatting" },
              { id: "pdf-searchable", label: "Searchable PDF", desc: "Original PDF + text layer" },
              { id: "json", label: "Structured JSON", desc: "For developers & automation", badge: "API" },
            ].map((fmt) => (
              <label key={fmt.id} className="flex items-start gap-3 p-4 bg-[#1e1e2e] rounded-xl cursor-pointer hover:bg-[#252535] transition-colors border border-transparent hover:border-[#6c63ff]/20">
                <input type="radio" name="format" defaultChecked={fmt.id === "txt"} className="mt-0.5 accent-[#6c63ff]" />
                <div>
                  <p className="text-sm font-medium text-[#f0f0f5] flex items-center gap-2">
                    {fmt.label}
                    {fmt.badge && <Badge variant="accent">{fmt.badge}</Badge>}
                  </p>
                  <p className="text-xs text-[#8b8ba0] mt-0.5">{fmt.desc}</p>
                </div>
              </label>
            ))}
          </div>

          <div>
            <label className="text-sm text-[#8b8ba0] block mb-2">Document Language</label>
            <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50">
              <option>Auto-detect</option>
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Chinese (Simplified)</option>
              <option>Arabic</option>
              <option>Japanese</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        {/* OCR Capabilities */}
        <div>
          <h3 className="font-semibold text-[#f0f0f5] mb-4">OCR Capabilities</h3>
          <div className="grid grid-cols-3 gap-4">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="card p-4 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-[#38bdf8]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#f0f0f5]">{c.label}</p>
                    <p className="text-xs text-[#8b8ba0] mt-0.5">{c.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
