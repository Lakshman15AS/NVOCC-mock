"use client";

import { useState, useEffect, useRef } from "react";
import { AuthFloatingInput } from "./auth-floating-input";
import { PasswordStrengthMeter, getStrength } from "./auth-password-meter";
import { Check, ChevronDown, Loader2, X } from "lucide-react";

interface RegisterViewProps {
  onNavigate: (view: string) => void;
}

const countryCodes = [
  { flag: "\uD83C\uDDEE\uD83C\uDDF3", code: "+91", name: "India" },
  { flag: "\uD83C\uDDFA\uD83C\uDDF8", code: "+1", name: "United States" },
  { flag: "\uD83C\uDDE6\uD83C\uDDEA", code: "+971", name: "UAE" },
  { flag: "\uD83C\uDDEC\uD83C\uDDE7", code: "+44", name: "United Kingdom" },
  { flag: "\uD83C\uDDE8\uD83C\uDDF3", code: "+86", name: "China" },
  { flag: "\uD83C\uDDF8\uD83C\uDDEC", code: "+65", name: "Singapore" },
];

export function RegisterView({ onNavigate }: RegisterViewProps) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirmPassword: "",
  });
  const [selectedCode, setSelectedCode] = useState(countryCodes[0]);
  const [codeOpen, setCodeOpen] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (codeRef.current && !codeRef.current.contains(e.target as Node)) setCodeOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function update(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email format";
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    else if (form.phone.replace(/\D/g, "").length < 7) errs.phone = "Invalid phone number";
    if (!form.company.trim()) errs.company = "Company name is required";
    if (getStrength(form.password) < 4) errs.password = "Password does not meet all requirements";
    if (!form.password) errs.password = "Password is required";
    if (form.confirmPassword !== form.password) errs.confirmPassword = "Passwords do not match";
    if (!form.confirmPassword) errs.confirmPassword = "Please confirm your password";
    if (!termsAccepted) errs.terms = "You must accept the terms";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  useEffect(() => {
    if (submitted) validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form, termsAccepted]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1800);
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-8" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full"
          style={{ background: "var(--success-bg)", border: "2px solid var(--success)" }}
        >
          <Check className="h-8 w-8" style={{ color: "var(--success)" }} />
        </div>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
          Account Created!
        </h2>
        <p className="text-sm text-center" style={{ color: "var(--muted-foreground)" }}>
          Check your email for a verification code.
        </p>
        <button
          type="button"
          onClick={() => onNavigate("verify")}
          className="mt-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            color: "var(--accent-foreground)",
            boxShadow: "0 4px 20px var(--glow-accent)",
          }}
        >
          Verify Email
        </button>
      </div>
    );
  }

  const passwordsMatch = form.confirmPassword.length > 0 && form.confirmPassword === form.password;
  const passwordsMismatch = form.confirmPassword.length > 0 && form.confirmPassword !== form.password;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <div style={{ animation: "fade-in-up 0.4s ease-out 50ms both" }}>
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
          Create Account
        </h2>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Start managing your shipments in minutes
        </p>
      </div>

      <AuthFloatingInput
        label="Full Name"
        value={form.fullName}
        onChange={(e) => update("fullName", e.currentTarget.value)}
        error={submitted ? errors.fullName : undefined}
        animationDelay={100}
      />

      <AuthFloatingInput
        label="Email Address"
        type="email"
        value={form.email}
        onChange={(e) => update("email", e.currentTarget.value)}
        error={submitted ? errors.email : undefined}
        animationDelay={150}
      />

      {/* Phone with country code */}
      <div
        className={`flex flex-col gap-1 ${submitted && errors.phone ? "animate-shake" : ""}`}
        style={{ animation: "fade-in-up 0.4s ease-out 200ms both" }}
      >
        <div className="relative flex h-13 items-center rounded-xl overflow-hidden" style={{ background: "var(--input)", border: `1.5px solid ${submitted && errors.phone ? "var(--error)" : "var(--input-border)"}` }}>
          <div ref={codeRef} className="relative">
            <button
              type="button"
              className="flex h-full items-center gap-1 px-3 text-sm"
              style={{ borderRight: "1px solid var(--input-border)", color: "var(--foreground)" }}
              onClick={() => setCodeOpen(!codeOpen)}
            >
              <span>{selectedCode.flag}</span>
              <span className="text-xs font-mono">{selectedCode.code}</span>
              <ChevronDown className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
            </button>
            {codeOpen && (
              <div className="absolute top-full left-0 z-30 mt-1 w-56 overflow-hidden rounded-xl py-1 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}>
                {countryCodes.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors"
                    style={{ color: "var(--popover-foreground)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    onClick={() => { setSelectedCode(c); setCodeOpen(false); }}
                  >
                    <span>{c.flag}</span>
                    <span className="font-mono text-xs">{c.code}</span>
                    <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <input
            value={form.phone}
            onChange={(e) => update("phone", e.currentTarget.value.replace(/[^0-9\s]/g, ""))}
            className="h-full flex-1 bg-transparent px-3 text-sm outline-none"
            style={{ color: "var(--foreground)" }}
            placeholder="98765 43210"
          />
        </div>
        {submitted && errors.phone && (
          <span className="text-xs font-medium" style={{ color: "var(--error)", animation: "fade-in-up 0.2s ease-out both" }}>
            {errors.phone}
          </span>
        )}
      </div>

      <AuthFloatingInput
        label="Company Name"
        value={form.company}
        onChange={(e) => update("company", e.currentTarget.value)}
        error={submitted ? errors.company : undefined}
        animationDelay={250}
      />

      {/* Password with strength meter */}
      <div className="flex flex-col gap-2">
        <AuthFloatingInput
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => update("password", e.currentTarget.value)}
          error={submitted ? errors.password : undefined}
          animationDelay={300}
        />
        {form.password.length > 0 && <PasswordStrengthMeter password={form.password} />}
      </div>

      {/* Confirm password */}
      <div className="relative" style={{ animation: "fade-in-up 0.4s ease-out 350ms both" }}>
        <AuthFloatingInput
          label="Confirm Password"
          type="password"
          value={form.confirmPassword}
          onChange={(e) => update("confirmPassword", e.currentTarget.value)}
          error={submitted ? errors.confirmPassword : undefined}
          success={passwordsMatch}
        />
        {passwordsMismatch && !errors.confirmPassword && (
          <div className="absolute right-3 top-4 flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "var(--error)" }}>
            <X className="h-3 w-3 text-white" />
          </div>
        )}
      </div>

      {/* Terms checkbox */}
      <div style={{ animation: "fade-in-up 0.4s ease-out 400ms both" }}>
        <label className="flex items-start gap-3 cursor-pointer group">
          <button
            type="button"
            onClick={() => setTermsAccepted(!termsAccepted)}
            className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-all duration-200"
            style={{
              background: termsAccepted ? "var(--accent)" : "var(--input)",
              border: `1.5px solid ${termsAccepted ? "var(--accent)" : submitted && errors.terms ? "var(--error)" : "var(--input-border)"}`,
              boxShadow: termsAccepted ? "0 0 8px var(--glow-accent)" : "none",
            }}
          >
            {termsAccepted && (
              <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M2 6l3 3 5-5" style={{ strokeDasharray: 24, animation: "check-draw 0.3s ease-out forwards" }} />
              </svg>
            )}
          </button>
          <span className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {"I agree to the "}
            <span className="font-medium" style={{ color: "var(--accent)" }}>Terms of Service</span>
            {" and "}
            <span className="font-medium" style={{ color: "var(--accent)" }}>Privacy Policy</span>
          </span>
        </label>
        {submitted && errors.terms && (
          <span className="text-xs font-medium mt-1 block" style={{ color: "var(--error)" }}>{errors.terms}</span>
        )}
      </div>

      {/* CTA */}
      <button
        type="submit"
        disabled={loading}
        className="relative flex h-12 items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300"
        style={{
          background: loading ? "var(--muted)" : "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          color: loading ? "var(--muted-foreground)" : "var(--accent-foreground)",
          boxShadow: loading ? "none" : "0 4px 20px var(--glow-accent)",
          animation: "fade-in-up 0.4s ease-out 450ms both",
        }}
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Account"}
      </button>

      <p
        className="text-center text-sm"
        style={{ color: "var(--muted-foreground)", animation: "fade-in-up 0.4s ease-out 500ms both" }}
      >
        {"Already have an account? "}
        <button type="button" onClick={() => onNavigate("login")} className="font-semibold" style={{ color: "var(--accent)" }}>
          Log In
        </button>
      </p>
    </form>
  );
}
