"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { Languages } from "lucide-react";

const languages = [
  "Spanish", "French", "German", "Italian", "Portuguese", "Dutch",
  "Chinese (Simplified)", "Chinese (Traditional)", "Japanese", "Korean",
  "Arabic", "Hindi", "Russian", "Turkish", "Polish", "Swedish",
  "Norwegian", "Danish", "Finnish", "Greek", "Hebrew", "Thai",
  "Vietnamese", "Indonesian", "Malay",
];

export default function TranslatePage() {
  return (
    <div>
      <TopBar title="Auto-Translate PDF" subtitle="Translate entire PDFs while preserving layout, fonts, and formatting" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="accent">50+ Languages</Badge>
          <Badge variant="default">Layout preserved</Badge>
          <Badge variant="success">Neural translation</Badge>
        </div>

        <DropZone
          accept=".pdf,application/pdf"
          label="Drop a PDF to translate"
          sublabel="Original formatting and images are preserved"
          actionLabel="Translate PDF"
        />

        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Translation Settings</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Source Language</label>
              <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50">
                <option>Auto-detect</option>
                <option>English</option>
                {languages.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Target Language</label>
              <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50">
                {languages.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm text-[#8b8ba0] block mb-3">Translation Style</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "natural", label: "Natural", desc: "Reads naturally in target language" },
                { id: "literal", label: "Literal", desc: "Word-for-word translation" },
                { id: "formal", label: "Formal", desc: "Business & professional tone" },
              ].map((style) => (
                <label key={style.id} className="flex flex-col gap-1 p-3 bg-[#1e1e2e] rounded-xl cursor-pointer hover:bg-[#252535] transition-colors border border-[#2a2a3e] hover:border-[#6c63ff]/30">
                  <div className="flex items-center gap-2">
                    <input type="radio" name="style" defaultChecked={style.id === "natural"} className="accent-[#6c63ff]" />
                    <span className="text-sm font-medium text-[#f0f0f5]">{style.label}</span>
                  </div>
                  <p className="text-xs text-[#8b8ba0] ml-5">{style.desc}</p>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Languages className="w-4 h-4 text-[#6c63ff]" />
            <p className="text-xs text-[#8b8ba0]">
              Powered by neural translation models · Images and charts are preserved as-is
            </p>
          </div>
        </div>

        {/* Language grid */}
        <div>
          <h3 className="font-semibold text-[#f0f0f5] mb-4">Supported Languages</h3>
          <div className="flex flex-wrap gap-2">
            {["English", ...languages].map((lang) => (
              <button
                key={lang}
                className="px-3 py-1.5 text-xs rounded-full bg-[#1e1e2e] border border-[#2a2a3e] text-[#8b8ba0] hover:border-[#6c63ff]/30 hover:text-[#a78bfa] transition-all"
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
