"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { Users, Link2, Mail, Globe, Lock, Edit3, UserPlus } from "lucide-react";
import { useState } from "react";

export default function CollaboratePage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Viewer");

  return (
    <div>
      <TopBar title="Real-Time Collaboration" subtitle="Share and co-edit PDFs with your team" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="success">Live sync</Badge>
          <Badge variant="accent">Version history</Badge>
          <Badge variant="default">Permission controls</Badge>
        </div>

        {/* Invite */}
        <div className="card p-6 space-y-5">
          <h3 className="font-semibold text-[#f0f0f5]">Invite Collaborators</h3>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="w-full pl-9 pr-4 py-2.5 bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl text-sm text-[#f0f0f5] placeholder-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50"
              />
            </div>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="bg-[#1e1e2e] border border-[#2a2a3e] rounded-xl px-3 text-sm text-[#f0f0f5] focus:outline-none focus:border-[#6c63ff]/50"
            >
              <option>Viewer</option>
              <option>Editor</option>
              <option>Admin</option>
            </select>
            <button className="btn-gradient px-5 py-2.5 rounded-xl text-white text-sm font-semibold">
              Invite
            </button>
          </div>

          {/* Share link */}
          <div className="flex items-center gap-3 p-3 bg-[#1e1e2e] rounded-xl border border-[#2a2a3e]">
            <Link2 className="w-4 h-4 text-[#6c63ff] flex-shrink-0" />
            <span className="text-xs text-[#8b8ba0] flex-1 font-mono truncate">
              Share link will appear once you open a document
            </span>
          </div>
        </div>

        {/* Empty collaborators state */}
        <div className="card p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#8b8ba0]" />
            <h3 className="font-semibold text-[#f0f0f5]">Team Members</h3>
          </div>
          <div className="py-10 flex flex-col items-center gap-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#1e1e2e] border border-[#2a2a3e] flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-[#8b8ba0]" />
            </div>
            <p className="text-sm font-semibold text-[#f0f0f5]">No collaborators yet</p>
            <p className="text-xs text-[#8b8ba0]">Invite someone above to start collaborating</p>
          </div>
        </div>

        {/* Access settings */}
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold text-[#f0f0f5]">Access Settings</h3>
          <div className="space-y-3">
            {[
              { icon: Globe, label: "Anyone with link can view", desc: "Public share link is active", enabled: false },
              { icon: Lock, label: "Require sign-in to access", desc: "Only logged-in users can open", enabled: false },
              { icon: Edit3, label: "Allow comments", desc: "Collaborators can leave comments", enabled: true },
            ].map((opt) => (
              <div key={opt.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#1e1e2e] flex items-center justify-center flex-shrink-0">
                  <opt.icon className="w-4 h-4 text-[#8b8ba0]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#f0f0f5]">{opt.label}</p>
                  <p className="text-xs text-[#8b8ba0]">{opt.desc}</p>
                </div>
                <button className={`w-10 h-5 rounded-full transition-all relative ${opt.enabled ? "bg-[#6c63ff]" : "bg-[#2a2a3e]"}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all shadow ${opt.enabled ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
