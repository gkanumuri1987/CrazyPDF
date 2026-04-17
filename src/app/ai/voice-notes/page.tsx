"use client";

import { TopBar } from "@/components/TopBar";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useState } from "react";
import { Mic, MicOff, Square, Play, Download, Wand2, FileText } from "lucide-react";

type RecordState = "idle" | "recording" | "processing" | "done";

export default function VoiceNotesPage() {
  const [state, setState] = useState<RecordState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [progress, setProgress] = useState(0);

  const startRecording = () => {
    setState("recording");
    setSeconds(0);
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    setTimeout(() => {
      clearInterval(timer);
      setState("processing");
      let p = 0;
      const proc = setInterval(() => {
        p += 8;
        setProgress(p);
        if (p >= 100) { clearInterval(proc); setState("done"); }
      }, 150);
    }, 6000);
  };

  const stopRecording = () => {
    setState("processing");
    let p = 0;
    const proc = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) { clearInterval(proc); setState("done"); }
    }, 150);
  };

  const fmt = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div>
      <TopBar title="Voice to PDF" subtitle="Record audio and AI converts it to structured PDF notes" />
      <div className="p-8 space-y-8 animate-fade-in max-w-3xl">

        <div className="flex items-center gap-3">
          <Badge variant="accent">AI Transcription</Badge>
          <Badge variant="default">Auto-structures notes</Badge>
          <Badge variant="default">50+ Languages</Badge>
        </div>

        {/* Recorder */}
        <div className="card p-8 flex flex-col items-center gap-6">
          {/* Waveform visual */}
          <div className="flex items-end gap-1 h-12">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-[#6c63ff] transition-all duration-150"
                style={{
                  height: state === "recording"
                    ? `${Math.random() * 80 + 20}%`
                    : state === "done" ? `${[30, 60, 80, 50, 40, 70, 55, 35, 65, 75, 45, 60, 80, 60, 40, 55, 30, 70, 85, 50, 40, 65, 75, 55, 35, 60, 80, 50, 45, 70, 60, 40][i] ?? 40}%`
                    : "20%",
                  opacity: state === "idle" ? 0.3 : 1,
                }}
              />
            ))}
          </div>

          {state === "idle" && (
            <div className="text-center">
              <p className="text-[#8b8ba0] text-sm mb-4">Press the button to start recording your notes</p>
              <button
                onClick={startRecording}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center shadow-2xl shadow-[#6c63ff]/40 hover:shadow-[#6c63ff]/60 transition-shadow animate-pulse-glow"
              >
                <Mic className="w-8 h-8 text-white" />
              </button>
            </div>
          )}

          {state === "recording" && (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                <span className="text-red-400 font-mono text-lg font-bold">{fmt(seconds)}</span>
              </div>
              <button
                onClick={stopRecording}
                className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center hover:bg-red-500/30 transition-colors"
              >
                <Square className="w-6 h-6 text-red-400 fill-red-400" />
              </button>
              <p className="text-xs text-[#8b8ba0]">Click to stop recording</p>
            </div>
          )}

          {state === "processing" && (
            <div className="w-full max-w-sm space-y-3 text-center">
              <Wand2 className="w-8 h-8 text-[#6c63ff] mx-auto animate-spin" />
              <p className="text-sm font-semibold text-[#f0f0f5]">AI is structuring your notes...</p>
              <Progress value={progress} showLabel />
              <p className="text-xs text-[#8b8ba0]">Transcribing → Formatting → Generating PDF</p>
            </div>
          )}

          {state === "done" && (
            <div className="w-full max-w-md space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto">
                <FileText className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-sm font-semibold text-green-400">Recording complete! Connect an AI backend to generate a structured PDF.</p>
              <div className="bg-[#1e1e2e] rounded-xl p-4 text-left space-y-2">
                <p className="text-xs font-semibold text-[#8b8ba0] uppercase tracking-wide">Status</p>
                <p className="text-xs text-[#8b8ba0]">Audio captured · Awaiting AI transcription service</p>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-2.5 rounded-xl bg-[#1e1e2e] border border-[#2a2a3e] text-sm text-[#8b8ba0] hover:text-white flex items-center justify-center gap-2 transition-colors">
                  <Play className="w-4 h-4" /> Play Recording
                </button>
                <button className="flex-1 btn-gradient py-2.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
              <button onClick={() => setState("idle")} className="text-xs text-[#6c63ff] hover:underline">
                Record another note
              </button>
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { emoji: "🎙", title: "Speak naturally", desc: "AI understands natural speech, not just keywords" },
            { emoji: "📝", title: "Structure is optional", desc: "Just talk — AI adds headings, bullets, and formatting" },
            { emoji: "🌍", title: "Multilingual", desc: "Record in any of 50+ supported languages" },
          ].map((tip) => (
            <div key={tip.title} className="card p-4 text-center">
              <p className="text-2xl mb-2">{tip.emoji}</p>
              <p className="text-sm font-semibold text-[#f0f0f5] mb-1">{tip.title}</p>
              <p className="text-xs text-[#8b8ba0]">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
