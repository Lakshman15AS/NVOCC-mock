"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  ChevronDown,
  Search,
  ArrowRight,
  AlertTriangle,
  Compass,
  Pencil,
  Package,
  X,
} from "lucide-react";
import {
  findRates,
  getPortByCode,
  CONTAINER_TYPES,
  COMMODITIES,
  type Port,
  type Rate,
} from "@/lib/rate-data";

/* ===== Skeleton Card ===== */
function SkeletonCard() {
  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="h-5 w-24 rounded-lg animate-skeleton-shimmer" />
          <div className="flex-1 h-[2px] animate-skeleton-shimmer rounded" />
          <div className="h-5 w-24 rounded-lg animate-skeleton-shimmer" />
        </div>
        <div className="flex items-center gap-6">
          <div className="h-10 w-40 rounded-lg animate-skeleton-shimmer" />
          <div className="h-6 w-24 rounded-full animate-skeleton-shimmer" />
          <div className="h-6 w-20 rounded-full animate-skeleton-shimmer" />
        </div>
        <div className="h-10 w-44 rounded-xl animate-skeleton-shimmer ml-auto" />
      </div>
    </div>
  );
}

/* ===== Empty State ===== */
function EmptyState({ onRequestQuote }: { onRequestQuote: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl px-8 py-16 text-center"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <div
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full"
        style={{ background: "var(--surface-selected)" }}
      >
        <Compass className="h-10 w-10" style={{ color: "var(--accent)" }} />
      </div>
      <h3
        className="mb-2 text-lg font-semibold"
        style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
      >
        {"We don't have instant rates for this route yet."}
      </h3>
      <p className="mb-6 max-w-sm text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
        Our team will respond within 2 hours with a competitive quote tailored to your shipment.
      </p>
      <button
        onClick={onRequestQuote}
        className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:scale-[1.02]"
        style={{
          background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
          color: "var(--cta-foreground)",
          boxShadow: "0 4px 20px var(--glow-cta)",
        }}
      >
        Request a Quote
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ===== Rate Card ===== */
function RateCard({
  rate,
  index,
  onGetQuote,
}: {
  rate: Rate;
  index: number;
  onGetQuote: (rate: Rate) => void;
}) {
  const origin = getPortByCode(rate.origin);
  const dest = getPortByCode(rate.destination);

  return (
    <div
      className="rounded-2xl p-6 transition-all duration-300 hover:scale-[1.005]"
      style={{
        background: "var(--card)",
        backdropFilter: "blur(12px)",
        border: "1px solid var(--card-border)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        opacity: 0,
        animation: `fade-up 0.4s ease-out ${index * 0.1}s forwards`,
      }}
    >
      {/* Route visual */}
      <div className="mb-5 flex items-center gap-3">
        <div
          className="rounded-lg px-3 py-1.5 text-xs font-semibold"
          style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
        >
          {origin?.name ?? rate.origin}
          <span
            className="ml-1 font-mono text-[10px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            {rate.origin}
          </span>
        </div>

        {/* Dotted route line */}
        <div className="relative flex-1 flex items-center">
          <div
            className="h-[2px] w-full"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, var(--accent) 0, var(--accent) 4px, transparent 4px, transparent 10px)`,
            }}
          />
          <ArrowRight
            className="absolute right-0 h-3.5 w-3.5 -translate-x-0.5"
            style={{ color: "var(--accent)" }}
          />
        </div>

        <div
          className="rounded-lg px-3 py-1.5 text-xs font-semibold"
          style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
        >
          {dest?.name ?? rate.destination}
          <span
            className="ml-1 font-mono text-[10px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            {rate.destination}
          </span>
        </div>
      </div>

      {/* Rate details */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            className="text-2xl font-bold md:text-3xl"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--foreground)",
              letterSpacing: "-0.02em",
            }}
          >
            ${rate.minRate.toLocaleString()} &ndash; ${rate.maxRate.toLocaleString()}
          </p>
          <p className="mt-0.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
            per container
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              background: "var(--info-bg)",
              color: "var(--info-foreground)",
              border: "1px solid var(--info)",
            }}
          >
            {rate.minTransit}&ndash;{rate.maxTransit} days
          </span>
          <span
            className="rounded-full px-3 py-1 text-xs font-medium"
            style={{
              background: "var(--surface-selected)",
              color: "var(--accent)",
              border: "1px solid var(--accent)",
            }}
          >
            {rate.containerType}
          </span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => onGetQuote(rate)}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-300 hover:scale-[1.01] sm:ml-auto sm:w-auto sm:px-6"
        style={{
          background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
          color: "var(--cta-foreground)",
          boxShadow: "0 4px 20px var(--glow-cta)",
        }}
      >
        Get Exact Quote
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ===== Filter Dropdown ===== */
function FilterDropdown({
  label,
  options,
  value,
  onChange,
  searchable,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  searchable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filtered = searchable
    ? options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  const selectedLabel = options.find((o) => o.value === value)?.label || "All";

  return (
    <div className="flex flex-col gap-1.5" ref={ref}>
      <label
        className="text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--muted-foreground)" }}
      >
        {label}
      </label>
      <div className="relative">
        <button
          className="flex h-11 w-full items-center justify-between rounded-xl px-3.5 text-sm transition-all"
          style={{
            background: "var(--input)",
            border: `1.5px solid ${open ? "var(--accent)" : "var(--input-border)"}`,
            color: value ? "var(--foreground)" : "var(--muted-foreground)",
            boxShadow: open ? "0 0 0 3px var(--glow-accent)" : "none",
          }}
          onClick={() => setOpen(!open)}
        >
          <span className="truncate">{selectedLabel}</span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
            style={{ color: "var(--muted-foreground)" }}
          />
        </button>
        {open && (
          <div
            className="absolute top-full left-0 z-30 mt-1 w-full overflow-hidden rounded-xl py-1"
            style={{
              background: "var(--popover)",
              backdropFilter: "blur(20px)",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
              maxHeight: 240,
              overflowY: "auto",
            }}
          >
            {searchable && (
              <div className="px-3 py-2" style={{ borderBottom: "1px solid var(--border)" }}>
                <div className="relative">
                  <Search
                    className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                    style={{ color: "var(--muted-foreground)" }}
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="h-8 w-full rounded-lg bg-transparent pl-8 pr-3 text-xs outline-none"
                    style={{ color: "var(--foreground)", border: "1px solid var(--border)" }}
                    autoFocus
                  />
                </div>
              </div>
            )}
            {filtered.map((opt) => (
              <button
                key={opt.value}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-sm transition-colors"
                style={{
                  color: "var(--popover-foreground)",
                  background: value === opt.value ? "var(--surface-selected)" : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (value !== opt.value)
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                }}
                onMouseLeave={(e) => {
                  if (value !== opt.value) e.currentTarget.style.background = "transparent";
                }}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  setSearch("");
                }}
              >
                {opt.label}
                {value === opt.value && (
                  <span style={{ color: "var(--accent)" }}>&#10003;</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Number Stepper ===== */
function FilterStepper({
  label,
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--muted-foreground)" }}
      >
        {label}
      </label>
      <div
        className="inline-flex h-11 items-center rounded-xl"
        style={{ background: "var(--input)", border: "1.5px solid var(--input-border)" }}
      >
        <button
          className="flex h-full w-10 items-center justify-center rounded-l-xl text-lg font-medium active:scale-95"
          style={{ color: "var(--accent)" }}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          -
        </button>
        <span
          className="w-10 text-center text-sm font-medium"
          style={{ fontFamily: "var(--font-mono)", color: "var(--foreground)" }}
        >
          {value}
        </span>
        <button
          className="flex h-full w-10 items-center justify-center rounded-r-xl text-lg font-medium active:scale-95"
          style={{ color: "var(--accent)" }}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}

/* ===== Main Results Component ===== */
export function RateResults({
  origin,
  destination,
  onModifySearch,
  onRequestQuote,
}: {
  origin: Port;
  destination: Port;
  onModifySearch: () => void;
  onRequestQuote: (rate: Rate | null, filters: { containerType: string; commodity: string; weight: number; containers: number; hazmat: boolean }) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [containerType, setContainerType] = useState("ALL");
  const [commodity, setCommodity] = useState("");
  const [weight, setWeight] = useState(0);
  const [containers, setContainers] = useState(1);
  const [hazmat, setHazmat] = useState(false);
  const [rates, setRates] = useState<Rate[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);

  const selectedContainer = CONTAINER_TYPES.find((c) => c.code === containerType);
  const maxPayload = selectedContainer?.maxPayload ?? 28750;

  const applyFilters = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const results = findRates(origin.code, destination.code, containerType);
      setRates(results);
      setLoading(false);
    }, 800);
  }, [origin.code, destination.code, containerType]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const currentFilters = { containerType, commodity, weight, containers, hazmat };

  return (
    <section className="min-h-screen px-5 pt-20 pb-16 md:px-8" style={{ background: "var(--background)" }}>
      <div className="mx-auto max-w-6xl">
        {/* Top bar */}
        <div
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-3.5"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {origin.name}
              <span className="font-mono text-xs ml-1" style={{ color: "var(--muted-foreground)" }}>
                {origin.code}
              </span>
            </span>
            <ArrowRight className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {destination.name}
              <span className="font-mono text-xs ml-1" style={{ color: "var(--muted-foreground)" }}>
                {destination.code}
              </span>
            </span>
          </div>
          <button
            onClick={onModifySearch}
            className="group flex items-center gap-1.5 text-sm font-medium transition-colors"
            style={{ color: "var(--accent)" }}
          >
            <Pencil className="h-3.5 w-3.5" />
            Modify Search
            <span
              className="h-[1.5px] w-0 transition-all duration-300 group-hover:w-full"
              style={{ background: "var(--accent)" }}
            />
          </button>
        </div>

        {/* Mobile filter toggle */}
        <button
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium md:hidden"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            color: "var(--foreground)",
          }}
          onClick={() => setFilterOpen(!filterOpen)}
        >
          <Package className="h-4 w-4" />
          Filters
          <ChevronDown className={`h-4 w-4 transition-transform ${filterOpen ? "rotate-180" : ""}`} />
        </button>

        <div className="flex flex-col gap-6 md:flex-row">
          {/* Filter sidebar */}
          <aside
            className={`w-full shrink-0 md:w-[280px] ${filterOpen ? "block" : "hidden md:block"}`}
          >
            <div
              className="sticky top-20 rounded-2xl p-5"
              style={{
                background: "var(--card)",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--card-border)",
              }}
            >
              <h3
                className="mb-5 text-sm font-semibold"
                style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
              >
                Filters
              </h3>

              <div className="flex flex-col gap-5">
                <FilterDropdown
                  label="Container Type"
                  options={[
                    { value: "ALL", label: "All Types" },
                    ...CONTAINER_TYPES.map((c) => ({ value: c.code, label: `${c.label} (${c.code})` })),
                  ]}
                  value={containerType}
                  onChange={setContainerType}
                />

                <FilterDropdown
                  label="Commodity"
                  options={[
                    { value: "", label: "Any" },
                    ...COMMODITIES.map((c) => ({ value: c, label: c })),
                  ]}
                  value={commodity}
                  onChange={setCommodity}
                  searchable
                />

                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Weight (MT)
                  </label>
                  <input
                    type="number"
                    value={weight || ""}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    placeholder="0"
                    min={0}
                    max={maxPayload / 1000}
                    className="h-11 w-full rounded-xl px-3.5 text-sm outline-none transition-all"
                    style={{
                      background: "var(--input)",
                      border: "1.5px solid var(--input-border)",
                      color: "var(--foreground)",
                      fontFamily: "var(--font-mono)",
                    }}
                  />
                  <span className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>
                    Max payload: {(maxPayload / 1000).toFixed(1)} MT
                  </span>
                </div>

                <FilterStepper
                  label="Containers"
                  value={containers}
                  onChange={setContainers}
                />

                {/* Hazmat toggle */}
                <div className="flex flex-col gap-2">
                  <label
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Hazardous Cargo
                  </label>
                  <button
                    className="relative h-7 w-12 rounded-full transition-all duration-300"
                    style={{
                      background: hazmat ? "var(--warning)" : "var(--input-border)",
                    }}
                    onClick={() => setHazmat(!hazmat)}
                    role="switch"
                    aria-checked={hazmat}
                    aria-label="Hazardous cargo toggle"
                  >
                    <span
                      className="absolute top-0.5 h-6 w-6 rounded-full shadow-md transition-all duration-300"
                      style={{
                        left: hazmat ? "calc(100% - 26px)" : "2px",
                        background: hazmat ? "var(--warning-foreground)" : "var(--foreground)",
                      }}
                    />
                  </button>
                  {hazmat && (
                    <div
                      className="flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed"
                      style={{
                        background: "var(--warning-bg)",
                        border: "1px solid var(--warning)",
                        color: "var(--warning-foreground)",
                        animation: "fade-up 0.3s ease-out",
                      }}
                    >
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      Hazardous cargo requires manual review. Our team will verify DG class and packaging requirements.
                    </div>
                  )}
                </div>

                <button
                  onClick={applyFilters}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                    color: "var(--accent-foreground)",
                    boxShadow: "0 4px 16px var(--glow-accent)",
                  }}
                >
                  Update Results
                </button>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1 flex flex-col gap-4">
            {loading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : rates.length > 0 ? (
              rates.map((rate, i) => (
                <RateCard
                  key={`${rate.origin}-${rate.destination}-${rate.containerType}`}
                  rate={rate}
                  index={i}
                  onGetQuote={(r) => onRequestQuote(r, currentFilters)}
                />
              ))
            ) : (
              <EmptyState
                onRequestQuote={() => onRequestQuote(null, currentFilters)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
