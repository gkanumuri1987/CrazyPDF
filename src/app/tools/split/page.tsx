"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { Scissors } from "lucide-react";
import { useState } from "react";

type SplitMode = "range" | "every" | "extract";

export default function SplitPDFPage() {
  const [mode, setMode] = useState<SplitMode>("range");
  const [ranges, setRanges] = useState("1-3, 5, 8-12");

  return (
    <div>
      <TopBar title="Split PDF" subtitle="Extract pages, split by range, or divide into individual pages" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="default">Visual page picker</Badge>
          <Badge variant="accent">Smart range detection</Badge>
        </div>

        <DropZone
          accept=".pdf,application/pdf"
          multiple={false}
          label="Drop your PDF to split"
          sublabel="We'll show you a page preview after upload"
          actionLabel="Load PDF"
        />

        {/* Split mode selection */}
        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Split Method</h3>

          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "range" as SplitMode, label: "By Page Range", desc: "e.g., 1-3, 5, 8-12" },
              { id: "every" as SplitMode, label: "Every N Pages", desc: "Split into equal chunks" },
              { id: "extract" as SplitMode, label: "Extract Pages", desc: "Pick individual pages" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  mode === m.id
                    ? "border-[#6c63ff] bg-[#6c63ff]/10 text-[#a78bfa]"
                    : "border-[#2a2a3e] bg-[#1e1e2e] text-[#8b8ba0] hover:border-[#6c63ff]/40"
                }`}
              >
                <p className="text-sm font-semibold mb-1">{m.label}</p>
                <p className="text-xs opacity-70">{m.desc}</p>
              </button>
            ))}
          </div>

          {mode === "range" && (
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Page Ranges</label>
              <input
                value={ranges}
                onChange={(e) => setRanges(e.target.value)}
                placeholder="e.g. 1-3, 5, 8-12"
                className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-4 py-3 text-sm text-[#f0f0f5] placeholder-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50"
              />
              <p className="text-xs text-[#8b8ba0] mt-2">
                Separate ranges with commas · Use dash for consecutive pages
              </p>
            </div>
          )}

          {mode === "every" && (
            <div className="flex items-center gap-4">
              <label className="text-sm text-[#8b8ba0] whitespace-nowrap">Split every</label>
              <input
                type="number"
                defaultValue={5}
                min={1}
                className="w-24 bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-4 py-3 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50"
              />
              <label className="text-sm text-[#8b8ba0]">pages</label>
            </div>
          )}

          {mode === "extract" && (
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Select Pages</label>
              <div className="grid grid-cols-10 gap-1.5">
                {Array.from({ length: 20 }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className="aspect-square rounded-lg bg-[#1e1e2e] border border-[#2a2a3e] text-xs text-[#8b8ba0] hover:border-[#6c63ff] hover:text-[#a78bfa] hover:bg-[#6c63ff]/10 transition-all"
                  >
                    {p}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#8b8ba0] mt-2">Click to select/deselect pages · Load a PDF to see actual pages</p>
            </div>
          )}

          <div className="flex items-center gap-2 pt-2">
            <Scissors className="w-4 h-4 text-[#8b8ba0]" />
            <span className="text-sm text-[#8b8ba0]">Output: separate PDF files, zipped for download</span>
          </div>

          <button className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm">
            Split PDF
          </button>
        </div>
      </div>
    </div>
  );
}
