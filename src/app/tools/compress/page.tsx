"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { useState } from "react";

type Quality = "small" | "balanced" | "print";

const presets: { id: Quality; label: string; desc: string; reduction: string; color: string }[] = [
  { id: "small", label: "Maximum Compression", desc: "Smallest file size, optimized for email", reduction: "~85% smaller", color: "#22c55e" },
  { id: "balanced", label: "Balanced", desc: "Good quality with significant size reduction", reduction: "~60% smaller", color: "#6c63ff" },
  { id: "print", label: "Print Quality", desc: "Minimal compression, preserves all detail", reduction: "~20% smaller", color: "#f59e0b" },
];

export default function CompressPDFPage() {
  const [quality, setQuality] = useState<Quality>("balanced");

  return (
    <div>
      <TopBar title="Compress PDF" subtitle="Reduce PDF file size while preserving quality" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="success">Smart Compression</Badge>
          <Badge variant="default">Keeps original intact</Badge>
        </div>

        <DropZone
          accept=".pdf,application/pdf"
          multiple={false}
          label="Drop a PDF to compress"
          sublabel="We'll show estimated savings before you download"
          actionLabel="Compress PDF"
        />

        {/* Quality presets */}
        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Compression Level</h3>
          <div className="space-y-3">
            {presets.map((p) => (
              <button
                key={p.id}
                onClick={() => setQuality(p.id)}
                className={`w-full p-4 rounded-xl border text-left transition-all flex items-center gap-4 ${
                  quality === p.id
                    ? "border-[#6c63ff] bg-[#6c63ff]/10"
                    : "border-[#2a2a3e] bg-[#1e1e2e] hover:border-[#6c63ff]/40"
                }`}
              >
                <div className={`w-3 h-3 rounded-full border-2 transition-all flex-shrink-0 ${quality === p.id ? "border-[#6c63ff] bg-[#6c63ff]" : "border-[#8b8ba0]"}`} />
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${quality === p.id ? "text-[#a78bfa]" : "text-[#f0f0f5]"}`}>{p.label}</p>
                  <p className="text-xs text-[#8b8ba0] mt-0.5">{p.desc}</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: `${p.color}18`, color: p.color }}>
                  {p.reduction}
                </span>
              </button>
            ))}
          </div>

          {/* Advanced options */}
          <div className="border-t border-[#1e1e2e] pt-4 space-y-3">
            <p className="text-sm text-[#8b8ba0]">Advanced Options</p>
            {[
              { id: "strip-meta", label: "Strip metadata", desc: "Remove author, creation date info" },
              { id: "convert-grayscale", label: "Convert to grayscale", desc: "Removes color for smaller size" },
              { id: "flatten", label: "Flatten annotations", desc: "Merge annotations into content" },
            ].map((opt) => (
              <label key={opt.id} className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 accent-[#6c63ff]" />
                <div>
                  <p className="text-sm text-[#f0f0f5]">{opt.label}</p>
                  <p className="text-xs text-[#8b8ba0]">{opt.desc}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
