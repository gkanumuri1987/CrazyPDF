"use client";

import { TopBar } from "@/components/TopBar";
import { DropZone } from "@/components/DropZone";
import { Badge } from "@/components/ui/Badge";
import { GripVertical, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";
import { formatBytes } from "@/lib/utils";

interface FileItem {
  id: string;
  file: File;
}

export default function MergePDFPage() {
  const [files, setFiles] = useState<FileItem[]>([]);

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const next = [...files];
    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
    setFiles(next);
  };

  const moveDown = (idx: number) => {
    if (idx >= files.length - 1) return;
    const next = [...files];
    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
    setFiles(next);
  };

  const remove = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const handleFilesAdded = (incoming: File[]) => {
    const items: FileItem[] = incoming.map((f) => ({
      id: Math.random().toString(36).slice(2),
      file: f,
    }));
    setFiles((prev) => [...prev, ...items]);
  };

  return (
    <div>
      <TopBar title="Merge PDFs" subtitle="Combine multiple PDF files into one — drag to reorder" />
      <div className="p-8 space-y-8 animate-fade-in max-w-4xl">

        <div className="flex items-center gap-3">
          <Badge variant="default">Up to 50 files</Badge>
          <Badge variant="default">Max 500 MB total</Badge>
        </div>

        <DropZone
          accept=".pdf,application/pdf"
          multiple
          label="Add PDFs to merge"
          sublabel="Drop files here or click to browse"
          actionLabel="Add Files"
        />

        {files.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#1e1e2e] flex items-center justify-between">
              <h3 className="font-semibold text-[#f0f0f5] text-sm">Files to Merge ({files.length})</h3>
              <span className="text-xs text-[#8b8ba0]">Drag or use arrows to reorder</span>
            </div>
            <div className="divide-y divide-[#1e1e2e]">
              {files.map((f, idx) => (
                <div key={f.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-[#1e1e2e]/50 transition-colors group">
                  <GripVertical className="w-4 h-4 text-[#8b8ba0] cursor-grab flex-shrink-0" />
                  <div className="w-7 h-7 rounded-lg bg-[#6c63ff]/10 flex items-center justify-center text-xs font-bold text-[#6c63ff] flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#f0f0f5] truncate">{f.file.name}</p>
                    <p className="text-xs text-[#8b8ba0]">{formatBytes(f.file.size)}</p>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => moveUp(idx)} className="w-7 h-7 rounded-lg bg-[#1e1e2e] flex items-center justify-center text-[#8b8ba0] hover:text-white transition-colors">
                      <ChevronUp className="w-3 h-3" />
                    </button>
                    <button onClick={() => moveDown(idx)} className="w-7 h-7 rounded-lg bg-[#1e1e2e] flex items-center justify-center text-[#8b8ba0] hover:text-white transition-colors">
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    <button onClick={() => remove(f.id)} className="w-7 h-7 rounded-lg bg-[#1e1e2e] flex items-center justify-center text-[#8b8ba0] hover:text-red-400 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t border-[#1e1e2e] flex items-center justify-between">
              <p className="text-sm text-[#8b8ba0]">{files.length} file{files.length !== 1 ? "s" : ""} selected</p>
              <button className="btn-gradient px-6 py-2.5 rounded-xl text-white font-semibold text-sm">
                Merge All PDFs
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
