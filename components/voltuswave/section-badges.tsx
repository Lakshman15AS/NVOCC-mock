"use client";

import { Check, CheckCheck, X, Clock, UserRound, ShieldCheck, CreditCard, AlertTriangle } from "lucide-react";

function PulseDot({ color }: { color: string }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: color }} />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: color }} />
    </span>
  );
}

function TravelDot({ color }: { color: string }) {
  return (
    <span className="relative inline-flex h-2.5 w-8 overflow-hidden rounded-full" style={{ background: `${color}30` }}>
      <span className="absolute h-2.5 w-2.5 rounded-full" style={{ background: color, animation: "travel-dot 1.5s linear infinite" }} />
    </span>
  );
}

interface BadgeProps {
  label: string;
  bg: string;
  text: string;
  border?: string;
  icon?: React.ReactNode;
  outline?: boolean;
  glow?: boolean;
  strikethrough?: boolean;
}

function Badge({ label, bg, text, border, icon, outline, glow, strikethrough }: BadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
      style={{
        background: outline ? "transparent" : bg,
        color: text,
        border: outline ? `1.5px solid ${border || text}` : `1px solid ${border || "transparent"}`,
        boxShadow: glow ? `0 0 12px ${text}40` : "none",
        textDecoration: strikethrough ? "line-through" : "none",
      }}
    >
      {icon}
      {label}
    </span>
  );
}

export function SectionBadges() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Status Badges</h2>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Shipment Status</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Badge label="Booked" bg="var(--info-bg)" text="var(--info-foreground)" icon={<PulseDot color="var(--info)" />} />
          <Badge label="In Transit" bg="var(--warning-bg)" text="var(--warning-foreground)" icon={<TravelDot color="var(--warning)" />} />
          <Badge label="Arrived" bg="rgba(139,92,246,0.12)" text="#8B5CF6" icon={<Check className="h-3 w-3" />} />
          <Badge label="Delivered" bg="var(--success-bg)" text="var(--success-foreground)" icon={<CheckCheck className="h-3 w-3" />} />
          <Badge label="Cancelled" bg="var(--error-bg)" text="var(--error-foreground)" icon={<X className="h-3 w-3" />} strikethrough />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Payment & Account</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Badge label="Pending" bg="transparent" text="var(--warning)" outline border="var(--warning)" icon={<Clock className="h-3 w-3" />} />
          <Badge label="Verified" bg="var(--success)" text="#fff" icon={<ShieldCheck className="h-3 w-3" />} />
          <Badge label="Unpaid" bg="transparent" text="var(--error)" outline border="var(--error)" icon={<CreditCard className="h-3 w-3" />} />
          <Badge label="Paid" bg="var(--success)" text="#fff" icon={<Check className="h-3 w-3" />} />
          <Badge label="Overdue" bg="var(--error-bg)" text="var(--error-foreground)" glow icon={<AlertTriangle className="h-3 w-3" />} />
          <Badge label="Guest" bg="transparent" text="var(--cta)" outline border="var(--cta)" icon={<UserRound className="h-3 w-3" />} />
        </div>
      </div>
    </section>
  );
}
