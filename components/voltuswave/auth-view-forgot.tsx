"use client";

import { useState, useEffect } from "react";
import { AuthFloatingInput } from "./auth-floating-input";
import { Lock, Check, Loader2, ArrowLeft } from "lucide-react";

interface ForgotPasswordViewProps {
  onNavigate: (view: string) => void;
}

export function ForgotPasswordView({ onNavigate }: ForgotPasswordViewProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!email.trim()) { setError("Email is required"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Invalid email format"); return; }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setResendTimer(60);
    }, 1500);
  }

  useEffect(() => {
    if (submitted) {
      if (!email.trim()) setError("Email is required");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setError("Invalid email format");
      else setError("");
    }
  }, [email, submitted]);

  function handleResend() {
    if (resendTimer > 0) return;
    setResendTimer(60);
  }

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      {/* Back button */}
      <button
        type="button"
        onClick={() => onNavigate("login")}
        className="self-start flex items-center gap-1.5 mb-6 text-sm font-medium transition-colors"
        style={{ color: "var(--muted-foreground)", animation: "fade-in-up 0.4s ease-out both" }}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Login
      </button>

      {/* Lock icon */}
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl mb-6 animate-float"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          boxShadow: "0 0 30px var(--glow-accent)",
          animation: "float-subtle 4s ease-in-out infinite, fade-in-up 0.4s ease-out 50ms both",
        }}
      >
        <Lock className="h-8 w-8" style={{ color: "var(--accent-foreground)" }} />
      </div>

      {!success ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
          <div className="text-center" style={{ animation: "fade-in-up 0.4s ease-out 100ms both" }}>
            <h2
              className="text-2xl font-bold tracking-tight"
              style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}
            >
              Forgot Password?
            </h2>
            <p className="mt-1.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
              {"Enter your email and we'll send you a reset link"}
            </p>
          </div>

          <AuthFloatingInput
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
            error={submitted ? error : undefined}
            animationDelay={150}
          />

          <button
            type="submit"
            disabled={loading}
            className="relative flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: loading ? "var(--muted)" : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: loading ? "var(--muted-foreground)" : "var(--accent-foreground)",
              boxShadow: loading ? "none" : "0 4px 20px var(--glow-accent)",
              animation: "fade-in-up 0.4s ease-out 200ms both",
            }}
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Send Reset Link"}
          </button>
        </form>
      ) : (
        <div className="flex flex-col items-center gap-4 w-full" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full"
            style={{ background: "var(--success-bg)", border: "2px solid var(--success)" }}
          >
            <Check className="h-7 w-7" style={{ color: "var(--success)" }} />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
              Check Your Email
            </h3>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
              If an account exists, a reset link has been sent.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResend}
            disabled={resendTimer > 0}
            className="mt-2 text-sm font-semibold transition-colors"
            style={{
              color: resendTimer > 0 ? "var(--muted-foreground)" : "var(--accent)",
              cursor: resendTimer > 0 ? "not-allowed" : "pointer",
            }}
          >
            {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend Link"}
          </button>

          <button
            type="button"
            onClick={() => onNavigate("reset")}
            className="mt-1 text-xs font-medium"
            style={{ color: "var(--muted-foreground)" }}
          >
            {"(Demo: Go to Reset Password \u2192)"}
          </button>
        </div>
      )}
    </div>
  );
}
