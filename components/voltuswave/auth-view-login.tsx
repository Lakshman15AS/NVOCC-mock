"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthFloatingInput } from "./auth-floating-input";
import { AlertTriangle, Check, Loader2, Lock } from "lucide-react";

interface LoginViewProps {
  onNavigate: (view: string) => void;
}

export function LoginView({ onNavigate }: LoginViewProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"customer" | "admin">("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [locked, setLocked] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(0);

  // Lockout countdown
  useEffect(() => {
    if (!locked) return;
    if (lockSeconds <= 0) { setLocked(false); return; }
    const t = setTimeout(() => setLockSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [locked, lockSeconds]);

  function validate() {
    const errs: typeof errors = {};
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email format";
    if (!password.trim()) errs.password = "Password is required";
    else if (password.length < 8) errs.password = "Minimum 8 characters";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setShowError(false);

    if (locked) return;
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      if (email === "sasi@voltuswave.com" && password === "Password123!") {
        setSuccess(true);
        setLoading(false);
        // Redirect based on mode after success animation
        setTimeout(() => {
          if (mode === "admin") {
            router.push("/admin");
          } else {
            router.push("/dashboard");
          }
        }, 1500);
      } else {
        setLoading(false);
        setShowError(true);
        // Simulate lockout on 3rd failed attempt
        if (Math.random() > 0.5) {
          setLocked(true);
          setLockSeconds(900);
        }
      }
    }, 1500);
  }

  // Re-validate on change after first submit
  useEffect(() => {
    if (submitted) validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email, password]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-8" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "var(--success-bg)", border: "2px solid var(--success)" }}
        >
          <Check className="h-8 w-8" style={{ color: "var(--success)" }} />
        </div>
        <h2
          className="text-xl font-bold"
          style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}
        >
          Welcome back!
        </h2>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          {mode === "admin" ? "Redirecting to admin portal..." : "Redirecting to your dashboard..."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
      {/* Customer / Admin toggle */}
      <div
        className="flex h-10 rounded-xl p-1 self-start"
        style={{
          background: "var(--secondary)",
          border: "1px solid var(--border)",
          animation: "fade-in-up 0.4s ease-out 50ms both",
        }}
      >
        {(["customer", "admin"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className="relative flex items-center justify-center rounded-lg px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200"
            style={{
              background: mode === m ? "var(--accent)" : "transparent",
              color: mode === m ? "var(--accent-foreground)" : "var(--muted-foreground)",
              boxShadow: mode === m ? "0 0 12px var(--glow-accent)" : "none",
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <div style={{ animation: "fade-in-up 0.4s ease-out 100ms both" }}>
        <h2
          className="text-2xl font-bold tracking-tight"
          style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}
        >
          {mode === "admin" ? "Admin Portal" : "Welcome Back"}
        </h2>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          {mode === "admin"
            ? "Sign in to the operations dashboard"
            : "Sign in to manage your shipments"}
        </p>
      </div>

      {/* Error banner */}
      {showError && !locked && (
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{
            background: "var(--error-bg)",
            border: "1px solid var(--error)",
            backdropFilter: "blur(8px)",
            animation: "fade-in-up 0.3s ease-out both",
          }}
        >
          <AlertTriangle className="h-4 w-4 shrink-0" style={{ color: "var(--error)" }} />
          <span className="text-sm font-medium" style={{ color: "var(--error-foreground)" }}>
            Invalid email or password
          </span>
        </div>
      )}

      {/* Lockout banner */}
      {locked && (
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{
            background: "var(--warning-bg)",
            border: "1px solid var(--warning)",
            backdropFilter: "blur(8px)",
            animation: "fade-in-up 0.3s ease-out both",
          }}
        >
          <Lock className="h-4 w-4 shrink-0" style={{ color: "var(--warning)" }} />
          <span className="text-sm font-medium" style={{ color: "var(--warning-foreground)" }}>
            Account locked. Try again in {formatTime(lockSeconds)}
          </span>
        </div>
      )}

      <AuthFloatingInput
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.currentTarget.value)}
        error={submitted ? errors.email : undefined}
        animationDelay={150}
      />

      <div className="flex flex-col gap-1">
        <AuthFloatingInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          error={submitted ? errors.password : undefined}
          animationDelay={200}
        />
        <div className="flex justify-end" style={{ animation: "fade-in-up 0.4s ease-out 250ms both" }}>
          <button
            type="button"
            onClick={() => onNavigate("forgot")}
            className="relative text-xs font-medium transition-colors duration-200 group"
            style={{ color: "var(--accent)" }}
          >
            Forgot Password?
            <span
              className="absolute bottom-0 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
              style={{ background: "var(--accent)" }}
            />
          </button>
        </div>
      </div>

      {/* CTA */}
      <button
        type="submit"
        disabled={loading || locked}
        className="relative flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 overflow-hidden"
        style={{
          background: loading || locked
            ? "var(--muted)"
            : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          color: loading || locked ? "var(--muted-foreground)" : "var(--accent-foreground)",
          boxShadow: loading || locked ? "none" : "0 4px 20px var(--glow-accent)",
          cursor: locked ? "not-allowed" : "pointer",
          animation: "fade-in-up 0.4s ease-out 300ms both",
        }}
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          "Log In"
        )}
      </button>

      {/* Demo hint */}
      <p
        className="text-center text-[11px] font-mono"
        style={{
          color: "var(--muted-foreground)",
          opacity: 0.6,
          animation: "fade-in-up 0.4s ease-out 350ms both",
        }}
      >
        {"Demo: sasi@voltuswave.com / Password123!"}
      </p>

      {/* Divider */}
      <div
        className="flex items-center gap-4"
        style={{ animation: "fade-in-up 0.4s ease-out 400ms both" }}
      >
        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
        <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>or</span>
        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
      </div>

      {/* Register link */}
      <p
        className="text-center text-sm"
        style={{
          color: "var(--muted-foreground)",
          animation: "fade-in-up 0.4s ease-out 450ms both",
        }}
      >
        {"Don't have an account? "}
        <button
          type="button"
          onClick={() => onNavigate("register")}
          className="font-semibold transition-colors duration-200"
          style={{ color: "var(--accent)" }}
        >
          {"Create an account \u2192"}
        </button>
      </p>
    </form>
  );
}
