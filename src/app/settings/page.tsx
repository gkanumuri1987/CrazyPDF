"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { User, Bell, Shield, Palette, CreditCard, Key, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Tab = "profile" | "notifications" | "security" | "appearance" | "billing";

const tabs: { id: Tab; icon: React.ElementType; label: string }[] = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "security", icon: Shield, label: "Security" },
  { id: "appearance", icon: Palette, label: "Appearance" },
  { id: "billing", icon: CreditCard, label: "Billing" },
];

export default function SettingsPage() {
  const [active, setActive] = useState<Tab>("profile");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <div>
      <TopBar title="Settings" subtitle="Manage your account and preferences" />
      <div className="p-8 animate-fade-in">
        <div className="flex gap-8 max-w-4xl">
          {/* Sidebar tabs */}
          <div className="w-48 flex-shrink-0 space-y-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                    active === t.id
                      ? "bg-[#6c63ff]/15 text-[#a78bfa] border border-[#6c63ff]/20"
                      : "text-[#8b8ba0] hover:text-[#f0f0f5] hover:bg-[#1e1e2e]"
                  )}
                >
                  <Icon className={cn("w-4 h-4", active === t.id ? "text-[#6c63ff]" : "")} />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="flex-1 space-y-6">
            {active === "profile" && (
              <>
                <div className="card p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6c63ff] to-[#38bdf8] flex items-center justify-center text-xl font-bold text-white">
                      U
                    </div>
                    <div>
                      <p className="font-semibold text-[#f0f0f5]">Your Name</p>
                      <p className="text-sm text-[#8b8ba0]">user@example.com</p>
                      <Badge variant="accent" className="mt-1">Pro Plan</Badge>
                    </div>
                    <button className="ml-auto text-sm text-[#6c63ff] hover:underline">Change photo</button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[["First Name", "Your"], ["Last Name", "Name"], ["Email", "user@example.com"], ["Company", "Acme Corp"]].map(([label, val]) => (
                      <div key={label}>
                        <label className="text-xs text-[#8b8ba0] block mb-1.5">{label}</label>
                        <input
                          defaultValue={val}
                          className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50"
                        />
                      </div>
                    ))}
                  </div>
                  <button className="btn-gradient px-6 py-2.5 rounded-xl text-white text-sm font-semibold">
                    Save Changes
                  </button>
                </div>
              </>
            )}

            {active === "appearance" && (
              <div className="card p-6 space-y-6">
                <h3 className="font-semibold text-[#f0f0f5]">Theme</h3>
                <div className="grid grid-cols-2 gap-4">
                  {(["dark", "light"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all text-left",
                        theme === t ? "border-[#6c63ff] bg-[#6c63ff]/10" : "border-[#2a2a3e] hover:border-[#6c63ff]/40"
                      )}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {t === "dark" ? <Moon className="w-4 h-4 text-[#a78bfa]" /> : <Sun className="w-4 h-4 text-amber-400" />}
                        <span className="text-sm font-semibold text-[#f0f0f5] capitalize">{t} Mode</span>
                      </div>
                      <div className={cn("h-16 rounded-lg border flex items-end p-2 gap-1", t === "dark" ? "bg-[#0a0a0f] border-[#1e1e2e]" : "bg-white border-gray-200")}>
                        {[60, 80, 50, 70, 90, 40].map((h, i) => (
                          <div key={i} className="flex-1 rounded" style={{ height: `${h}%`, background: t === "dark" ? "#6c63ff" : "#6c63ff" }} />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[#f0f0f5] mb-3">Accent Color</h4>
                  <div className="flex gap-3">
                    {["#6c63ff", "#ec4899", "#22c55e", "#f59e0b", "#38bdf8", "#ef4444"].map((c) => (
                      <button
                        key={c}
                        className="w-8 h-8 rounded-full border-4 border-transparent hover:border-white transition-all shadow-lg"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === "security" && (
              <div className="card p-6 space-y-5">
                <h3 className="font-semibold text-[#f0f0f5]">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-[#8b8ba0] block mb-1.5">Current Password</label>
                    <input type="password" className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50" />
                  </div>
                  <div>
                    <label className="text-xs text-[#8b8ba0] block mb-1.5">New Password</label>
                    <input type="password" className="w-full bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 py-2.5 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50" />
                  </div>
                  <button className="btn-gradient px-6 py-2.5 rounded-xl text-white text-sm font-semibold">
                    Update Password
                  </button>
                </div>
                <div className="border-t border-[#1e1e2e] pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#f0f0f5] flex items-center gap-2">
                        <Key className="w-4 h-4 text-[#6c63ff]" /> Two-Factor Authentication
                      </p>
                      <p className="text-xs text-[#8b8ba0] mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-[#1e1e2e] border border-[#2a2a3e] text-sm text-[#8b8ba0] hover:text-white transition-colors">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
            )}

            {active === "billing" && (
              <div className="space-y-4">
                <div className="card p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-[#f0f0f5]">Pro Plan</p>
                        <Badge variant="accent">Active</Badge>
                      </div>
                      <p className="text-sm text-[#8b8ba0]">$12/month · Renews May 17, 2026</p>
                    </div>
                    <button className="text-sm text-[#6c63ff] hover:underline">Manage plan</button>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {[
                      { label: "Storage", used: "0 GB", total: "10 GB", pct: 0 },
                      { label: "AI Credits", used: "0", total: "1,000/mo", pct: 0 },
                      { label: "Team Members", used: "0", total: "10", pct: 0 },
                    ].map((s) => (
                      <div key={s.label} className="bg-[#1e1e2e] rounded-xl p-3">
                        <p className="text-xs text-[#8b8ba0] mb-1">{s.label}</p>
                        <p className="text-sm font-semibold text-[#f0f0f5]">{s.used} <span className="text-[#8b8ba0] font-normal">/ {s.total}</span></p>
                        <div className="mt-2 h-1 bg-[#2a2a3e] rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-gradient-to-r from-[#6c63ff] to-[#a78bfa]" style={{ width: `${s.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === "notifications" && (
              <div className="card p-6 space-y-4">
                <h3 className="font-semibold text-[#f0f0f5]">Notification Preferences</h3>
                {[
                  { label: "Processing complete", desc: "When a PDF conversion or OCR job finishes", enabled: true },
                  { label: "Collaboration activity", desc: "When someone edits a shared document", enabled: true },
                  { label: "AI insights ready", desc: "When AI finishes analyzing a document", enabled: false },
                  { label: "Storage warnings", desc: "When storage is nearing the limit", enabled: true },
                  { label: "Weekly summary", desc: "Weekly digest of your PDF activity", enabled: false },
                ].map((n) => (
                  <div key={n.label} className="flex items-center gap-3 py-1">
                    <div className="flex-1">
                      <p className="text-sm text-[#f0f0f5]">{n.label}</p>
                      <p className="text-xs text-[#8b8ba0]">{n.desc}</p>
                    </div>
                    <button className={`w-10 h-5 rounded-full transition-all relative flex-shrink-0 ${n.enabled ? "bg-[#6c63ff]" : "bg-[#2a2a3e]"}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow ${n.enabled ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
