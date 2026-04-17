"use client";

import { useCallback, useState } from "react";
import { Upload, FileText, X, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";
import { cn, formatBytes } from "@/lib/utils";
import { Progress } from "@/components/ui/Progress";

interface FileItem {
  id: string;
  file: File;
  status: "idle" | "processing" | "done" | "error";
  progress: number;
  result?: string;
}

interface DropZoneProps {
  accept?: string;
  multiple?: boolean;
  onProcess?: (files: File[]) => void;
  label?: string;
  sublabel?: string;
  actionLabel?: string;
  className?: string;
}

export function DropZone({
  accept = ".pdf,application/pdf",
  multiple = false,
  label = "Drop your PDF here",
  sublabel = "or click to browse files",
  actionLabel = "Process",
  className,
}: DropZoneProps) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [dragging, setDragging] = useState(false);

  const addFiles = useCallback((incoming: File[]) => {
    const items: FileItem[] = incoming.map((f) => ({
      id: Math.random().toString(36).slice(2),
      file: f,
      status: "idle",
      progress: 0,
    }));
    setFiles((prev) => (multiple ? [...prev, ...items] : items));
  }, [multiple]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const dropped = Array.from(e.dataTransfer.files);
      addFiles(dropped);
    },
    [addFiles]
  );

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files || []);
      addFiles(selected);
    },
    [addFiles]
  );

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const simulateProcess = () => {
    setFiles((prev) =>
      prev.map((f) => ({ ...f, status: "processing" as const, progress: 0 }))
    );
    let step = 0;
    const interval = setInterval(() => {
      step += Math.random() * 15 + 5;
      if (step >= 100) {
        step = 100;
        clearInterval(interval);
        setFiles((prev) =>
          prev.map((f) => ({ ...f, status: "done" as const, progress: 100 }))
        );
      } else {
        setFiles((prev) =>
          prev.map((f) => ({ ...f, progress: Math.round(step) }))
        );
      }
    }, 200);
  };

  const hasFiles = files.length > 0;
  const allDone = files.every((f) => f.status === "done");

  return (
    <div className={cn("space-y-4", className)}>
      {/* Drop target */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !hasFiles && document.getElementById("file-input")?.click()}
        className={cn(
          "upload-zone relative flex flex-col items-center justify-center py-16 px-8 cursor-pointer text-center",
          dragging && "drag-over",
          hasFiles && "py-8"
        )}
      >
        <input
          id="file-input"
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={handleInput}
        />

        {!hasFiles ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-[#6c63ff]/10 border border-[#6c63ff]/20 flex items-center justify-center mb-4 animate-float">
              <Upload className="w-7 h-7 text-[#6c63ff]" />
            </div>
            <h3 className="text-lg font-semibold text-[#f0f0f5] mb-1">{label}</h3>
            <p className="text-sm text-[#8b8ba0]">{sublabel}</p>
            <p className="text-xs text-[#8b8ba0] mt-3">
              Supports PDF, JPG, PNG, TIFF · Max 50MB per file
            </p>
            {/* Privacy assurance */}
            <div className="flex items-center gap-1.5 mt-4 text-[10px] text-green-400/80 bg-green-400/5 border border-green-400/15 rounded-full px-3 py-1">
              <ShieldCheck className="w-3 h-3" />
              Files processed in-memory · Never stored on our servers
            </div>
          </>
        ) : (
          <div className="w-full space-y-3">
            {files.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-4 py-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-9 h-9 rounded-lg bg-[#6c63ff]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-[#6c63ff]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#f0f0f5] truncate">{item.file.name}</p>
                  <p className="text-xs text-[#8b8ba0]">{formatBytes(item.file.size)}</p>
                  {item.status === "processing" && (
                    <Progress value={item.progress} className="mt-2" />
                  )}
                </div>
                {item.status === "done" && <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />}
                {item.status === "error" && <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
                {item.status === "idle" && (
                  <button
                    onClick={() => removeFile(item.id)}
                    className="w-6 h-6 rounded-full bg-[#2a2a3e] flex items-center justify-center text-[#8b8ba0] hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            {!allDone && (
              <button
                onClick={(e) => { e.stopPropagation(); document.getElementById("file-input")?.click(); }}
                className="text-xs text-[#6c63ff] hover:underline"
              >
                + Add more files
              </button>
            )}
          </div>
        )}
      </div>

      {/* Action button */}
      {hasFiles && !allDone && (
        <button
          onClick={simulateProcess}
          disabled={files.some((f) => f.status === "processing")}
          className="btn-gradient w-full py-3 rounded-xl text-white font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {files.some((f) => f.status === "processing") ? "Processing..." : actionLabel}
        </button>
      )}

      {allDone && (
        <button className="w-full py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 font-semibold text-sm hover:bg-green-500/20 transition-colors flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Download Result
        </button>
      )}
    </div>
  );
}
