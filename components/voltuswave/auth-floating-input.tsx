"use client";

import { useState, forwardRef, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FloatingInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  type?: string;
  error?: string;
  success?: boolean;
  animationDelay?: number;
}

export const AuthFloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  function AuthFloatingInput({ label, type = "text", error, success, animationDelay = 0, value, onChange, ...props }, ref) {
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;
    const hasValue = typeof value === "string" ? value.length > 0 : false;
    const active = focused || hasValue;

    return (
      <div
        className={`flex flex-col gap-1 ${error ? "animate-shake" : ""}`}
        style={{
          animation: `fade-in-up 0.4s ease-out ${animationDelay}ms both`,
        }}
      >
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="peer h-13 w-full rounded-xl px-4 pt-5 pb-1.5 text-sm outline-none transition-all duration-200"
            style={{
              background: "var(--input)",
              border: `1.5px solid ${error ? "var(--error)" : success ? "var(--success)" : focused ? "var(--accent)" : "var(--input-border)"}`,
              color: "var(--foreground)",
              boxShadow: focused && !error
                ? "0 0 0 3px var(--glow-accent)"
                : error
                  ? "0 0 0 3px var(--glow-danger)"
                  : "none",
              paddingRight: isPassword ? 48 : success ? 40 : 16,
            }}
            {...props}
          />
          <label
            className="pointer-events-none absolute left-4 transition-all duration-200"
            style={{
              top: active ? "8px" : "50%",
              transform: active ? "none" : "translateY(-50%)",
              fontSize: active ? "10px" : "14px",
              fontWeight: active ? 600 : 400,
              letterSpacing: active ? "0.02em" : "0",
              color: error
                ? "var(--error)"
                : focused
                  ? "var(--accent)"
                  : "var(--muted-foreground)",
            }}
          >
            {label}
          </label>

          {/* Password toggle */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 hover:opacity-80"
              style={{ color: "var(--muted-foreground)" }}
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}

          {/* Success check */}
          {success && !isPassword && (
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full"
              style={{ background: "var(--success)", color: "#fff" }}
            >
              <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 6l3 3 5-5" style={{ strokeDasharray: 24, animation: "check-draw 0.4s ease-out forwards" }} />
              </svg>
            </div>
          )}
        </div>

        {/* Error message with slide-in */}
        {error && (
          <span
            className="text-xs font-medium"
            style={{
              color: "var(--error)",
              animation: "fade-in-up 0.2s ease-out both",
            }}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);
