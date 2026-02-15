"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export function SectionModal() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => { setClosing(false); setOpen(false); }, 150);
  };

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Modal</h2>
      <button
        className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all hover:scale-[1.02]"
        style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`, color: "var(--accent-foreground)", boxShadow: `0 4px 14px var(--glow-accent)` }}
        onClick={() => setOpen(true)}
      >
        Open Modal
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "var(--surface-overlay)", backdropFilter: "blur(8px)" }}
          onClick={handleClose}
        >
          <div
            className={`relative w-full max-w-md overflow-hidden rounded-2xl p-0 ${closing ? "animate-modal-exit" : "animate-modal-enter"}`}
            style={{ background: "var(--card)", border: "1px solid var(--card-border)", borderTop: "2px solid var(--accent)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <h3 className="text-lg font-semibold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
                Confirm Booking
              </h3>
              <button
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
                style={{ color: "var(--muted-foreground)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* Body */}
            <div className="px-6 pb-4 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              <p>You are about to confirm a booking for <strong style={{ color: "var(--foreground)" }}>3x 40ft HC</strong> containers on route <strong style={{ color: "var(--foreground)" }}>INNSA → AEJEA</strong>.</p>
              <div className="mt-4 rounded-xl p-3" style={{ background: "var(--secondary)" }}>
                <div className="flex justify-between text-xs">
                  <span>Estimated Rate</span>
                  <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>$3,600</span>
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  <span>Transit Time</span>
                  <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>14-18 days</span>
                </div>
              </div>
            </div>
            {/* Actions */}
            <div className="flex items-center justify-end gap-3 px-6 pb-6 pt-2">
              <button
                onClick={handleClose}
                className="rounded-xl px-4 py-2.5 text-sm font-medium transition-all"
                style={{ color: "var(--foreground)", background: "var(--secondary)" }}
              >
                Cancel
              </button>
              <button
                onClick={handleClose}
                className="rounded-xl px-5 py-2.5 text-sm font-medium transition-all hover:scale-[1.02]"
                style={{ background: `linear-gradient(135deg, var(--cta), var(--cta-dark))`, color: "var(--cta-foreground)", boxShadow: `0 4px 14px var(--glow-cta)` }}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
