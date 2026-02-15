"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowRightLeft, ArrowRight, Search, X } from "lucide-react";
import { PORTS, formatPortSearch, type Port } from "@/lib/rate-data";

interface HeroProps {
  onSearch: (origin: Port, destination: Port) => void;
}

function PortInput({
  label,
  value,
  onChange,
  excludeCode,
}: {
  label: string;
  value: Port | null;
  onChange: (p: Port | null) => void;
  excludeCode?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered =
    query.length >= 2
      ? PORTS.filter(
          (p) =>
            p.code !== excludeCode &&
            (p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.code.toLowerCase().includes(query.toLowerCase()) ||
              p.city.toLowerCase().includes(query.toLowerCase()) ||
              p.country.toLowerCase().includes(query.toLowerCase()))
        )
      : [];

  useEffect(() => {
    function close(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  if (value) {
    return (
      <div className="flex-1 min-w-0" ref={ref}>
        <label
          className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          {label}
        </label>
        <div
          className="flex h-14 items-center justify-between rounded-xl px-4"
          style={{
            background: "var(--input)",
            border: "1.5px solid var(--accent)",
            boxShadow: "0 0 0 3px var(--glow-accent)",
          }}
        >
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: "var(--foreground)" }}>
              {value.name}
            </p>
            <p className="text-[11px] truncate" style={{ color: "var(--muted-foreground)" }}>
              {value.code} — {value.city}, {value.country}
            </p>
          </div>
          <button
            onClick={() => {
              onChange(null);
              setQuery("");
            }}
            className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
            aria-label={`Clear ${label}`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 min-w-0" ref={ref}>
      <label
        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider"
        style={{ color: "var(--muted-foreground)" }}
      >
        {label}
      </label>
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          placeholder="Type port name or code..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            if (query.length >= 2) setOpen(true);
          }}
          className="h-14 w-full rounded-xl pl-11 pr-4 text-sm outline-none transition-all"
          style={{
            background: "var(--input)",
            border: `1.5px solid ${open && filtered.length ? "var(--accent)" : "var(--input-border)"}`,
            color: "var(--foreground)",
            boxShadow: open && filtered.length ? "0 0 0 3px var(--glow-accent)" : "none",
          }}
        />
      </div>
      {open && filtered.length > 0 && (
        <div
          className="absolute top-full left-0 z-40 mt-2 w-full overflow-hidden rounded-xl py-1"
          style={{
            background: "var(--popover)",
            backdropFilter: "blur(20px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 16px 48px rgba(0,0,0,0.20)",
          }}
        >
          {filtered.map((p) => (
            <button
              key={p.code}
              className="flex w-full flex-col px-4 py-2.5 text-left transition-colors"
              style={{ color: "var(--popover-foreground)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-table-hover)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              onClick={() => {
                onChange(p);
                setOpen(false);
                setQuery("");
              }}
            >
              <span className="text-sm font-medium">
                {p.name}{" "}
                <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
                  {p.code}
                </span>
              </span>
              <span className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                {p.city}, {p.country}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function RateHero({ onSearch }: HeroProps) {
  const [origin, setOrigin] = useState<Port | null>(null);
  const [destination, setDestination] = useState<Port | null>(null);
  const [swapping, setSwapping] = useState(false);
  const [entranceReady, setEntranceReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntranceReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const canSearch = origin !== null && destination !== null && origin.code !== destination.code;

  const handleSwap = useCallback(() => {
    setSwapping(true);
    const tmp = origin;
    setOrigin(destination);
    setDestination(tmp);
    setTimeout(() => setSwapping(false), 300);
  }, [origin, destination]);

  const handleSearch = useCallback(() => {
    if (canSearch) onSearch(origin!, destination!);
  }, [canSearch, origin, destination, onSearch]);

  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-16">
      {/* Animated gradient mesh background */}
      <div
        className="pointer-events-none absolute inset-0 animate-hero-gradient"
        style={{
          background: `
            radial-gradient(ellipse at 15% 75%, rgba(14,165,233,0.30) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 25%, rgba(45,212,191,0.20) 0%, transparent 45%),
            radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.12) 0%, transparent 55%),
            radial-gradient(ellipse at 70% 70%, rgba(14,165,233,0.08) 0%, transparent 40%),
            var(--background)
          `,
          backgroundSize: "400% 400%",
        }}
      />

      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1.5 + "px",
              height: Math.random() * 3 + 1.5 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              background: "var(--accent)",
              opacity: 0.15 + Math.random() * 0.15,
              animation: `dot-drift ${6 + Math.random() * 8}s ease-in-out infinite alternate`,
              ["--dx" as string]: (Math.random() - 0.5) * 40 + "px",
              ["--dy" as string]: (Math.random() - 0.5) * 40 + "px",
              animationDelay: -Math.random() * 8 + "s",
            }}
          />
        ))}
      </div>

      {/* Noise */}
      <div className="noise-overlay pointer-events-none absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl text-center">
        {/* H1 */}
        <h1
          className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl text-balance"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--foreground)",
            lineHeight: 1.1,
            opacity: entranceReady ? 1 : 0,
            transform: entranceReady ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          Get Instant Freight Rates.
          <br />
          <span
            style={{
              backgroundImage: "linear-gradient(135deg, var(--accent), var(--accent-light))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Ship Smarter.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed md:text-lg"
          style={{
            color: "var(--muted-foreground)",
            opacity: entranceReady ? 1 : 0,
            transform: entranceReady ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          Compare container freight rates across routes, get instant quotes, and book shipments
          digitally with Voltuswave.
        </p>

        {/* Search Card */}
        <div
          className="mx-auto mt-10 w-full max-w-2xl rounded-2xl p-5 md:p-6"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(20px) saturate(1.5)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
            opacity: entranceReady ? 1 : 0,
            transform: entranceReady ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <PortInput
              label="From"
              value={origin}
              onChange={setOrigin}
              excludeCode={destination?.code}
            />

            {/* Swap Button */}
            <button
              onClick={handleSwap}
              disabled={!origin && !destination}
              className="mx-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 hover:scale-110 disabled:opacity-30 md:mb-1"
              style={{
                background: "var(--secondary)",
                border: "1px solid var(--border)",
                color: "var(--accent)",
                transform: swapping ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease, background 0.2s ease",
              }}
              aria-label="Swap origin and destination"
            >
              <ArrowRightLeft className="h-4 w-4" />
            </button>

            <PortInput
              label="To"
              value={destination}
              onChange={setDestination}
              excludeCode={origin?.code}
            />
          </div>

          {/* Search CTA */}
          <button
            onClick={handleSearch}
            disabled={!canSearch}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.01] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            style={{
              background: canSearch
                ? "linear-gradient(135deg, var(--cta), var(--cta-dark))"
                : "var(--secondary)",
              color: canSearch ? "var(--cta-foreground)" : "var(--muted-foreground)",
              boxShadow: canSearch ? "0 6px 24px var(--glow-cta)" : "none",
            }}
          >
            Search Rates
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* SVG Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
          style={{ height: "60px" }}
        >
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
            fill="var(--background)"
          />
        </svg>
      </div>
    </section>
  );
}
