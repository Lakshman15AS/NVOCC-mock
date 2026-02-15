"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  MapPin,
  Package,
  Scale,
  AlertTriangle,
  Search,
  X,
  CheckCircle,
  ArrowRight,
  Minus,
  Plus,
  Ship,
  Clock,
  FileText,
} from "lucide-react";
import { PORTS, CONTAINER_TYPES, COMMODITIES, findRates, type Port, type Rate, type ContainerType } from "@/lib/rate-data";
import { currentUser } from "@/lib/dashboard-data";

type View = "search" | "results" | "confirmation";

interface SearchFilters {
  origin: Port | null;
  destination: Port | null;
  containerType: string;
  commodity: string;
  weight: number;
  containers: number;
  hazmat: boolean;
}

interface RFQData {
  rfqId: string;
  notes: string;
}

export function SearchRatesContent() {
  const [view, setView] = useState<View>("search");
  const [filters, setFilters] = useState<SearchFilters>({
    origin: null,
    destination: null,
    containerType: "20GP",
    commodity: "",
    weight: 0,
    containers: 1,
    hazmat: false,
  });
  const [foundRates, setFoundRates] = useState<Rate[]>([]);
  const [showRFQForm, setShowRFQForm] = useState(false);
  const [rfqData, setRFQData] = useState<RFQData | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rfqNotes, setRFQNotes] = useState("");

  const selectedContainer = CONTAINER_TYPES.find((c) => c.code === filters.containerType);
  const weightExceedsMax = selectedContainer && filters.weight > selectedContainer.maxPayload / 1000;

  const handleSearch = useCallback(() => {
    setIsSearching(true);
    setTimeout(() => {
      const rates = findRates(
        filters.origin!.code,
        filters.destination!.code,
        filters.containerType
      );
      setFoundRates(rates);
      setView("results");
      setIsSearching(false);
    }, 800);
  }, [filters]);

  const handleRFQSubmit = useCallback(() => {
    setIsSubmitting(true);
    setTimeout(() => {
      const rfqId = `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setRFQData({ rfqId, notes: rfqNotes });
      setView("confirmation");
      setIsSubmitting(false);
      setShowRFQForm(false);
    }, 600);
  }, [rfqNotes]);

  const handleSearchAnother = useCallback(() => {
    setFilters({
      origin: null,
      destination: null,
      containerType: "20GP",
      commodity: "",
      weight: 0,
      containers: 1,
      hazmat: false,
    });
    setFoundRates([]);
    setShowRFQForm(false);
    setRFQData(null);
    setRFQNotes("");
    setView("search");
  }, []);

  const isSearchValid =
    filters.origin &&
    filters.destination &&
    filters.origin.code !== filters.destination.code &&
    filters.commodity &&
    filters.weight > 0 &&
    !weightExceedsMax;

  const selectedRate = foundRates.length > 0 ? foundRates[0] : null;
  const totalMin = selectedRate ? selectedRate.minRate * filters.containers : 0;
  const totalMax = selectedRate ? selectedRate.maxRate * filters.containers : 0;

  if (view === "confirmation" && rfqData) {
    return (
      <div className="px-4 py-6 md:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Success Animation */}
          <div className="flex flex-col items-center text-center mb-8">
            <div
              className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                background: "var(--success-bg)",
                boxShadow: "0 0 32px var(--success-bg)",
              }}
            >
              <CheckCircle
                className="h-10 w-10 animate-scale-in"
                style={{ color: "var(--success-foreground)" }}
              />
            </div>
            <h1
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--foreground)",
              }}
            >
              Quote Request Received!
            </h1>
            <p
              className="text-base md:text-lg font-mono font-semibold"
              style={{ color: "var(--accent)" }}
            >
              {rfqData.rfqId}
            </p>
          </div>

          {/* Summary Card */}
          <div
            className="rounded-2xl p-4 md:p-6 mb-6"
            style={{
              background: "var(--surface-card)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--muted-foreground)" }}>Route</span>
                <span
                  className="font-mono font-semibold"
                  style={{ color: "var(--foreground)" }}
                >
                  {filters.origin?.code} → {filters.destination?.code}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--muted-foreground)" }}>Container</span>
                <span style={{ color: "var(--foreground)" }}>
                  {filters.containers} × {filters.containerType}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--muted-foreground)" }}>Commodity</span>
                <span style={{ color: "var(--foreground)" }}>{filters.commodity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--muted-foreground)" }}>Weight</span>
                <span style={{ color: "var(--foreground)" }}>{filters.weight} MT per container</span>
              </div>
            </div>
          </div>

          {/* Message */}
          <div
            className="rounded-xl p-4 mb-6"
            style={{
              background: "var(--info-bg)",
              border: "1px solid var(--info-foreground)",
            }}
          >
            <p style={{ color: "var(--info-foreground)" }}>
              Our team will review your request and respond with an exact quote within 2 hours.
            </p>
          </div>

          {/* Confirmation */}
          <div className="flex items-center gap-2 mb-8 justify-center">
            <CheckCircle className="h-4 w-4" style={{ color: "var(--success-foreground)" }} />
            <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Confirmation sent to {currentUser.email}
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleSearchAnother}
              className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all"
              style={{
                background: "transparent",
                border: "1.5px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              Search Another Rate
            </button>
            <button
              onClick={() => {
                const toast = document.createElement("div");
                toast.textContent = "Navigating to My Orders...";
                toast.style.cssText = `
                  position: fixed;
                  bottom: 24px;
                  right: 24px;
                  background: var(--surface-card);
                  color: var(--foreground);
                  padding: 12px 20px;
                  border-radius: 12px;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                  z-index: 9999;
                `;
                document.body.appendChild(toast);
                setTimeout(() => toast.remove(), 2000);
              }}
              className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 16px var(--glow-accent)",
              }}
            >
              View My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === "results") {
    return (
      <div className="px-4 py-6 md:px-8">
        {/* Search Summary Bar */}
        <div
          className="rounded-xl p-4 mb-6 flex items-center justify-between flex-wrap gap-4"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px) saturate(1.6)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="flex items-center gap-3 flex-wrap text-sm">
            <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
              {filters.origin?.code} → {filters.destination?.code}
            </span>
            <span style={{ color: "var(--muted-foreground)" }}>|</span>
            <span style={{ color: "var(--foreground)" }}>{filters.containerType}</span>
            <span style={{ color: "var(--muted-foreground)" }}>|</span>
            <span style={{ color: "var(--foreground)" }}>
              {filters.containers} container{filters.containers > 1 ? "s" : ""}
            </span>
            <span style={{ color: "var(--muted-foreground)" }}>|</span>
            <span style={{ color: "var(--foreground)" }}>{filters.weight} MT</span>
          </div>
          <button
            onClick={() => setView("search")}
            className="text-sm font-semibold transition-colors"
            style={{ color: "var(--accent)" }}
          >
            Modify Search
          </button>
        </div>

        {selectedRate ? (
          <>
            {/* Rate Card */}
            <div
              className="rounded-2xl p-6 mb-6"
              style={{
                background: "var(--surface-card)",
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--accent)",
              }}
            >
              <div className="mb-4">
                <h2
                  className="text-2xl font-bold mb-1"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--foreground)",
                  }}
                >
                  {filters.origin?.name} → {filters.destination?.name}
                </h2>
                <p
                  className="text-sm font-mono"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {filters.origin?.code} → {filters.destination?.code}
                </p>
              </div>

              <div
                className="text-3xl font-bold font-mono mb-4"
                style={{ color: "var(--accent)" }}
              >
                ${selectedRate.minRate} — ${selectedRate.maxRate} per container
              </div>

              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />
                <span className="text-sm" style={{ color: "var(--foreground)" }}>
                  {selectedRate.minTransit} — {selectedRate.maxTransit} days estimated transit
                </span>
              </div>

              <div
                className="rounded-xl p-4 mb-4"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Package className="h-4 w-4" style={{ color: "var(--accent)" }} />
                  <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    Shipment Summary
                  </span>
                </div>
                <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                  {filters.containers} × {filters.containerType} | {filters.weight} MT | {filters.commodity}
                </p>
              </div>

              {filters.hazmat && (
                <div
                  className="rounded-xl p-3 mb-4 flex items-center gap-2"
                  style={{
                    background: "var(--warning-bg)",
                    border: "1px solid var(--warning-foreground)",
                  }}
                >
                  <AlertTriangle className="h-4 w-4" style={{ color: "var(--warning-foreground)" }} />
                  <span className="text-sm" style={{ color: "var(--warning-foreground)" }}>
                    Hazardous — requires manual review
                  </span>
                </div>
              )}

              {!showRFQForm && (
                <button
                  onClick={() => setShowRFQForm(true)}
                  className="w-full rounded-xl px-6 py-3 text-base font-semibold transition-all"
                  style={{
                    background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                    color: "var(--accent-foreground)",
                    boxShadow: "0 4px 16px var(--glow-accent)",
                  }}
                >
                  Get Exact Quote
                </button>
              )}
            </div>

            {/* Total Estimate */}
            <div
              className="rounded-2xl p-6 mb-6"
              style={{
                background: "var(--surface-card)",
                border: "1px solid var(--border)",
              }}
            >
              <h3
                className="text-lg font-bold mb-2"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--foreground)",
                }}
              >
                Estimated Total
              </h3>
              <div
                className="text-2xl font-bold font-mono mb-3"
                style={{ color: "var(--accent)" }}
              >
                ${totalMin.toLocaleString()} — ${totalMax.toLocaleString()}
              </div>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Final rate may vary based on cargo specifics. Submit a quote for exact pricing.
              </p>
            </div>

            {/* RFQ Form */}
            {showRFQForm && (
              <div
                className="rounded-2xl p-6 animate-slide-down"
                style={{
                  background: "var(--surface-card)",
                  border: "1px solid var(--border)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-4"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--foreground)",
                  }}
                >
                  Request Exact Quote
                </h3>

                <div
                  className="rounded-xl p-4 mb-4"
                  style={{
                    background: "var(--info-bg)",
                    border: "1px solid var(--info-foreground)",
                  }}
                >
                  <p className="text-sm" style={{ color: "var(--info-foreground)" }}>
                    Requesting as: <strong>{currentUser.name}</strong> — {currentUser.company}
                  </p>
                </div>

                <div className="mb-4">
                  <label
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "var(--foreground)" }}
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={rfqNotes}
                    onChange={(e) => setRFQNotes(e.target.value)}
                    placeholder="Any special requirements? (e.g., preferred shipping line, delivery timeline)"
                    rows={4}
                    className="w-full rounded-xl px-4 py-3 text-sm resize-none"
                    style={{
                      background: "var(--input)",
                      border: "1.5px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRFQForm(false)}
                    className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all"
                    style={{
                      background: "transparent",
                      border: "1.5px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRFQSubmit}
                    disabled={isSubmitting}
                    className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all disabled:opacity-50"
                    style={{
                      background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                      color: "var(--accent-foreground)",
                      boxShadow: "0 4px 16px var(--glow-accent)",
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Quote Request"}
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* No Results */
          <div className="text-center py-12">
            <div
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                background: "var(--secondary)",
                border: "2px dashed var(--border)",
              }}
            >
              <Ship className="h-10 w-10" style={{ color: "var(--muted-foreground)", opacity: 0.5 }} />
            </div>
            <h2
              className="text-2xl font-bold mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--foreground)",
              }}
            >
              No instant rates for this route yet
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
              Our team can provide a custom quote for {filters.origin?.code} → {filters.destination?.code}
            </p>
            <button
              onClick={() => setShowRFQForm(true)}
              className="rounded-xl px-6 py-3 text-base font-semibold transition-all"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 16px var(--glow-accent)",
              }}
            >
              Request a Quote
            </button>

            {showRFQForm && (
              <div
                className="mt-8 rounded-2xl p-6 text-left animate-slide-down"
                style={{
                  background: "var(--surface-card)",
                  border: "1px solid var(--border)",
                }}
              >
                <h3
                  className="text-lg font-bold mb-4"
                  style={{
                    fontFamily: "var(--font-heading)",
                    color: "var(--foreground)",
                  }}
                >
                  Request Custom Quote
                </h3>

                <div
                  className="rounded-xl p-4 mb-4"
                  style={{
                    background: "var(--info-bg)",
                    border: "1px solid var(--info-foreground)",
                  }}
                >
                  <p className="text-sm" style={{ color: "var(--info-foreground)" }}>
                    Requesting as: <strong>{currentUser.name}</strong> — {currentUser.company}
                  </p>
                </div>

                <div className="mb-4">
                  <label
                    className="mb-2 block text-sm font-medium"
                    style={{ color: "var(--foreground)" }}
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={rfqNotes}
                    onChange={(e) => setRFQNotes(e.target.value)}
                    placeholder="Any special requirements? (e.g., preferred shipping line, delivery timeline)"
                    rows={4}
                    className="w-full rounded-xl px-4 py-3 text-sm resize-none"
                    style={{
                      background: "var(--input)",
                      border: "1.5px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRFQForm(false)}
                    className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all"
                    style={{
                      background: "transparent",
                      border: "1.5px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleRFQSubmit}
                    disabled={isSubmitting}
                    className="flex-1 rounded-xl px-6 py-3 text-sm font-semibold transition-all disabled:opacity-50"
                    style={{
                      background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                      color: "var(--accent-foreground)",
                      boxShadow: "0 4px 16px var(--glow-accent)",
                    }}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Quote Request"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-4 py-6 md:px-8">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold mb-2"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--foreground)",
          }}
        >
          Search Rates
        </h1>
        <p style={{ color: "var(--muted-foreground)" }}>
          Find instant freight rates for your route
        </p>
      </div>

      {/* Search Form */}
      <div
        className="rounded-2xl p-6"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(16px) saturate(1.6)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <div className="space-y-6">
          {/* Origin Port */}
          <PortAutocomplete
            label="Origin Port"
            value={filters.origin}
            onChange={(port) => setFilters({ ...filters, origin: port })}
            excludeCode={filters.destination?.code}
          />

          {/* Destination Port */}
          <PortAutocomplete
            label="Destination Port"
            value={filters.destination}
            onChange={(port) => setFilters({ ...filters, destination: port })}
            excludeCode={filters.origin?.code}
          />

          {/* Validation Error */}
          {filters.origin && filters.destination && filters.origin.code === filters.destination.code && (
            <div
              className="rounded-xl p-3 flex items-center gap-2 animate-shake"
              style={{
                background: "var(--destructive-bg)",
                border: "1px solid var(--destructive-foreground)",
              }}
            >
              <AlertTriangle className="h-4 w-4" style={{ color: "var(--destructive-foreground)" }} />
              <span className="text-sm" style={{ color: "var(--destructive-foreground)" }}>
                Origin and destination cannot be the same
              </span>
            </div>
          )}

          {/* Container Type */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              Container Type
            </label>
            <select
              value={filters.containerType}
              onChange={(e) => setFilters({ ...filters, containerType: e.target.value })}
              className="w-full rounded-xl px-4 py-3 text-sm"
              style={{
                background: "var(--input)",
                border: "1.5px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              {CONTAINER_TYPES.map((ct) => (
                <option key={ct.code} value={ct.code}>
                  {ct.label} ({ct.code})
                </option>
              ))}
            </select>
            {selectedContainer && (
              <p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                Max payload: {(selectedContainer.maxPayload / 1000).toFixed(1)} MT
              </p>
            )}
          </div>

          {/* Commodity */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              Commodity Type
            </label>
            <select
              value={filters.commodity}
              onChange={(e) => setFilters({ ...filters, commodity: e.target.value })}
              className="w-full rounded-xl px-4 py-3 text-sm"
              style={{
                background: "var(--input)",
                border: "1.5px solid var(--border)",
                color: "var(--foreground)",
              }}
            >
              <option value="">Select commodity</option>
              {COMMODITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Weight */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              Weight per Container (MT)
            </label>
            <input
              type="number"
              value={filters.weight || ""}
              onChange={(e) => setFilters({ ...filters, weight: parseFloat(e.target.value) || 0 })}
              placeholder="Weight in metric tons"
              min="0"
              step="0.1"
              className="w-full rounded-xl px-4 py-3 text-sm"
              style={{
                background: "var(--input)",
                border: weightExceedsMax ? "1.5px solid var(--destructive-foreground)" : "1.5px solid var(--border)",
                color: "var(--foreground)",
              }}
            />
            {weightExceedsMax && (
              <p className="mt-1 text-xs animate-shake" style={{ color: "var(--destructive-foreground)" }}>
                Exceeds max payload of {(selectedContainer.maxPayload / 1000).toFixed(1)} MT for {filters.containerType}
              </p>
            )}
          </div>

          {/* Number of Containers */}
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              Number of Containers
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setFilters({ ...filters, containers: Math.max(1, filters.containers - 1) })}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <Minus className="h-4 w-4" />
              </button>
              <input
                type="number"
                value={filters.containers}
                onChange={(e) => setFilters({ ...filters, containers: Math.max(1, Math.min(50, parseInt(e.target.value) || 1)) })}
                min="1"
                max="50"
                className="flex-1 text-center rounded-xl px-4 py-2 text-sm font-mono font-semibold"
                style={{
                  background: "var(--input)",
                  border: "1.5px solid var(--border)",
                  color: "var(--foreground)",
                }}
              />
              <button
                onClick={() => setFilters({ ...filters, containers: Math.min(50, filters.containers + 1) })}
                className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Hazmat Toggle */}
          <div className="flex items-center justify-between">
            <label
              className="text-sm font-medium"
              style={{ color: "var(--foreground)" }}
            >
              Hazardous Cargo
            </label>
            <button
              onClick={() => setFilters({ ...filters, hazmat: !filters.hazmat })}
              className="relative h-6 w-11 rounded-full transition-colors"
              style={{
                background: filters.hazmat ? "var(--accent)" : "var(--secondary)",
              }}
            >
              <span
                className="absolute top-1 h-4 w-4 rounded-full bg-white transition-transform"
                style={{
                  left: filters.hazmat ? "24px" : "4px",
                }}
              />
            </button>
          </div>

          {filters.hazmat && (
            <div
              className="rounded-xl p-3 flex items-start gap-2"
              style={{
                background: "var(--warning-bg)",
                border: "1px solid var(--warning-foreground)",
              }}
            >
              <AlertTriangle className="h-5 w-5 mt-0.5" style={{ color: "var(--warning-foreground)" }} />
              <span className="text-sm" style={{ color: "var(--warning-foreground)" }}>
                Hazardous cargo shipments require manual review. Our team will provide a custom quote.
              </span>
            </div>
          )}

          {/* Search Button */}
          <button
            onClick={handleSearch}
            disabled={!isSearchValid || isSearching}
            className="w-full rounded-xl px-6 py-3 text-base font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: isSearchValid
                ? "linear-gradient(135deg, var(--accent), var(--accent-dark))"
                : "var(--secondary)",
              color: isSearchValid ? "var(--accent-foreground)" : "var(--muted-foreground)",
              boxShadow: isSearchValid ? "0 4px 16px var(--glow-accent)" : "none",
            }}
          >
            {isSearching ? "Searching..." : "Search Rates"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PortAutocomplete({
  label,
  value,
  onChange,
  excludeCode,
}: {
  label: string;
  value: Port | null;
  onChange: (port: Port | null) => void;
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
      <div ref={ref}>
        <label
          className="mb-2 block text-sm font-medium"
          style={{ color: "var(--foreground)" }}
        >
          {label}
        </label>
        <div
          className="flex items-center justify-between rounded-xl px-4 py-3"
          style={{
            background: "var(--input)",
            border: "1.5px solid var(--accent)",
            boxShadow: "0 0 0 3px var(--glow-accent)",
          }}
        >
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: "var(--foreground)" }}>
              {value.name}
            </p>
            <p className="text-xs font-mono truncate" style={{ color: "var(--muted-foreground)" }}>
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
    <div className="relative" ref={ref}>
      <label
        className="mb-2 block text-sm font-medium"
        style={{ color: "var(--foreground)" }}
      >
        {label}
      </label>
      <div className="relative">
        <MapPin
          className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={`Enter ${label.toLowerCase()} or city`}
          className="w-full rounded-xl pl-11 pr-4 py-3 text-sm"
          style={{
            background: "var(--input)",
            border: "1.5px solid var(--border)",
            color: "var(--foreground)",
          }}
        />
      </div>

      {open && query.length >= 2 && (
        <div
          className="absolute z-50 mt-2 w-full rounded-xl shadow-lg overflow-hidden"
          style={{
            background: "var(--popover)",
            border: "1px solid var(--border)",
            maxHeight: "240px",
            overflowY: "auto",
          }}
        >
          {filtered.length > 0 ? (
            filtered.map((port) => (
              <button
                key={port.code}
                onClick={() => {
                  onChange(port);
                  setQuery("");
                  setOpen(false);
                }}
                className="w-full px-4 py-3 text-left transition-colors"
                style={{
                  borderBottom: "1px solid var(--border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--surface-table-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                  {port.name} ({port.code})
                </p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {port.city}, {port.country}
                </p>
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-sm" style={{ color: "var(--muted-foreground)" }}>
              No ports found for '{query}'
            </div>
          )}
        </div>
      )}
    </div>
  );
}
