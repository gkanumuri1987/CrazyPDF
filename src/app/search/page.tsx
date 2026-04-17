"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <TopBar title="Full-Text Search" subtitle="Search across all your documents instantly" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="accent">AI semantic search</Badge>
          <Badge variant="default">Searches inside PDFs</Badge>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents, content, tags..."
            autoFocus
            className="w-full pl-12 pr-4 py-4 bg-[#13131a] border border-[#2a2a3e] rounded-2xl text-[#f0f0f5] placeholder-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50 text-base shadow-xl transition-colors"
          />
          {query && (
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#8b8ba0] bg-[#1e1e2e] border border-[#2a2a3e] px-2 py-1 rounded-lg">
              ↵
            </kbd>
          )}
        </div>

        {/* Empty state */}
        {!query && (
          <div className="card p-12 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center">
              <Search className="w-6 h-6 text-[#8b8ba0]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#f0f0f5]">Search your documents</p>
              <p className="text-xs text-[#8b8ba0] mt-1">
                Upload PDFs first, then search across their full content
              </p>
            </div>
          </div>
        )}

        {query && (
          <div className="card p-12 flex flex-col items-center justify-center text-center gap-3">
            <Search className="w-8 h-8 text-[#8b8ba0]" />
            <p className="text-sm font-semibold text-[#f0f0f5]">No documents to search</p>
            <p className="text-xs text-[#8b8ba0]">Upload PDFs first to enable full-text search</p>
          </div>
        )}

      </div>
    </div>
  );
}
