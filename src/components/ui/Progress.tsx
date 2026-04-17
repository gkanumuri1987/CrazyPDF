"use client";

import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  color?: "accent" | "success" | "warning";
}

export function Progress({ value, max = 100, className, showLabel, color = "accent" }: ProgressProps) {
  const pct = Math.min(100, (value / max) * 100);

  const colors = {
    accent: "from-[#6c63ff] to-[#a78bfa]",
    success: "from-green-500 to-emerald-400",
    warning: "from-amber-500 to-yellow-400",
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex-1 h-2 bg-[#1e1e2e] rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-500", colors[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-[#8b8ba0] w-8 text-right">{Math.round(pct)}%</span>
      )}
    </div>
  );
}
