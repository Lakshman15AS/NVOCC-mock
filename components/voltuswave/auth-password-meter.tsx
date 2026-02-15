"use client";

import { Check, X } from "lucide-react";

interface PasswordMeterProps {
  password: string;
}

function getStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}

const levels = [
  { label: "Weak", color: "#EF4444", width: "25%" },
  { label: "Medium", color: "#F59E0B", width: "50%" },
  { label: "Strong", color: "#22D3EE", width: "75%" },
  { label: "Very Strong", color: "#22C55E", width: "100%" },
];

const requirements = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "Uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Number", test: (p: string) => /[0-9]/.test(p) },
  { label: "Special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function PasswordStrengthMeter({ password }: PasswordMeterProps) {
  const strength = getStrength(password);
  const level = strength > 0 ? levels[strength - 1] : null;

  return (
    <div className="flex flex-col gap-2">
      {/* Animated bar */}
      <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "var(--input-border)" }}>
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: level ? level.width : "0%",
            background: level ? level.color : "transparent",
          }}
        />
      </div>

      {/* Strength label */}
      {level && (
        <span className="text-xs font-semibold" style={{ color: level.color }}>
          {level.label}
        </span>
      )}

      {/* Requirement indicators */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {requirements.map((req) => {
          const met = req.test(password);
          return (
            <div key={req.label} className="flex items-center gap-1.5">
              <div
                className="flex h-4 w-4 items-center justify-center rounded-full transition-all duration-300"
                style={{
                  background: met ? "#22C55E" : "transparent",
                  border: met ? "none" : "1.5px solid var(--input-border)",
                }}
              >
                {met ? (
                  <Check className="h-2.5 w-2.5 text-white" />
                ) : (
                  <X className="h-2.5 w-2.5" style={{ color: "var(--muted-foreground)" }} />
                )}
              </div>
              <span
                className="text-xs transition-colors duration-300"
                style={{ color: met ? "#22C55E" : "var(--muted-foreground)" }}
              >
                {req.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { getStrength };
