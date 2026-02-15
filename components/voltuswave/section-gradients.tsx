"use client";

import { ChevronRight } from "lucide-react";

export function SectionGradients() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Gradients & Textures</h2>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Hero Gradient Meshes</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {/* Gradient 1: Accent mesh */}
          <div
            className="noise-overlay relative h-40 overflow-hidden rounded-2xl"
            style={{
              background: `radial-gradient(ellipse at 20% 50%, var(--accent) 0%, transparent 50%),
                           radial-gradient(ellipse at 80% 20%, var(--accent-light) 0%, transparent 40%),
                           radial-gradient(ellipse at 60% 80%, var(--accent-dark) 0%, transparent 50%),
                           var(--background)`,
            }}
          >
            <div className="relative z-10 flex h-full items-center justify-center">
              <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Accent Mesh</span>
            </div>
          </div>
          {/* Gradient 2: CTA mesh */}
          <div
            className="noise-overlay relative h-40 overflow-hidden rounded-2xl"
            style={{
              background: `radial-gradient(ellipse at 30% 30%, var(--cta) 0%, transparent 45%),
                           radial-gradient(ellipse at 70% 70%, var(--cta-light) 0%, transparent 40%),
                           radial-gradient(ellipse at 50% 10%, var(--accent) 0%, transparent 35%),
                           var(--background)`,
            }}
          >
            <div className="relative z-10 flex h-full items-center justify-center">
              <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Warm Mesh</span>
            </div>
          </div>
          {/* Gradient 3: Deep */}
          <div
            className="noise-overlay relative h-40 overflow-hidden rounded-2xl"
            style={{
              background: `radial-gradient(ellipse at 10% 90%, var(--accent-dark) 0%, transparent 50%),
                           radial-gradient(ellipse at 90% 10%, var(--accent) 0%, transparent 40%),
                           radial-gradient(ellipse at 50% 50%, var(--secondary) 0%, transparent 60%),
                           var(--background)`,
            }}
          >
            <div className="relative z-10 flex h-full items-center justify-center">
              <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>Deep Mesh</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Glass Morphism Card</h3>
        <div
          className="relative h-48 overflow-hidden rounded-2xl p-1"
          style={{
            background: `radial-gradient(ellipse at 30% 30%, var(--accent) 0%, transparent 50%),
                         radial-gradient(ellipse at 70% 70%, var(--cta) 0%, transparent 45%),
                         var(--secondary)`,
          }}
        >
          <div
            className="noise-overlay relative flex h-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl backdrop-blur-xl"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}
          >
            <span className="relative z-10 text-sm font-semibold" style={{ color: "var(--foreground)" }}>Glass Morphism Panel</span>
            <span className="relative z-10 text-xs" style={{ color: "var(--muted-foreground)" }}>
              Frosted glass over gradient background
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Accent Glow Button</h3>
        <button
          className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all hover:scale-[1.03]"
          style={{
            background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`,
            color: "var(--accent-foreground)",
            boxShadow: `0 0 30px var(--glow-accent), 0 0 60px var(--glow-accent)`,
          }}
        >
          Glowing CTA <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Noise Texture Overlay</h3>
        <div
          className="noise-overlay relative h-32 overflow-hidden rounded-2xl"
          style={{ background: "var(--secondary)" }}
        >
          <div className="relative z-10 flex h-full items-center justify-center">
            <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Subtle grain texture at {`var(--noise-opacity)`} opacity
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
