"use client";

import { Check } from "lucide-react";

interface Milestone {
  status: "completed" | "active" | "pending";
  label: string;
  date: string;
  description: string;
  extra?: string;
}

const milestones: Milestone[] = [
  { status: "completed", label: "Booked", date: "Jan 15, 2026", description: "Booking confirmed for 3x 40ft HC containers.", extra: "Ref: BK-20260115-042" },
  { status: "completed", label: "In Transit", date: "Jan 22, 2026", description: "Vessel MSC Isabella departed Nhava Sheva port.", extra: "Vessel: MSC Isabella | Voyage: 026W" },
  { status: "active", label: "Arrived", date: "Feb 05, 2026 (est.)", description: "Expected arrival at Jebel Ali port.", extra: "Terminal: DP World T3" },
  { status: "pending", label: "Delivered", date: "Pending", description: "Final delivery to consignee warehouse.", extra: "Delivery to Al Quoz, Dubai" },
];

export function SectionTimeline() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Timeline / Stepper</h2>

      <div className="relative pl-8">
        {milestones.map((m, i) => {
          const isLast = i === milestones.length - 1;
          return (
            <div key={m.label} className="relative flex pb-8">
              {/* Connecting Line */}
              {!isLast && (
                <div
                  className="absolute left-[-20px] top-[28px] w-[2px]"
                  style={{
                    height: "calc(100% - 12px)",
                    background: m.status === "completed" ? "var(--accent)" : "var(--border)",
                    backgroundImage: m.status === "pending" ? `repeating-linear-gradient(to bottom, var(--muted-foreground) 0, var(--muted-foreground) 4px, transparent 4px, transparent 10px)` : "none",
                  }}
                />
              )}

              {/* Circle */}
              <div
                className="absolute left-[-28px] top-[4px] flex h-[18px] w-[18px] items-center justify-center rounded-full"
                style={{
                  background: m.status === "completed"
                    ? "var(--accent)"
                    : m.status === "active"
                    ? "linear-gradient(135deg, var(--accent), var(--accent-dark))"
                    : "transparent",
                  border: m.status === "pending" ? "2px solid var(--muted-foreground)" : "none",
                  boxShadow: m.status === "active" ? `0 0 0 4px var(--glow-accent)` : "none",
                  animation: m.status === "active" ? "pulse-ring 2s ease-in-out infinite" : "none",
                }}
              >
                {m.status === "completed" && <Check className="h-3 w-3" style={{ color: "var(--accent-foreground)" }} />}
                {m.status === "active" && <span className="h-2 w-2 rounded-full" style={{ background: "var(--accent-foreground)" }} />}
              </div>

              {/* Card */}
              <div
                className="ml-4 flex flex-1 flex-col gap-1.5 rounded-xl px-4 py-3 backdrop-blur-sm"
                style={{
                  background: m.status === "active" ? "var(--surface-selected)" : "var(--surface-card)",
                  border: `1px solid ${m.status === "active" ? "var(--accent)" : "var(--card-border)"}`,
                  opacity: m.status === "pending" ? 0.55 : 1,
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>{m.label}</span>
                  <span className="text-[11px] font-mono" style={{ color: "var(--muted-foreground)" }}>{m.date}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>{m.description}</p>
                {m.extra && <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{m.extra}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
