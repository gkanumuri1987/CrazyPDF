"use client";

import { signIn } from "next-auth/react";
import { useState, FormEvent } from "react";
import { Zap, Lock, Mail, User, Eye, EyeOff, ArrowRight, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleCredentials = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading("credentials");
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
      name: mode === "signup" ? name : undefined,
    });
    setLoading(null);
    if (res?.error) {
      setError("Invalid credentials. Please try again.");
    } else {
      router.push("/");
      router.refresh();
    }
  };

  const handleOAuth = (provider: "google" | "facebook") => {
    setLoading(provider);
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#6c63ff]/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#38bdf8]/8 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6c63ff] to-[#a78bfa] flex items-center justify-center shadow-2xl shadow-[#6c63ff]/40 mb-4">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#f0f0f5]">CrazyPDF</h1>
          <p className="text-[#8b8ba0] text-sm mt-1">AI-Powered PDF Suite</p>
        </div>

        {/* Card */}
        <div className="bg-[#13131a] border border-[#1e1e2e] rounded-2xl p-8 shadow-2xl">
          {/* Mode toggle */}
          <div className="flex bg-[#0a0a0f] rounded-xl p-1 mb-6">
            {(["signin", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                className={cn(
                  "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
                  mode === m
                    ? "bg-[#6c63ff] text-white shadow"
                    : "text-[#8b8ba0] hover:text-[#f0f0f5]"
                )}
              >
                {m === "signin" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-semibold text-[#f0f0f5] mb-1">
            {mode === "signin" ? "Welcome back" : "Get started for free"}
          </h2>
          <p className="text-sm text-[#8b8ba0] mb-6">
            {mode === "signin"
              ? "Sign in to access all your PDF tools and AI features."
              : "Create your account and get instant access to everything."}
          </p>

          {/* OAuth buttons */}
          <div className="space-y-3 mb-5">
            <button
              onClick={() => handleOAuth("google")}
              disabled={!!loading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-white hover:bg-gray-50 text-gray-800 font-medium rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === "google" ? (
                <span className="w-5 h-5 border-2 border-gray-400 border-t-gray-800 rounded-full animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              Continue with Google
            </button>
            <button
              onClick={() => handleOAuth("facebook")}
              disabled={!!loading}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-[#1877F2] hover:bg-[#1565d8] text-white font-medium rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === "facebook" ? (
                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <FacebookIcon />
              )}
              Continue with Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-[#1e1e2e]" />
            <span className="text-xs text-[#8b8ba0]">or continue with email</span>
            <div className="flex-1 h-px bg-[#1e1e2e]" />
          </div>

          {/* Credentials form */}
          <form onSubmit={handleCredentials} className="space-y-4">
            {mode === "signup" && (
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#f0f0f5] placeholder:text-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50 focus:ring-1 focus:ring-[#6c63ff]/30 transition"
                />
              </div>
            )}
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#f0f0f5] placeholder:text-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50 focus:ring-1 focus:ring-[#6c63ff]/30 transition"
              />
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8b8ba0]" />
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password (min. 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl py-2.5 pl-10 pr-10 text-sm text-[#f0f0f5] placeholder:text-[#8b8ba0] focus:outline-none focus:border-[#6c63ff]/50 focus:ring-1 focus:ring-[#6c63ff]/30 transition"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8b8ba0] hover:text-[#f0f0f5] transition"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-400 flex items-center gap-1.5 bg-red-400/5 border border-red-400/20 rounded-lg px-3 py-2">
                <span className="w-1 h-1 rounded-full bg-red-400 flex-shrink-0" />
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!!loading}
              className="btn-gradient w-full py-2.5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading === "credentials" ? (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {mode === "signin" ? "Sign In" : "Create Account"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Privacy assurance */}
        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-[#8b8ba0]">
          <Shield className="w-3.5 h-3.5 text-green-400" />
          <span>Your files are processed in-memory and <strong className="text-[#f0f0f5]">never stored</strong> on our servers</span>
        </div>

        <p className="text-center text-xs text-[#8b8ba0] mt-3">
          By continuing you agree to our{" "}
          <span className="text-[#6c63ff] cursor-pointer hover:underline">Terms of Service</span> and{" "}
          <span className="text-[#6c63ff] cursor-pointer hover:underline">Privacy Policy</span>
        </p>
      </div>
    </div>
  );
}
