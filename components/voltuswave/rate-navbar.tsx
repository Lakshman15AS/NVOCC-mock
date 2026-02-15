"use client";

import { useState } from "react";
import { Ship, Menu, X } from "lucide-react";
import { useTheme, type Theme } from "@/components/voltuswave/theme-provider";

const navLinks = [
  { label: "Rates", href: "#" },
  { label: "Tracking", href: "#" },
  { label: "Services", href: "#" },
  { label: "About", href: "#" },
];

export function RateNavbar({ onSignUp }: { onSignUp?: () => void }) {
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const themes: { key: Theme; label: string; color: string }[] = [
    { key: "light", label: "Light", color: "#FAFAF7" },
    { key: "dark", label: "Dark", color: "#0C1222" },
    { key: "ocean", label: "Ocean", color: "#051B2C" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-3 md:px-8"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(20px) saturate(1.8)",
        borderBottom: "1px solid var(--glass-border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            boxShadow: "0 0 16px var(--glow-accent)",
          }}
        >
          <Ship className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
        </div>
        <span
          className="text-xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          Voltus<span style={{ color: "var(--accent)" }}>wave</span>
        </span>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group relative text-sm font-medium transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
          >
            {link.label}
            <span
              className="absolute -bottom-1 left-0 h-[2px] w-full scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
              style={{ background: "var(--accent)", transformOrigin: "left" }}
            />
          </a>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <div
          className="hidden md:flex items-center gap-1 rounded-full px-1.5 py-1"
          style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
        >
          {themes.map((t) => (
            <button
              key={t.key}
              onClick={() => setTheme(t.key)}
              aria-label={`Switch to ${t.label} theme`}
              className="h-6 w-6 rounded-full transition-all duration-200"
              style={{
                background: t.color,
                border: theme === t.key ? "2px solid var(--accent)" : "2px solid transparent",
                boxShadow: theme === t.key ? "0 0 8px var(--glow-accent)" : "none",
                transform: theme === t.key ? "scale(1.15)" : "scale(1)",
              }}
            />
          ))}
        </div>

        {/* Sign Up CTA */}
        <button
          onClick={onSignUp}
          className="hidden md:flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 hover:scale-[1.02]"
          style={{
            background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
            color: "var(--cta-foreground)",
            boxShadow: "0 4px 20px var(--glow-cta)",
          }}
        >
          Sign Up
        </button>

        {/* Mobile hamburger */}
        <button
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg"
          style={{ color: "var(--foreground)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="absolute top-full left-0 right-0 flex flex-col gap-1 p-4 md:hidden"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--glass-border)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-3 text-sm font-medium transition-colors"
              style={{ color: "var(--foreground)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2 px-4 py-3">
            {themes.map((t) => (
              <button
                key={t.key}
                onClick={() => setTheme(t.key)}
                className="h-7 w-7 rounded-full"
                style={{
                  background: t.color,
                  border: theme === t.key ? "2px solid var(--accent)" : "2px solid var(--border)",
                }}
              />
            ))}
          </div>
          <button
            onClick={onSignUp}
            className="mx-4 mt-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            style={{
              background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
              color: "var(--cta-foreground)",
            }}
          >
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}
