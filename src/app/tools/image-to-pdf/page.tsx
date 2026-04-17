"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Crop, Sun, RotateCcw, Layers } from "lucide-react";

const features = [
  { icon: Sparkles, label: "AI Enhancement", desc: "Auto-adjust brightness, contrast & sharpness" },
  { icon: Crop, label: "Perspective Fix", desc: "Correct skewed or angled photos automatically" },
  { icon: Sun, label: "Shadow Removal", desc: "Remove shadows from scanned documents" },
  { icon: RotateCcw, label: "Auto-Rotation", desc: "Detect and fix document orientation" },
  { icon: Layers, label: "Batch Convert", desc: "Convert dozens of images at once" },
];

export default function ImageToPDFPage() {
  return (
    <div>
      <TopBar title="Image to PDF" subtitle="Convert photos and images into professional PDFs" />
      <div className="p-8 space-y-8 animate-fade-in max-w-4xl">

        <div className="flex items-center gap-3">
          <Badge variant="accent">AI-Enhanced</Badge>
          <Badge variant="default">Supports JPG · PNG · TIFF · HEIC · BMP</Badge>
        </div>

        <DropZone
          accept="image/*,.jpg,.jpeg,.png,.tiff,.heic,.bmp"
          multiple
          label="Drop images here to convert"
          sublabel="or click to select files"
          actionLabel="Convert to PDF"
        />

        {/* Settings Panel */}
        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Conversion Settings</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Page Size</label>
              <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50">
                <option>A4 (210 × 297 mm)</option>
                <option>Letter (8.5 × 11 in)</option>
                <option>A3 (297 × 420 mm)</option>
                <option>Legal (8.5 × 14 in)</option>
                <option>Fit to image</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-[#8b8ba0] block mb-2">Image Quality</label>
              <select className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50">
                <option>High (150 DPI)</option>
                <option>Print Quality (300 DPI)</option>
                <option>Archive (600 DPI)</option>
                <option>Web (72 DPI)</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-[#8b8ba0] flex items-center gap-2 justify-between">
              <span>AI Auto-Enhancement</span>
              <Badge variant="accent">Recommended</Badge>
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "crop", label: "Auto-crop & straighten" },
                { id: "lighting", label: "Fix lighting & contrast" },
                { id: "shadow", label: "Remove shadows" },
                { id: "rotate", label: "Auto-rotate pages" },
              ].map((opt) => (
                <label key={opt.id} className="flex items-center gap-3 px-4 py-3 bg-[#1e1e2e] rounded-xl cursor-pointer hover:bg-[#252535] transition-colors">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 accent-[#6c63ff]"
                  />
                  <span className="text-sm text-[#f0f0f5]">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Feature highlights */}
        <div>
          <h3 className="font-semibold text-[#f0f0f5] mb-4">What makes it smart</h3>
          <div className="grid grid-cols-5 gap-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} className="card p-4 text-center">
                  <div className="w-9 h-9 rounded-xl bg-[#6c63ff]/10 flex items-center justify-center mx-auto mb-2">
                    <Icon className="w-4 h-4 text-[#6c63ff]" />
                  </div>
                  <p className="text-xs font-semibold text-[#f0f0f5] mb-1">{f.label}</p>
                  <p className="text-[10px] text-[#8b8ba0] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
