"use client";

import { TrendingUp, TrendingDown, Ship, Package, Clock, ChevronRight } from "lucide-react";

function KPICard({ title, value, trend, trendUp, icon }: { title: string; value: string; trend: string; trendUp: boolean; icon: React.ReactNode }) {
  return (
    <div
      className="noise-overlay relative flex min-w-[220px] flex-1 flex-col gap-3 overflow-hidden rounded-2xl p-5 backdrop-blur-md"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)", borderTop: "2px solid var(--accent)" }}
    >
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>{title}</span>
        <span className="opacity-[0.08]" style={{ color: "var(--accent)", position: "absolute", right: -4, top: -4 }}>
          <span style={{ fontSize: 48 }}>{icon}</span>
        </span>
      </div>
      <span className="relative z-10 text-3xl font-semibold font-mono" style={{ color: "var(--foreground)" }}>{value}</span>
      <div className="relative z-10 flex items-center gap-1 text-xs font-medium" style={{ color: trendUp ? "var(--success)" : "var(--error)" }}>
        {trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
        {trend}
      </div>
    </div>
  );
}

function RateCard() {
  return (
    <div
      className="noise-overlay relative flex min-w-[280px] flex-1 flex-col gap-4 overflow-hidden rounded-2xl p-5 backdrop-blur-md"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)", borderTop: "2px solid var(--cta)" }}
    >
      <div className="relative z-10 flex items-center gap-2 text-sm font-medium" style={{ color: "var(--foreground)" }}>
        <span className="rounded-lg px-2 py-0.5 text-xs font-mono font-semibold" style={{ background: "var(--surface-selected)", color: "var(--accent)" }}>INNSA</span>
        <span className="flex flex-1 items-center gap-1">
          <span className="h-[1.5px] flex-1" style={{ background: "var(--border)", backgroundImage: `repeating-linear-gradient(to right, var(--muted-foreground) 0, var(--muted-foreground) 4px, transparent 4px, transparent 10px)` }} />
          <Ship className="h-4 w-4" style={{ color: "var(--accent)" }} />
          <span className="h-[1.5px] flex-1" style={{ background: "var(--border)", backgroundImage: `repeating-linear-gradient(to right, var(--muted-foreground) 0, var(--muted-foreground) 4px, transparent 4px, transparent 10px)` }} />
        </span>
        <span className="rounded-lg px-2 py-0.5 text-xs font-mono font-semibold" style={{ background: "var(--surface-selected)", color: "var(--accent)" }}>AEJEA</span>
      </div>
      <div className="relative z-10 flex items-baseline gap-2">
        <span className="text-2xl font-semibold font-mono" style={{ color: "var(--foreground)" }}>$850</span>
        <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>- $1,200</span>
      </div>
      <div className="relative z-10 flex flex-wrap gap-2">
        <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "var(--info-bg)", color: "var(--info-foreground)" }}>14-18 days</span>
        <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "var(--surface-card)", color: "var(--muted-foreground)", border: "1px solid var(--border)" }}>20ft Dry</span>
        <span className="rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "var(--surface-card)", color: "var(--muted-foreground)", border: "1px solid var(--border)" }}>40ft HC</span>
      </div>
      <button
        className="relative z-10 mt-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
        style={{ background: `linear-gradient(135deg, var(--cta), var(--cta-dark))`, color: "var(--cta-foreground)", boxShadow: `0 4px 16px var(--glow-cta)` }}
      >
        Get Quote <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function OrderCard() {
  return (
    <div
      className="noise-overlay relative flex min-w-[260px] flex-1 flex-col gap-3 overflow-hidden rounded-2xl p-5 backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-lg cursor-pointer"
      style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
    >
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono font-medium" style={{ color: "var(--accent)" }}>ORD-20260189</span>
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium" style={{ background: "var(--warning-bg)", color: "var(--warning-foreground)" }}>
          In Transit
        </span>
      </div>
      <div className="relative z-10 flex items-center gap-2">
        <span className="rounded-lg px-2 py-0.5 text-xs font-medium" style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}>Shanghai</span>
        <span style={{ color: "var(--muted-foreground)" }}>{"\u2192"}</span>
        <span className="rounded-lg px-2 py-0.5 text-xs font-medium" style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}>Rotterdam</span>
      </div>
      <div className="relative z-10 flex items-center gap-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
        <Package className="h-3.5 w-3.5" /> {"3x 40ft HC"}
        <span className="mx-1">{"\u2022"}</span>
        <Clock className="h-3.5 w-3.5" /> ETA 12 days
      </div>
    </div>
  );
}

export function SectionCards() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Cards</h2>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>KPI Cards</h3>
        <div className="flex flex-wrap gap-4">
          <KPICard title="Active Shipments" value="247" trend="+12.4% vs last month" trendUp icon={<Ship className="h-12 w-12" />} />
          <KPICard title="Revenue (MTD)" value="$1.2M" trend="+8.2% vs last month" trendUp icon={<TrendingUp className="h-12 w-12" />} />
          <KPICard title="Delayed Orders" value="14" trend="-3.1% vs last month" trendUp={false} icon={<Clock className="h-12 w-12" />} />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Rate Result Card</h3>
        <div className="flex flex-wrap gap-4">
          <RateCard />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Order Card (Compact)</h3>
        <div className="flex flex-wrap gap-4">
          <OrderCard />
        </div>
      </div>
    </section>
  );
}
