"use client";

import { Search, Bell, Moon } from "lucide-react";

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="flex items-center justify-between px-8 py-4 border-b border-[#1e1e2e] glass sticky top-0 z-30">
      <div>
        <h1 className="text-xl font-semibold text-[#f0f0f5]">{title}</h1>
        {subtitle && <p className="text-sm text-[#8b8ba0] mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
          <input
            type="text"
            placeholder="Search documents..."
            className="pl-9 pr-4 py-2 bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl text-sm text-[#f0f0f5] placeholder-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50 w-60 transition-colors"
          />
        </div>
        <button className="w-9 h-9 rounded-xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center text-[#8b8ba0] hover:text-[#f0f0f5] hover:border-[#6c63ff]/40 transition-all">
          <Bell className="w-4 h-4" />
        </button>
        <button className="w-9 h-9 rounded-xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center text-[#8b8ba0] hover:text-[#f0f0f5] hover:border-[#6c63ff]/40 transition-all">
          <Moon className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
