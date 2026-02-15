"use client";

import { useState, useRef, useEffect } from "react";
import {
  X,
  ArrowRight,
  ChevronDown,
  Loader2,
  Ship,
  Package,
} from "lucide-react";
import { getPortByCode, CONTAINER_TYPES, type Rate, type Port } from "@/lib/rate-data";

const countryCodes = [
  { flag: "\uD83C\uDDEE\uD83C\uDDF3", code: "+91", name: "India" },
  { flag: "\uD83C\uDDFA\uD83C\uDDF8", code: "+1", name: "USA" },
  { flag: "\uD83C\uDDE6\uD83C\uDDEA", code: "+971", name: "UAE" },
  { flag: "\uD83C\uDDEC\uD83C\uDDE7", code: "+44", name: "UK" },
  { flag: "\uD83C\uDDE8\uD83C\uDDF3", code: "+86", name: "China" },
];

interface RFQModalProps {
  open: boolean;
  onClose: () => void;
  origin: Port;
  destination: Port;
  rate: Rate | null;
  filters: {
    containerType: string;
    commodity: string;
    weight: number;
    containers: number;
    hazmat: boolean;
  };
  onSubmit: (rfqId: string, formData: FormData) => void;
}

interface FormData {
  name: string;
  phone: string;
  phoneCode: string;
  email: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function RFQModal({ open, onClose, origin, destination, rate, filters, onSubmit }: RFQModalProps) {
  const [mode, setMode] = useState<"guest" | "signin">("guest");
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    phoneCode: "+91",
    email: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [shakeField, setShakeField] = useState<string | null>(null);
  const [codeOpen, setCodeOpen] = useState(false);
  const codeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (codeRef.current && !codeRef.current.contains(e.target as Node)) setCodeOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // Lock body scroll when modal open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const containerLabel =
    filters.containerType === "ALL"
      ? "All Types"
      : CONTAINER_TYPES.find((c) => c.code === filters.containerType)?.label ?? filters.containerType;

  function validate(field?: string): FormErrors {
    const e: FormErrors = {};
    if (!field || field === "name") {
      if (form.name.trim().length < 2) e.name = "Full name is required (min 2 characters)";
    }
    if (!field || field === "phone") {
      if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Valid phone number required (10+ digits)";
    }
    if (!field || field === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email address required";
    }
    return e;
  }

  function handleBlur(field: string) {
    setTouched((t) => ({ ...t, [field]: true }));
    const fieldErrors = validate(field);
    setErrors((prev) => ({ ...prev, ...fieldErrors }));
  }

  function triggerShake(field: string) {
    setShakeField(field);
    setTimeout(() => setShakeField(null), 400);
  }

  function handleSubmit() {
    const allErrors = validate();
    setErrors(allErrors);
    setTouched({ name: true, phone: true, email: true });

    if (Object.keys(allErrors).length > 0) {
      const first = Object.keys(allErrors)[0];
      triggerShake(first);
      return;
    }

    setSubmitting(true);
    const rfqId = `RFQ-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setTimeout(() => {
      setSubmitting(false);
      onSubmit(rfqId, form);
    }, 1500);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      style={{ background: "var(--surface-overlay)", backdropFilter: "blur(8px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{
          background: "var(--card)",
          backdropFilter: "blur(20px)",
          border: "1px solid var(--card-border)",
          borderTop: "3px solid var(--accent)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.25)",
          animation: "modal-enter 0.25s cubic-bezier(0.22,1,0.36,1) forwards",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <h2
            className="text-lg font-bold"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            Request Exact Quote
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pb-6">
          {/* Summary ticket */}
          <div
            className="mb-6 rounded-xl p-4"
            style={{
              background: "var(--surface-selected)",
              border: "1px dashed var(--accent)",
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                <Ship className="h-4 w-4" style={{ color: "var(--accent)" }} />
                {origin.name}
                <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>{origin.code}</span>
              </div>
              <ArrowRight className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                {destination.name}
                <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>{destination.code}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{ background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" }}
              >
                <Package className="h-3 w-3" /> {containerLabel}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{ background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" }}
              >
                {filters.containers}x container{filters.containers > 1 ? "s" : ""}
              </span>
              {filters.weight > 0 && (
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-medium font-mono"
                  style={{ background: "var(--card)", color: "var(--foreground)", border: "1px solid var(--border)" }}
                >
                  {filters.weight} MT
                </span>
              )}
              {rate && (
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold font-mono"
                  style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
                >
                  ${rate.minRate.toLocaleString()}&ndash;${rate.maxRate.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Mode toggle */}
          <div
            className="relative mb-6 flex h-10 rounded-full p-1"
            style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
          >
            <div
              className="absolute top-1 h-8 w-[calc(50%-4px)] rounded-full transition-all duration-300"
              style={{
                background: "var(--accent)",
                boxShadow: "0 2px 8px var(--glow-accent)",
                left: mode === "guest" ? "4px" : "calc(50% + 0px)",
              }}
            />
            <button
              className="relative z-10 flex-1 rounded-full text-xs font-semibold transition-colors"
              style={{ color: mode === "guest" ? "var(--accent-foreground)" : "var(--muted-foreground)" }}
              onClick={() => setMode("guest")}
            >
              Continue as Guest
            </button>
            <button
              className="relative z-10 flex-1 rounded-full text-xs font-semibold transition-colors"
              style={{ color: mode === "signin" ? "var(--accent-foreground)" : "var(--muted-foreground)" }}
              onClick={() => setMode("signin")}
            >
              Sign In
            </button>
          </div>

          {mode === "signin" ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Sign in to auto-fill your details and track all your quotes.
              </p>
              <button
                className="rounded-xl px-6 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                  color: "var(--accent-foreground)",
                  boxShadow: "0 4px 16px var(--glow-accent)",
                }}
              >
                Go to Sign In
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Full Name */}
              <div className={`flex flex-col gap-1 ${shakeField === "name" ? "animate-shake" : ""}`}>
                <div className="relative">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    onBlur={() => handleBlur("name")}
                    placeholder=" "
                    className="peer h-13 w-full rounded-xl px-4 pt-5 pb-1.5 text-sm outline-none transition-all"
                    style={{
                      background: "var(--input)",
                      border: `1.5px solid ${touched.name && errors.name ? "var(--error)" : "var(--input-border)"}`,
                      color: "var(--foreground)",
                      boxShadow: touched.name && errors.name ? "0 0 0 3px var(--glow-danger)" : "none",
                    }}
                  />
                  <label
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm transition-all duration-200 peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-medium peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-medium"
                    style={{
                      color: touched.name && errors.name ? "var(--error)" : "var(--muted-foreground)",
                    }}
                  >
                    Full Name *
                  </label>
                </div>
                {touched.name && errors.name && (
                  <span className="text-xs animate-fade-up" style={{ color: "var(--error)", animation: "fade-up 0.2s ease-out" }}>
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className={`flex flex-col gap-1 ${shakeField === "phone" ? "animate-shake" : ""}`}>
                <div
                  className="relative flex h-13 items-center rounded-xl overflow-hidden"
                  style={{
                    background: "var(--input)",
                    border: `1.5px solid ${touched.phone && errors.phone ? "var(--error)" : "var(--input-border)"}`,
                    boxShadow: touched.phone && errors.phone ? "0 0 0 3px var(--glow-danger)" : "none",
                  }}
                  ref={codeRef}
                >
                  <button
                    className="flex h-full items-center gap-1 px-3 text-sm shrink-0"
                    style={{ borderRight: "1px solid var(--input-border)", color: "var(--foreground)" }}
                    onClick={() => setCodeOpen(!codeOpen)}
                    type="button"
                  >
                    <span>{countryCodes.find((c) => c.code === form.phoneCode)?.flag}</span>
                    <span className="text-xs font-mono">{form.phoneCode}</span>
                    <ChevronDown className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
                  </button>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, "") })}
                    onBlur={() => handleBlur("phone")}
                    placeholder="Phone Number *"
                    className="h-full flex-1 bg-transparent px-3 text-sm outline-none"
                    style={{ color: "var(--foreground)" }}
                  />
                  {codeOpen && (
                    <div
                      className="absolute top-full left-0 z-40 mt-1 w-52 overflow-hidden rounded-xl py-1"
                      style={{
                        background: "var(--popover)",
                        border: "1px solid var(--glass-border)",
                        boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
                      }}
                    >
                      {countryCodes.map((c) => (
                        <button
                          key={c.code}
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm transition-colors"
                          style={{ color: "var(--popover-foreground)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          onClick={() => {
                            setForm({ ...form, phoneCode: c.code });
                            setCodeOpen(false);
                          }}
                        >
                          <span>{c.flag}</span>
                          <span className="font-mono text-xs">{c.code}</span>
                          <span style={{ color: "var(--muted-foreground)" }}>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {touched.phone && errors.phone && (
                  <span className="text-xs" style={{ color: "var(--error)", animation: "fade-up 0.2s ease-out" }}>
                    {errors.phone}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className={`flex flex-col gap-1 ${shakeField === "email" ? "animate-shake" : ""}`}>
                <div className="relative">
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    onBlur={() => handleBlur("email")}
                    placeholder=" "
                    className="peer h-13 w-full rounded-xl px-4 pt-5 pb-1.5 text-sm outline-none transition-all"
                    style={{
                      background: "var(--input)",
                      border: `1.5px solid ${touched.email && errors.email ? "var(--error)" : "var(--input-border)"}`,
                      color: "var(--foreground)",
                      boxShadow: touched.email && errors.email ? "0 0 0 3px var(--glow-danger)" : "none",
                    }}
                  />
                  <label
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm transition-all duration-200 peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-medium peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-medium"
                    style={{
                      color: touched.email && errors.email ? "var(--error)" : "var(--muted-foreground)",
                    }}
                  >
                    Email Address *
                  </label>
                </div>
                {touched.email && errors.email && (
                  <span className="text-xs" style={{ color: "var(--error)", animation: "fade-up 0.2s ease-out" }}>
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1">
                <textarea
                  value={form.notes}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) setForm({ ...form, notes: e.target.value });
                  }}
                  placeholder="Additional notes (optional)"
                  rows={3}
                  className="w-full resize-none rounded-xl px-4 py-3 text-sm outline-none transition-all"
                  style={{
                    background: "var(--input)",
                    border: "1.5px solid var(--input-border)",
                    color: "var(--foreground)",
                  }}
                />
                <span
                  className="text-right text-[10px] font-mono"
                  style={{
                    color: form.notes.length > 450 ? "var(--warning)" : "var(--muted-foreground)",
                  }}
                >
                  {form.notes.length}/500
                </span>
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all hover:scale-[1.01] disabled:opacity-70 disabled:hover:scale-100"
                style={{
                  background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
                  color: "var(--cta-foreground)",
                  boxShadow: "0 4px 20px var(--glow-cta)",
                }}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Quote Request
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
