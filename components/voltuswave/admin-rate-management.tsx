"use client";

import { useState } from "react";
import { ChevronDown, Plus, Upload, Edit2, Trash2, Zap, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { SEED_OCEAN_RATES, type OceanRate, isRateActive, isRateExpired, isRateOverride } from "@/lib/admin-rates-data";
import { PORTS, CONTAINER_TYPES } from "@/lib/rate-data";

interface AdminRateManagementProps {
  showToast?: (msg: string, type?: string) => void;
}

const OCEAN_STATUSES = ["All", "Active", "Expired", "Override Active"];
const TRUCK_STATUSES = ["All", "Active", "Expired"];

export function AdminRateManagement({ showToast }: AdminRateManagementProps) {
  const [oceanRates, setOceanRates] = useState<OceanRate[]>(SEED_OCEAN_RATES);

  // Ocean filter state
  const [oceanOrigin, setOceanOrigin] = useState("");
  const [oceanDest, setOceanDest] = useState("");
  const [oceanContainer, setOceanContainer] = useState("");
  const [oceanStatus, setOceanStatus] = useState("All");
  const [oceanEditOpen, setOceanEditOpen] = useState(false);
  const [oceanEdit, setOceanEdit] = useState<OceanRate | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importResults, setImportResults] = useState<{ success: number; updated: number; errors: string[] } | null>(null);

  // Filter ocean rates
  const filteredOceanRates = oceanRates.filter((r) => {
    if (oceanOrigin && r.origin_port !== oceanOrigin) return false;
    if (oceanDest && r.destination_port !== oceanDest) return false;
    if (oceanContainer && r.container_type !== oceanContainer) return false;
    if (oceanStatus === "Active" && !isRateActive(r)) return false;
    if (oceanStatus === "Expired" && !isRateExpired(r)) return false;
    if (oceanStatus === "Override Active" && (!isRateOverride(r) || isRateExpired(r))) return false;
    return true;
  });

  // Simulate import
  const handleSimulateImport = () => {
    setImportProgress(0);
    const interval = setInterval(() => {
      setImportProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          const newRates: OceanRate[] = [
            {
              rate_id: "OR_IMP001",
              origin_port: "INMUN",
              destination_port: "GBFXT",
              container_type: "20GP",
              base_rate: 680,
              rate_range_min: 600,
              rate_range_max: 800,
              transit_time_min: 19,
              transit_time_max: 25,
              valid_from: "2025-03-01",
              valid_to: "2025-09-30",
              is_active: true,
              created_by: "System Import",
            },
            {
              rate_id: "OR_IMP002",
              origin_port: "INCOK",
              destination_port: "AEJEA",
              container_type: "40GP",
              base_rate: 1100,
              rate_range_min: 950,
              rate_range_max: 1300,
              transit_time_min: 16,
              transit_time_max: 20,
              valid_from: "2025-03-01",
              valid_to: "2025-09-30",
              is_active: true,
              created_by: "System Import",
            },
          ];
          setOceanRates((p) => [...p, ...newRates]);
          setImportResults({ success: 6, updated: 2, errors: ["Row 7: XXZZZ — Unknown origin port code"] });
          return 100;
        }
        return p + 12;
      });
    }, 250);
  };

  const handleDeleteOceanRate = (id: string) => {
    if (confirm("Delete this rate?")) {
      setOceanRates((p) => p.filter((r) => r.rate_id !== id));
      showToast?.("Rate deleted", "info");
    }
  };

  const handleSaveOceanRate = (rate: OceanRate) => {
    if (oceanEdit) {
      setOceanRates((p) => p.map((r) => (r.rate_id === rate.rate_id ? rate : r)));
      showToast?.("Rate updated", "success");
    } else {
      setOceanRates((p) => [...p, { ...rate, rate_id: `OR_${Date.now()}` }]);
      showToast?.("Rate created", "success");
    }
    setOceanEditOpen(false);
    setOceanEdit(null);
  };

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
          Rate Tables
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Manage ocean freight rates and pricing
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={() => setImportOpen(!importOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all"
          style={{
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            color: "var(--foreground)",
          }}
        >
          <Upload className="h-4 w-4" />
          Import Rates
        </button>
        <button
          onClick={() => {
            setOceanEdit(null);
            setOceanEditOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            color: "var(--accent-foreground)",
            boxShadow: "0 0 20px var(--glow-accent)",
          }}
        >
          <Plus className="h-4 w-4" />
          Add Rate
        </button>
      </div>

      {/* Ocean Rates Content */}
      <div className="space-y-4">

          {/* Import Modal */}
          {importOpen && (
            <div
              className="p-6 rounded-2xl border"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Import Rates</h3>

                {!importResults ? (
                  <div className="space-y-4">
                    <div
                      className="p-8 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all"
                      style={{ borderColor: "var(--accent)", background: "rgba(14,165,233,0.05)" }}
                    >
                      <Upload className="h-8 w-8 mx-auto mb-2" style={{ color: "var(--accent)" }} />
                      <p className="font-semibold">Drag and drop your Excel/CSV file, or click to browse</p>
                      <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                        Format: origin_port_code, destination_port_code, container_type, base_rate, rate_min, rate_max, transit_min, transit_max, valid_from, valid_to
                      </p>
                    </div>

                    <div className="flex justify-between">
                      <button
                        onClick={() => showToast?.("Template downloaded", "success")}
                        className="px-4 py-2 rounded-lg text-sm font-semibold"
                        style={{
                          background: "var(--glass-bg)",
                          border: "1px solid var(--glass-border)",
                          color: "var(--foreground)",
                        }}
                      >
                        Download Template
                      </button>
                      <button
                        onClick={handleSimulateImport}
                        className="px-4 py-2 rounded-lg text-sm font-semibold"
                        style={{
                          background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                          color: "var(--accent-foreground)",
                        }}
                      >
                        Simulate Import
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5" style={{ color: "var(--success)" }} />
                      <span className="font-semibold">{importResults.success} rates imported successfully</span>
                    </div>
                    {importResults.updated > 0 && (
                      <div className="flex items-center gap-3">
                        <ChevronDown className="h-5 w-5" style={{ color: "var(--info)" }} />
                        <span className="font-semibold">{importResults.updated} rates updated (existing routes)</span>
                      </div>
                    )}
                    {importResults.errors.length > 0 && (
                      <div className="space-y-2">
                        {importResults.errors.map((err, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <XCircle className="h-5 w-5" style={{ color: "var(--error)" }} />
                            <span className="text-sm">{err}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      onClick={() => {
                        setImportResults(null);
                        setImportOpen(false);
                      }}
                      className="w-full px-4 py-2 rounded-lg font-semibold"
                      style={{
                        background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                        color: "var(--accent-foreground)",
                      }}
                    >
                      Close
                    </button>
                  </div>
                )}

                {!importResults && (
                  <div>
                    <div
                      className="w-full h-2 rounded-full"
                      style={{ background: "var(--glass-bg)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${importProgress}%`,
                          background: `linear-gradient(90deg, var(--accent), var(--accent-light))`,
                        }}
                      />
                    </div>
                    <p className="text-sm mt-2">{importProgress}%</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">Origin</label>
              <select
                value={oceanOrigin}
                onChange={(e) => setOceanOrigin(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
              >
                <option value="">All Origins</option>
                {Array.from(new Set(oceanRates.map((r) => r.origin_port))).map((port) => (
                  <option key={port} value={port}>
                    {PORTS.find((p) => p.code === port)?.code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Destination</label>
              <select
                value={oceanDest}
                onChange={(e) => setOceanDest(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
              >
                <option value="">All Destinations</option>
                {Array.from(new Set(oceanRates.map((r) => r.destination_port))).map((port) => (
                  <option key={port} value={port}>
                    {PORTS.find((p) => p.code === port)?.code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Container</label>
              <select
                value={oceanContainer}
                onChange={(e) => setOceanContainer(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
              >
                <option value="">All Types</option>
                {CONTAINER_TYPES.map((ct) => (
                  <option key={ct.code} value={ct.code}>
                    {ct.code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Status</label>
              <select
                value={oceanStatus}
                onChange={(e) => setOceanStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
              >
                {OCEAN_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div
            className="rounded-xl overflow-hidden border"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              backdropFilter: "blur(16px)",
            }}
          >
            <table className="w-full text-sm">
              <thead style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid var(--glass-border)" }}>
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Route</th>
                  <th className="px-4 py-3 text-left font-semibold">Container</th>
                  <th className="px-4 py-3 text-right font-semibold">Base Rate ($)</th>
                  <th className="px-4 py-3 text-left font-semibold">Range</th>
                  <th className="px-4 py-3 text-left font-semibold">Transit Days</th>
                  <th className="px-4 py-3 text-left font-semibold">Valid Period</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-center font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
                {filteredOceanRates.map((rate) => {
                  const isActive = isRateActive(rate);
                  const isExpired = isRateExpired(rate);
                  const isOverride = isRateOverride(rate);
                  const statusClass = isOverride ? "animate-lightning" : isExpired ? "animate-dimmed-rate" : "";

                  return (
                    <tr
                      key={rate.rate_id}
                      className={`${statusClass} hover:bg-surface-table-hover transition-colors`}
                      style={{
                        background: isExpired ? "rgba(0,0,0,0.2)" : "transparent",
                      }}
                    >
                      <td className="px-4 py-3">
                        {PORTS.find((p) => p.code === rate.origin_port)?.code} → {PORTS.find((p) => p.code === rate.destination_port)?.code}
                      </td>
                      <td className="px-4 py-3">{rate.container_type}</td>
                      <td className="px-4 py-3 text-right font-mono">${rate.base_rate.toLocaleString()}</td>
                      <td className="px-4 py-3 text-xs">
                        <div className="space-y-1">
                          <div>Min: ${rate.rate_range_min}</div>
                          <div
                            className="h-1.5 rounded-full animate-range-slider"
                            style={{
                              background: `linear-gradient(90deg, var(--error) 0%, var(--warning) ${((rate.base_rate - rate.rate_range_min) / (rate.rate_range_max - rate.rate_range_min)) * 100}%, var(--success) 100%)`,
                              "--slider-width": `${((rate.base_rate - rate.rate_range_min) / (rate.rate_range_max - rate.rate_range_min)) * 100}%`,
                              "--slider-left": "0%",
                            } as React.CSSProperties}
                          />
                          <div>Max: ${rate.rate_range_max}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {rate.transit_time_min}–{rate.transit_time_max} days
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {new Date(rate.valid_from).toLocaleDateString()} to {new Date(rate.valid_to).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {isOverride && (
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: "rgba(251,191,36,0.15)" }}>
                              <Zap className="h-3.5 w-3.5" style={{ color: "var(--warning)" }} />
                              <span className="text-xs font-semibold" style={{ color: "var(--warning)" }}>
                                Override
                              </span>
                            </div>
                          )}
                          {isActive && !isOverride && (
                            <div className="px-2 py-1 rounded-lg text-xs font-semibold" style={{ background: "rgba(5,150,105,0.2)", color: "var(--success)" }}>
                              Active
                            </div>
                          )}
                          {isExpired && (
                            <div className="px-2 py-1 rounded-lg text-xs font-semibold" style={{ background: "rgba(220,38,38,0.2)", color: "var(--error)" }}>
                              Expired
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => {
                              setOceanEdit(rate);
                              setOceanEditOpen(true);
                            }}
                            className="p-1.5 rounded hover:bg-surface-table-hover"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDeleteOceanRate(rate.rate_id)} className="p-1.5 rounded hover:bg-surface-table-hover">
                            <Trash2 className="h-4 w-4" style={{ color: "var(--error)" }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Create/Edit Modal */}
          {oceanEditOpen && (
            <OceanRateFormModal
              rate={oceanEdit}
              onSave={handleSaveOceanRate}
              onClose={() => {
                setOceanEditOpen(false);
                setOceanEdit(null);
              }}
            />
          )}
      </div>
    </div>
  );
}

function OceanRateFormModal({
  rate,
  onSave,
  onClose,
}: {
  rate: OceanRate | null;
  onSave: (rate: OceanRate) => void;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState<OceanRate>(
    rate || {
      rate_id: "",
      origin_port: "",
      destination_port: "",
      container_type: "",
      base_rate: 0,
      rate_range_min: 0,
      rate_range_max: 0,
      transit_time_min: 0,
      transit_time_max: 0,
      valid_from: new Date().toISOString().split("T")[0],
      valid_to: new Date().toISOString().split("T")[0],
      is_active: true,
      created_by: "Priya Sharma",
    }
  );

  const [override, setOverride] = useState(!!rate?.override_rate);
  const [errors, setErrors] = useState<string[]>([]);

  const validate = () => {
    const errs: string[] = [];
    if (!formData.origin_port) errs.push("Origin required");
    if (!formData.destination_port) errs.push("Destination required");
    if (formData.origin_port === formData.destination_port) errs.push("Origin and destination must differ");
    if (!formData.container_type) errs.push("Container type required");
    if (formData.base_rate <= 0) errs.push("Base rate must be > 0");
    if (formData.rate_range_min <= 0) errs.push("Min rate must be > 0");
    if (formData.rate_range_max < formData.rate_range_min) errs.push("Max rate must be >= min");
    if (formData.base_rate < formData.rate_range_min || formData.base_rate > formData.rate_range_max) {
      errs.push("Base rate must be within range");
    }
    if (formData.transit_time_max < formData.transit_time_min) errs.push("Max transit must be >= min");
    if (new Date(formData.valid_to) <= new Date(formData.valid_from)) errs.push("Valid to must be after valid from");
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      onSave({
        ...formData,
        override_rate: override ? formData.override_rate : undefined,
        override_reason: override ? formData.override_reason : undefined,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-overlay"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl p-6 border max-h-screen overflow-y-auto"
        style={{
          background: "var(--glass-bg)",
          border: "1px solid var(--glass-border)",
          backdropFilter: "blur(16px)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4">{rate ? "Edit" : "Create"} Ocean Rate</h3>

        {errors.length > 0 && (
          <div className="mb-4 p-3 rounded-lg" style={{ background: "rgba(220,38,38,0.1)", color: "var(--error)" }}>
            <ul className="text-sm">
              {errors.map((e, i) => (
                <li key={i}>• {e}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Shipment Details */}
          <div className="col-span-2 p-4 rounded-xl border" style={{ background: "rgba(255,255,255,0.02)", borderColor: "var(--accent)" }}>
            <h4 className="text-sm font-semibold mb-3">Shipment Details</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold mb-1 block">Origin Port</label>
                <select
                  value={formData.origin_port}
                  onChange={(e) => setFormData({ ...formData, origin_port: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                >
                  <option value="">Select origin</option>
                  {PORTS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.code} - {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block">Destination Port</label>
                <select
                  value={formData.destination_port}
                  onChange={(e) => setFormData({ ...formData, destination_port: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                >
                  <option value="">Select destination</option>
                  {PORTS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.code} - {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block">Container Type</label>
                <select
                  value={formData.container_type}
                  onChange={(e) => setFormData({ ...formData, container_type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                >
                  <option value="">Select container</option>
                  {CONTAINER_TYPES.map((ct) => (
                    <option key={ct.code} value={ct.code}>
                      {ct.code} - {ct.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-xl border" style={{ background: "rgba(255,255,255,0.02)", borderColor: "var(--accent)" }}>
            <h4 className="text-sm font-semibold mb-3">Pricing</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold mb-1 block">Base Rate ($)</label>
                <input
                  type="number"
                  value={formData.base_rate}
                  onChange={(e) => setFormData({ ...formData, base_rate: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block">Min Rate ($)</label>
                <input
                  type="number"
                  value={formData.rate_range_min}
                  onChange={(e) => setFormData({ ...formData, rate_range_min: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block">Max Rate ($)</label>
                <input
                  type="number"
                  value={formData.rate_range_max}
                  onChange={(e) => setFormData({ ...formData, rate_range_max: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                />
              </div>
            </div>
          </div>

          {/* Transit & Validity */}
          <div className="p-4 rounded-xl border" style={{ background: "rgba(255,255,255,0.02)", borderColor: "var(--accent)" }}>
            <h4 className="text-sm font-semibold mb-3">Transit & Validity</h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold mb-1 block">Min Transit (days)</label>
                <input
                  type="number"
                  value={formData.transit_time_min}
                  onChange={(e) => setFormData({ ...formData, transit_time_min: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                />
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block">Max Transit (days)</label>
                <input
                  type="number"
                  value={formData.transit_time_max}
                  onChange={(e) => setFormData({ ...formData, transit_time_max: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-lg text-sm"
                  style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold mb-1 block">Valid From</label>
                  <input
                    type="date"
                    value={formData.valid_from}
                    onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm"
                    style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1 block">Valid To</label>
                  <input
                    type="date"
                    value={formData.valid_to}
                    onChange={(e) => setFormData({ ...formData, valid_to: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm"
                    style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Override */}
          <div className="col-span-2 p-4 rounded-xl border" style={{ background: "rgba(251,191,36,0.08)", borderColor: "var(--warning)" }}>
            <div className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                checked={override}
                onChange={(e) => setOverride(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <label className="text-sm font-semibold">Apply Dynamic Override</label>
            </div>
            {override && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold mb-1 block">Override Rate ($)</label>
                  <input
                    type="number"
                    value={formData.override_rate || 0}
                    onChange={(e) => setFormData({ ...formData, override_rate: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-lg text-sm"
                    style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1 block">Override Reason</label>
                  <textarea
                    value={formData.override_reason || ""}
                    onChange={(e) => setFormData({ ...formData, override_reason: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg text-sm"
                    rows={3}
                    style={{ background: "var(--input)", border: "1px solid var(--input-border)" }}
                  />
                </div>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Override takes effect immediately and replaces base rate in customer-facing search
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-semibold"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg font-semibold"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              color: "var(--accent-foreground)",
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
