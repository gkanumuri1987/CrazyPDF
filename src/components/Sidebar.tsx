"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileImage,
  FileText,
  GitMerge,
  Scissors,
  Minimize2,
  PenLine,
  MessageSquare,
  Mic,
  Languages,
  Users,
  Folder,
  Search,
  Settings,
  Zap,
  LogOut,
} from "lucide-react";

const navGroups = [
  {
    label: "Main",
    items: [
      { href: "/", icon: LayoutDashboard, label: "Dashboard" },
      { href: "/documents", icon: Folder, label: "My Documents" },
      { href: "/search", icon: Search, label: "Search" },
    ],
  },
  {
    label: "PDF Tools",
    items: [
      { href: "/tools/image-to-pdf", icon: FileImage, label: "Image to PDF" },
      { href: "/tools/pdf-to-text", icon: FileText, label: "PDF to Text (OCR)" },
      { href: "/tools/merge", icon: GitMerge, label: "Merge PDFs" },
      { href: "/tools/split", icon: Scissors, label: "Split PDF" },
      { href: "/tools/compress", icon: Minimize2, label: "Compress PDF" },
      { href: "/tools/annotate", icon: PenLine, label: "Annotate & Sign" },
    ],
  },
  {
    label: "AI Features",
    items: [
      { href: "/ai/chat", icon: MessageSquare, label: "Chat with PDF", badge: "AI" },
      { href: "/ai/voice-notes", icon: Mic, label: "Voice to PDF", badge: "AI" },
      { href: "/ai/translate", icon: Languages, label: "Auto-Translate", badge: "AI" },
    ],
  },
  {
    label: "Workspace",
    items: [
      { href: "/collaborate", icon: Users, label: "Collaborate" },
      { href: "/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const user = session?.user;
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] flex flex-col glass border-r border-[#1e1e2e] z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-[#1e1e2e]">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center shadow-lg shadow-[#6c63ff]/30">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <span className="font-bold text-[#f0f0f5] text-lg leading-none">CrazyPDF</span>
          <p className="text-[10px] text-[#8b8ba0] mt-0.5">AI-Powered PDF Suite</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="text-[10px] font-semibold text-[#8b8ba0] uppercase tracking-widest px-3 mb-2">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                        active
                          ? "bg-[#6c63ff]/15 text-[#a78bfa] border border-[#6c63ff]/20"
                          : "text-[#8b8ba0] hover:text-[#f0f0f5] hover:bg-[#1e1e2e]"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-4 h-4 flex-shrink-0",
                          active ? "text-[#6c63ff]" : "text-[#8b8ba0]"
                        )}
                      />
                      <span className="flex-1">{item.label}</span>
                      {"badge" in item && item.badge && (
                        <span className="text-[9px] font-bold bg-[#6c63ff]/20 text-[#a78bfa] border border-[#6c63ff]/30 px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User area */}
      <div className="px-4 py-4 border-t border-[#1e1e2e]">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1e1e2e] transition-colors group">
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name ?? "User"}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6c63ff] to-[#38bdf8] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {initials}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#f0f0f5] truncate">{user?.name ?? "User"}</p>
            <p className="text-xs text-[#8b8ba0] truncate">{user?.email ?? ""}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            title="Sign out"
            className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg hover:bg-red-500/10 flex items-center justify-center text-[#8b8ba0] hover:text-red-400"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
