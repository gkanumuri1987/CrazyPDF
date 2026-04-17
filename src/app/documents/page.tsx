"use client";

import { TopBar } from "@/components/TopBar";
import { FileUp, Grid, List, Search, Plus, FolderOpen } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function DocumentsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  return (
    <div>
      <TopBar title="My Documents" subtitle="Manage and organize your PDF library" />
      <div className="p-8 space-y-6 animate-fade-in">

        {/* Toolbar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents..."
              className="w-full pl-9 pr-4 py-2.5 bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl text-sm text-[#f0f0f5] placeholder-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setView("grid")}
              className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-all", view === "grid" ? "bg-[#6c63ff]/20 text-[#a78bfa] border border-[#6c63ff]/30" : "bg-[#1e1e2e] border border-[#2a2a3e] text-[#8b8ba0] hover:text-white")}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={cn("w-9 h-9 rounded-xl flex items-center justify-center transition-all", view === "list" ? "bg-[#6c63ff]/20 text-[#a78bfa] border border-[#6c63ff]/30" : "bg-[#1e1e2e] border border-[#2a2a3e] text-[#8b8ba0] hover:text-white")}
            >
              <List className="w-4 h-4" />
            </button>
            <button className="btn-gradient px-4 py-2 rounded-xl text-white text-sm font-semibold flex items-center gap-2">
              <Plus className="w-4 h-4" /> Upload
            </button>
          </div>
        </div>

        {/* Folders row */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-[#6c63ff]/15 text-[#a78bfa] border border-[#6c63ff]/30">
            <FolderOpen className="w-3.5 h-3.5" /> All Documents
          </button>
        </div>

        {/* Empty state */}
        <div className="card p-16 flex flex-col items-center justify-center text-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center">
            <FileUp className="w-7 h-7 text-[#8b8ba0]" />
          </div>
          <div>
            <p className="text-base font-semibold text-[#f0f0f5]">No documents yet</p>
            <p className="text-sm text-[#8b8ba0] mt-1">Upload a PDF or use a tool to get started</p>
          </div>
          <Link href="/">
            <button className="btn-gradient px-6 py-2.5 rounded-xl text-white text-sm font-semibold">
              Go to tools
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}
