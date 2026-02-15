"use client";

import { useEffect, useState, useMemo } from "react";
import { ArrowRight, Ship, Package, Search } from "lucide-react";
import { CONTAINER_TYPES, type Port, type Rate } from "@/lib/rate-data";

interface ConfirmationProps {
  rfqId: string;
  origin: Port;
  destination: Port;
  rate: Rate | null;
  filters: {
    containerType: string;
    commodity: string;
    weight: number;
    containers: number;
    hazmat: boolean;
  };
  formData: {
    name: string;
    phone: string;
    phoneCode: string;
    email: string;
    notes: string;
  };
  onSearchAnother: () => void;
}

function ConfettiPiece({ index }: { index: number }) {
  const style = useMemo(() => {
    const colors = [
      "var(--accent)",
      "var(--cta)",
      "var(--success)",
      "var(--accent-light)",
      "var(--cta-light)",
    ];
    return {
      position: "absolute" as const,
      left: Math.random() * 100 + "%",
      top: "-10px",
      width: 6 + Math.random() * 6 + "px",
      height: 6 + Math.random() * 6 + "px",
      background: colors[index % colors.length],
      borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      animation: `confetti-fall ${2 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`,
      opacity: 0.8,
    };
  }, [index]);
  return <div style={style} />;
}

export function RateConfirmation({
  rfqId,
  origin,
  destination,
  rate,
  filters,
  formData,
  onSearchAnother,
}: ConfirmationProps) {
  const [showContent, setShowContent] = useState(false);
  const [checkDrawn, setCheckDrawn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setCheckDrawn(true), 300);
    const t2 = setTimeout(() => setShowContent(true), 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const containerLabel =
    filters.containerType === "ALL"
      ? "All Types"
      : CONTAINER_TYPES.find((c) => c.code === filters.containerType)?.label ?? filters.containerType;

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-20"
      style={{ background: "var(--background)" }}
    >
      {/* Confetti */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <ConfettiPiece key={i} index={i} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-lg text-center">
        {/* Animated checkmark */}
        <div
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full"
          style={{
            background: "var(--success-bg)",
            boxShadow: `0 0 40px var(--success-bg)`,
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="var(--success)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="126"
              strokeDashoffset={checkDrawn ? "0" : "126"}
              style={{
                transition: "stroke-dashoffset 0.6s ease-out",
              }}
            />
            <path
              d="M15 25L21 31L33 19"
              stroke="var(--success)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              strokeDasharray="28"
              strokeDashoffset={checkDrawn ? "0" : "28"}
              style={{
                transition: "stroke-dashoffset 0.4s ease-out 0.4s",
              }}
            />
          </svg>
        </div>

        {/* Title */}
        <h1
          className="mb-2 text-2xl font-bold md:text-3xl text-balance"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--foreground)",
            opacity: showContent ? 1 : 0,
            transform: showContent ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          Quote Request{" "}
          <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
            {rfqId}
          </span>{" "}
          Received!
        </h1>
        <p
          className="mb-8 text-sm"
          style={{
            color: "var(--muted-foreground)",
            opacity: showContent ? 1 : 0,
            transform: showContent ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",
          }}
        >
          Our team will reach out within 2 hours with your personalized quote.
        </p>

        {/* Summary card */}
        <div
          className="mb-8 rounded-2xl p-6 text-left"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            opacity: showContent ? 1 : 0,
            transform: showContent ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s",
          }}
        >
          {/* Route */}
          <div className="mb-4 flex items-center gap-3">
            <Ship className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {origin.name}
              <span className="font-mono text-[10px] ml-1" style={{ color: "var(--muted-foreground)" }}>
                {origin.code}
              </span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent)" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              {destination.name}
              <span className="font-mono text-[10px] ml-1" style={{ color: "var(--muted-foreground)" }}>
                {destination.code}
              </span>
            </span>
          </div>

          <div className="mb-4 h-[1px]" style={{ background: "var(--border)" }} />

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Container</p>
              <p className="font-medium flex items-center gap-1.5" style={{ color: "var(--foreground)" }}>
                <Package className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                {containerLabel}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Quantity</p>
              <p className="font-medium font-mono" style={{ color: "var(--foreground)" }}>
                {filters.containers}x
              </p>
            </div>
            {rate && (
              <div>
                <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Rate Range</p>
                <p className="font-bold font-mono" style={{ color: "var(--accent)" }}>
                  ${rate.minRate.toLocaleString()}&ndash;${rate.maxRate.toLocaleString()}
                </p>
              </div>
            )}
            {rate && (
              <div>
                <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Transit</p>
                <p className="font-medium" style={{ color: "var(--foreground)" }}>
                  {rate.minTransit}&ndash;{rate.maxTransit} days
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 h-[1px]" style={{ background: "var(--border)" }} />

          {/* Contact info */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Name</p>
              <p className="font-medium" style={{ color: "var(--foreground)" }}>{formData.name}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Email</p>
              <p className="font-medium truncate" style={{ color: "var(--foreground)" }}>{formData.email}</p>
            </div>
            <div className="col-span-2">
              <p className="text-[11px] font-medium" style={{ color: "var(--muted-foreground)" }}>Phone</p>
              <p className="font-medium font-mono" style={{ color: "var(--foreground)" }}>
                {formData.phoneCode} {formData.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div
          className="flex flex-col items-center gap-3"
          style={{
            opacity: showContent ? 1 : 0,
            transform: showContent ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.5s ease 0.3s, transform 0.5s ease 0.3s",
          }}
        >
          <button
            className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "var(--accent-foreground)",
              boxShadow: "0 4px 20px var(--glow-accent)",
            }}
          >
            Create Account to Track Request
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={onSearchAnother}
            className="group flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Search className="h-3.5 w-3.5" />
            Search Another Route
            <span
              className="h-[1.5px] w-0 transition-all duration-300 group-hover:w-full"
              style={{ background: "var(--muted-foreground)" }}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
