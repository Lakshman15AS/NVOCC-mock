"use client";

import { useState } from "react";
import { Loader2, Plus, Trash2, Download, Settings, ChevronRight } from "lucide-react";

function SpinnerIcon() {
  return <Loader2 className="h-4 w-4 animate-spin" />;
}

export function SectionButtons() {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  const toggleLoading = (key: string) => {
    setLoadingStates((p) => ({ ...p, [key]: true }));
    setTimeout(() => setLoadingStates((p) => ({ ...p, [key]: false })), 2000);
  };

  const baseStyles = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  const sizes = {
    sm: "h-8 px-3.5 text-xs",
    md: "h-10 px-5 text-sm",
    lg: "h-12 px-7 text-base",
  };

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Buttons</h2>

      {/* Primary */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Primary</h3>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((sz) => (
            <button
              key={sz}
              className={`${baseStyles} ${sizes[sz]} text-[var(--accent-foreground)] hover:scale-[1.02]`}
              style={{
                background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`,
                boxShadow: `0 4px 14px var(--glow-accent)`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 6px 24px var(--glow-accent)`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 4px 14px var(--glow-accent)`)}
            >
              Primary {sz.toUpperCase()}
            </button>
          ))}
          <button className={`${baseStyles} ${sizes.md}`} style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`, color: "var(--accent-foreground)" }} disabled>
            Disabled
          </button>
          <button
            className={`${baseStyles} ${sizes.md} text-[var(--accent-foreground)]`}
            style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`, minWidth: 120 }}
            onClick={() => toggleLoading("primary")}
          >
            {loadingStates.primary ? <SpinnerIcon /> : "Click to Load"}
          </button>
        </div>
      </div>

      {/* Secondary */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Secondary</h3>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((sz) => (
            <button
              key={sz}
              className={`${baseStyles} ${sizes[sz]} backdrop-blur-md hover:scale-[1.01]`}
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--glass-bg)")}
            >
              Secondary {sz.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Ghost */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Ghost</h3>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((sz) => (
            <button
              key={sz}
              className={`${baseStyles} ${sizes[sz]} group relative`}
              style={{ color: "var(--accent)", background: "transparent" }}
            >
              <span className="relative">
                Ghost {sz.toUpperCase()}
                <span className="absolute bottom-0 left-0 h-[1.5px] w-0 transition-all duration-300 group-hover:w-full" style={{ background: "var(--accent)" }} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Danger */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Danger</h3>
        <div className="flex flex-wrap items-center gap-3">
          <button
            className={`${baseStyles} ${sizes.md} hover:scale-[1.02]`}
            style={{ background: `linear-gradient(135deg, var(--destructive), var(--error))`, color: "#fff", boxShadow: `0 4px 14px var(--glow-danger)` }}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
          <button
            className={`${baseStyles} ${sizes.md}`}
            style={{ background: `linear-gradient(135deg, var(--destructive), var(--error))`, color: "#fff" }}
            onClick={() => toggleLoading("danger")}
          >
            {loadingStates.danger ? <SpinnerIcon /> : "Danger Loading"}
          </button>
        </div>
      </div>

      {/* CTA */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>CTA</h3>
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((sz) => (
            <button
              key={sz}
              className={`${baseStyles} ${sizes[sz]} hover:scale-[1.03] active:scale-[0.98]`}
              style={{
                background: `linear-gradient(135deg, var(--cta), var(--cta-dark))`,
                color: "var(--cta-foreground)",
                boxShadow: `0 4px 18px var(--glow-cta)`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 8px 28px var(--glow-cta)`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = `0 4px 18px var(--glow-cta)`)}
            >
              Get Quote <ChevronRight className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Icon Buttons */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Icon Buttons</h3>
        <div className="flex flex-wrap items-center gap-3">
          {[
            { icon: <Plus className="h-4 w-4" />, label: "Add" },
            { icon: <Download className="h-4 w-4" />, label: "Download" },
            { icon: <Settings className="h-4 w-4" />, label: "Settings" },
            { icon: <Trash2 className="h-4 w-4" />, label: "Delete" },
          ].map((btn) => (
            <button
              key={btn.label}
              aria-label={btn.label}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}
            >
              {btn.icon}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
