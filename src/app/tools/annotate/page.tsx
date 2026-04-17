"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { PenLine, Type, Highlighter, Stamp, Download, MousePointer } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DropZone } from "@/components/DropZone";

type Tool = "select" | "text" | "highlight" | "sign";

export default function AnnotatePage() {
  const [tool, setTool] = useState<Tool>("select");
  const [loaded, setLoaded] = useState(false);

  const tools = [
    { id: "select" as Tool, icon: MousePointer, label: "Select" },
    { id: "text" as Tool, icon: Type, label: "Add Text" },
    { id: "highlight" as Tool, icon: Highlighter, label: "Highlight" },
    { id: "sign" as Tool, icon: Stamp, label: "Signature" },
  ];

  return (
    <div>
      <TopBar title="Annotate & Sign" subtitle="Add highlights, text, sticky notes, and digital signatures" />
      <div className="p-8 space-y-8 animate-fade-in">

        {!loaded ? (
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <Badge variant="default">Annotations saved in PDF</Badge>
              <Badge variant="accent">Digital Signature</Badge>
            </div>
            <DropZone
              label="Drop a PDF to annotate"
              sublabel="All annotations are saved directly into the PDF"
              actionLabel="Open for Annotation"
            />

          </div>
        ) : (
          <div className="flex gap-4 h-[calc(100vh-180px)]">
            {/* Toolbar */}
            <div className="w-16 flex flex-col items-center gap-2 py-4 bg-[#13131a] border border-[#1e1e2e] rounded-2xl">
              {tools.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    title={t.label}
                    onClick={() => setTool(t.id)}
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                      tool === t.id
                        ? "bg-[#6c63ff]/20 text-[#a78bfa] border border-[#6c63ff]/30"
                        : "text-[#8b8ba0] hover:text-white hover:bg-[#1e1e2e]"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
              <div className="mt-auto">
                <button
                  title="Download"
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-[#8b8ba0] hover:text-white hover:bg-[#1e1e2e] transition-all"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Canvas area */}
            <div className="flex-1 bg-[#0a0a0f] rounded-2xl border border-[#1e1e2e] overflow-hidden flex items-center justify-center relative">
              <div className="w-[595px] bg-white rounded shadow-2xl aspect-[1/1.414] relative overflow-hidden flex items-center justify-center">
                <p className="text-sm text-gray-400">PDF rendering requires a PDF viewer library (e.g. pdf.js)</p>
              </div>

              {/* Active tool indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <div className="px-4 py-2 rounded-full glass text-xs text-[#8b8ba0] flex items-center gap-2">
                  <PenLine className="w-3 h-3 text-[#6c63ff]" />
                  Active: <span className="text-[#a78bfa] font-medium">{tools.find((t) => t.id === tool)?.label}</span>
                  · Click on the document to annotate
                </div>
              </div>
            </div>

            {/* Properties panel */}
            <div className="w-52 bg-[#13131a] border border-[#1e1e2e] rounded-2xl p-4 space-y-4">
              <p className="text-xs font-semibold text-[#8b8ba0] uppercase tracking-wide">Properties</p>
              {tool === "highlight" && (
                <div className="space-y-3">
                  <p className="text-xs text-[#8b8ba0]">Highlight Color</p>
                  <div className="flex gap-2 flex-wrap">
                    {["#fbbf24", "#34d399", "#60a5fa", "#f87171", "#c084fc", "#fb923c"].map((c) => (
                      <button
                        key={c}
                        className="w-6 h-6 rounded-full border-2 border-transparent hover:border-white transition-colors"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-xs text-[#8b8ba0] mb-1">Opacity</p>
                    <input type="range" min={20} max={100} defaultValue={50} className="w-full accent-[#6c63ff]" />
                  </div>
                </div>
              )}
              {tool === "text" && (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#8b8ba0] mb-1">Font Size</p>
                    <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-lg px-2 py-1.5 text-xs text-[#f0f0f5] focus:outline-none">
                      {[8, 10, 12, 14, 16, 18, 24].map((s) => <option key={s}>{s}pt</option>)}
                    </select>
                  </div>
                  <div>
                    <p className="text-xs text-[#8b8ba0] mb-1">Text Color</p>
                    <input type="color" defaultValue="#000000" className="w-full h-8 rounded-lg cursor-pointer" />
                  </div>
                </div>
              )}
              {tool === "sign" && (
                <div className="space-y-3">
                  <p className="text-xs text-[#8b8ba0]">Signature Style</p>
                  <div className="space-y-2">
                    {["Script", "Print", "Draw"].map((s) => (
                      <button key={s} className="w-full text-xs text-left px-3 py-2 rounded-lg bg-[#1e1e2e] text-[#8b8ba0] hover:text-white transition-colors">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {tool === "select" && (
                <p className="text-xs text-[#8b8ba0]">Click an annotation on the document to select and edit it.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
