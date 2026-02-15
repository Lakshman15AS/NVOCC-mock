"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Check, Loader2, Mail, ArrowLeft } from "lucide-react";

interface VerifyViewProps {
  onNavigate: (view: string) => void;
}

export function VerifyEmailView({ onNavigate }: VerifyViewProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [shaking, setShaking] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const submitCode = useCallback((code: string) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (code === "123456") {
        setSuccess(true);
      } else {
        setShaking(true);
        setError("Invalid code. Try again.");
        setDigits(["", "", "", "", "", ""]);
        setTimeout(() => {
          setShaking(false);
          inputRefs.current[0]?.focus();
        }, 500);
      }
      setLoading(false);
    }, 1200);
  }, []);

  function handleChange(index: number, value: string) {
    if (loading) return;
    const digit = value.replace(/\D/g, "").slice(-1);
    const newDigits = [...digits];
    newDigits[index] = digit;
    setDigits(newDigits);
    setError("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit on last digit
    if (digit && index === 5) {
      const code = newDigits.join("");
      if (code.length === 6) {
        submitCode(code);
      }
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newDigits = [...digits];
    for (let i = 0; i < text.length; i++) {
      newDigits[i] = text[i];
    }
    setDigits(newDigits);
    if (text.length === 6) {
      submitCode(text);
    } else {
      inputRefs.current[Math.min(text.length, 5)]?.focus();
    }
  }

  function handleVerify() {
    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter all 6 digits");
      return;
    }
    submitCode(code);
  }

  function handleResend() {
    if (resendTimer > 0) return;
    setResendTimer(60);
    setDigits(["", "", "", "", "", ""]);
    setError("");
    inputRefs.current[0]?.focus();
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "var(--success-bg)", border: "2px solid var(--success)" }}
        >
          <Check className="h-8 w-8" style={{ color: "var(--success)" }} />
        </div>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
          Email Verified!
        </h2>
        <p className="text-sm text-center" style={{ color: "var(--muted-foreground)" }}>
          Your account is now active. You can log in.
        </p>
        <button
          type="button"
          onClick={() => onNavigate("login")}
          className="mt-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            color: "var(--accent-foreground)",
            boxShadow: "0 4px 20px var(--glow-accent)",
          }}
        >
          Go to Login
        </button>
      </div>
    );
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

      {/* Mail icon */}
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl mb-6"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          boxShadow: "0 0 30px var(--glow-accent)",
          animation: "float-subtle 4s ease-in-out infinite, fade-in-up 0.4s ease-out 50ms both",
        }}
      >
        <Mail className="h-8 w-8" style={{ color: "var(--accent-foreground)" }} />
      </div>

      <div className="text-center mb-8" style={{ animation: "fade-in-up 0.4s ease-out 100ms both" }}>
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
          Verify Your Email
        </h2>
        <p className="mt-1.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
          We sent a 6-digit code to{" "}
          <span className="font-mono font-medium" style={{ color: "var(--foreground)" }}>
            sasi@voltuswave.com
          </span>
        </p>
      </div>

      {/* 6 Digit inputs */}
      <div
        className={`flex items-center gap-3 mb-6 ${shaking ? "animate-shake" : ""}`}
        style={{ animation: "fade-in-up 0.4s ease-out 150ms both" }}
      >
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={i === 0 ? handlePaste : undefined}
            className={`h-14 w-12 rounded-xl text-center text-xl font-mono font-bold outline-none transition-all duration-200 ${digit ? "animate-digit-pop" : ""}`}
            style={{
              background: "var(--input)",
              border: `2px solid ${error ? "var(--error)" : digit ? "var(--accent)" : "var(--input-border)"}`,
              color: "var(--foreground)",
              boxShadow: digit ? "0 0 0 3px var(--glow-accent)" : "none",
              caretColor: "var(--accent)",
            }}
            disabled={loading}
            aria-label={`Digit ${i + 1}`}
          />
        ))}
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm font-medium mb-4" style={{ color: "var(--error)", animation: "fade-in-up 0.2s ease-out both" }}>
          {error}
        </p>
      )}

      {/* Verify button */}
      <button
        type="button"
        onClick={handleVerify}
        disabled={loading}
        className="w-full flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 mb-4"
        style={{
          background: loading ? "var(--muted)" : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          color: loading ? "var(--muted-foreground)" : "var(--accent-foreground)",
          boxShadow: loading ? "none" : "0 4px 20px var(--glow-accent)",
          animation: "fade-in-up 0.4s ease-out 200ms both",
        }}
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify"}
      </button>

      {/* Resend */}
      <p
        className="text-sm text-center"
        style={{ color: "var(--muted-foreground)", animation: "fade-in-up 0.4s ease-out 250ms both" }}
      >
        {"Didn't receive the code? "}
        <button
          type="button"
          onClick={handleResend}
          disabled={resendTimer > 0}
          className="font-semibold transition-colors"
          style={{
            color: resendTimer > 0 ? "var(--muted-foreground)" : "var(--accent)",
            cursor: resendTimer > 0 ? "not-allowed" : "pointer",
          }}
        >
          {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend Code"}
        </button>
      </p>

      {/* Demo hint */}
      <p className="mt-3 text-[11px] font-mono text-center" style={{ color: "var(--muted-foreground)", opacity: 0.5 }}>
        {"Demo code: 123456"}
      </p>
    </div>
  );
}
