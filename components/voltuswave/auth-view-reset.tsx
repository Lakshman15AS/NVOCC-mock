"use client";

import { useState, useEffect } from "react";
import { AuthFloatingInput } from "./auth-floating-input";
import { PasswordStrengthMeter, getStrength } from "./auth-password-meter";
import { Check, Loader2, AlertTriangle, KeyRound } from "lucide-react";

interface ResetPasswordViewProps {
  onNavigate: (view: string) => void;
}

export function ResetPasswordView({ onNavigate }: ResetPasswordViewProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [expired, setExpired] = useState(false);
  const [showExpired, setShowExpired] = useState(false);

  function validate() {
    const errs: Record<string, string> = {};
    if (!password) errs.password = "Password is required";
    else if (getStrength(password) < 4) errs.password = "Password does not meet all requirements";
    if (!confirmPassword) errs.confirmPassword = "Please confirm your password";
    else if (confirmPassword !== password) errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  useEffect(() => {
    if (submitted) validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [password, confirmPassword]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => onNavigate("login"), 3000);
    }, 1500);
  }

  if (expired || showExpired) {
    return (
      <div className="flex flex-col items-center gap-5 w-full max-w-md mx-auto" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ background: "var(--warning-bg)", border: "2px solid var(--warning)" }}
        >
          <AlertTriangle className="h-8 w-8" style={{ color: "var(--warning)" }} />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
            Link Expired
          </h2>
          <p className="mt-1.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
            This reset link has expired. Please request a new one.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("forgot")}
          className="rounded-xl px-6 py-2.5 text-sm font-semibold transition-all"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            color: "var(--accent-foreground)",
            boxShadow: "0 4px 20px var(--glow-accent)",
          }}
        >
          Request New Link
        </button>
      </div>
    );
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
          Password Updated!
        </h2>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Redirecting to login...
        </p>
      </div>
    );
  }

  const passwordsMatch = confirmPassword.length > 0 && confirmPassword === password;

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl mb-6"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          boxShadow: "0 0 30px var(--glow-accent)",
          animation: "float-subtle 4s ease-in-out infinite, fade-in-up 0.4s ease-out both",
        }}
      >
        <KeyRound className="h-8 w-8" style={{ color: "var(--accent-foreground)" }} />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
        <div className="text-center" style={{ animation: "fade-in-up 0.4s ease-out 50ms both" }}>
          <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
            Set Your New Password
          </h2>
          <p className="mt-1.5 text-sm font-mono" style={{ color: "var(--muted-foreground)" }}>
            Resetting for sasi@voltuswave.com
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <AuthFloatingInput
            label="New Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.currentTarget.value)}
            error={submitted ? errors.password : undefined}
            animationDelay={100}
          />
          {password.length > 0 && <PasswordStrengthMeter password={password} />}
        </div>

        <AuthFloatingInput
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.currentTarget.value)}
          error={submitted ? errors.confirmPassword : undefined}
          success={passwordsMatch}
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
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Reset Password"}
        </button>

        {/* Demo: Toggle expired state */}
        <button
          type="button"
          onClick={() => setShowExpired(true)}
          className="text-xs font-medium text-center"
          style={{ color: "var(--muted-foreground)", opacity: 0.5, animation: "fade-in-up 0.4s ease-out 250ms both" }}
        >
          (Demo: Show expired link state)
        </button>
      </form>
    </div>
  );
}
