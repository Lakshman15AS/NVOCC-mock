"use client";

import { useState } from "react";
import { Plus, Edit2, Trash2, AlertCircle } from "lucide-react";
import { SEED_TRUCK_RATES, type TruckRate, isRateActive, isRateExpired } from "@/lib/admin-rates-data";
import { CONTAINER_TYPES } from "@/lib/rate-data";

interface AdminTruckRatesProps {
  showToast?: (msg: string, type?: string) => void;
}

const TRUCK_STATUSES = ["All", "Active", "Expired"];

export function AdminTruckRates({ showToast }: AdminTruckRatesProps) {
  const [truckRates, setTruckRates] = useState<TruckRate[]>(SEED_TRUCK_RATES);

  // Truck filter state
  const [truckOrigin, setTruckOrigin] = useState("");
  const [truckDest, setTruckDest] = useState("");
  const [truckContainer, setTruckContainer] = useState("");
  const [truckStatus, setTruckStatus] = useState("All");
  const [truckEditOpen, setTruckEditOpen] = useState(false);
  const [truckEdit, setTruckEdit] = useState<TruckRate | null>(null);

  // Filter truck rates
  const filteredTruckRates = truckRates.filter((r) => {
    if (truckOrigin && !r.origin_location.includes(truckOrigin)) return false;
    if (truckDest && !r.destination_location.includes(truckDest)) return false;
    if (truckContainer && r.container_type !== truckContainer) return false;
    if (truckStatus === "Active" && !isRateActive(r)) return false;
    if (truckStatus === "Expired" && !isRateExpired(r)) return false;
    return true;
  });

  const handleDeleteTruckRate = (id: string) => {
    if (confirm("Delete this rate?")) {
      setTruckRates((p) => p.filter((r) => r.rate_id !== id));
      showToast?.("Rate deleted", "info");
    }
  };

  const handleSaveTruckRate = (rate: TruckRate) => {
    if (truckEdit) {
      setTruckRates((p) => p.map((r) => (r.rate_id === rate.rate_id ? rate : r)));
      showToast?.("Rate updated", "success");
    } else {
      setTruckRates((p) => [...p, { ...rate, rate_id: `TR_${Date.now()}` }]);
      showToast?.("Rate created", "success");
    }
    setTruckEditOpen(false);
    setTruckEdit(null);
  };

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
          Truck Rates
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Manage truck freight rates and pricing
        </p>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {/* Header with buttons */}
        <div className="flex items-center justify-between">
          <div className="flex-1" />
          <button
            onClick={() => {
              setTruckEdit(null);
              setTruckEditOpen(true);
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

        {/* Filters */}
        <div
          className="rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-4"
          style={{
            background: "var(--surface-card)",
            border: "1px solid var(--card-border)",
          }}
        >
          <select
            value={truckStatus}
            onChange={(e) => setTruckStatus(e.target.value)}
            className="px-3 py-2 rounded-lg text-sm"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          >
            {TRUCK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={truckOrigin}
            onChange={(e) => setTruckOrigin(e.target.value)}
            placeholder="Filter by origin"
            className="px-3 py-2 rounded-lg text-sm"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          />
          <input
            type="text"
            value={truckDest}
            onChange={(e) => setTruckDest(e.target.value)}
            placeholder="Filter by destination"
            className="px-3 py-2 rounded-lg text-sm"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          />
          <select
            value={truckContainer}
            onChange={(e) => setTruckContainer(e.target.value)}
            className="px-3 py-2 rounded-lg text-sm"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
          >
            <option value="">All Container Types</option>
            {CONTAINER_TYPES.map((ct) => (
              <option key={ct.code} value={ct.code}>
                {ct.code}
              </option>
            ))}
          </select>
        </div>

        {/* Rates Table */}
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
                <th className="px-4 py-3 text-left font-semibold">Origin</th>
                <th className="px-4 py-3 text-left font-semibold">Destination</th>
                <th className="px-4 py-3 text-left font-semibold">Container</th>
                <th className="px-4 py-3 text-right font-semibold">Rate ($)</th>
                <th className="px-4 py-3 text-left font-semibold">Valid Period</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-center font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--glass-border)" }}>
              {filteredTruckRates.map((rate) => {
                const isActive = isRateActive(rate);
                const isExpired = isRateExpired(rate);

                return (
                  <tr
                    key={rate.rate_id}
                    className="hover:bg-surface-table-hover transition-colors"
                    style={{ borderColor: "var(--glass-border)" }}
                  >
                    <td className="px-4 py-3">{rate.origin_location}</td>
                    <td className="px-4 py-3">{rate.destination_location}</td>
                    <td className="px-4 py-3 font-mono">{rate.container_type}</td>
                    <td className="px-4 py-3 text-right font-mono font-semibold">${rate.rate_per_unit}</td>
                    <td className="px-4 py-3 text-sm">
                      <div>
                        {rate.valid_from} to {rate.valid_to}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        {isActive && (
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
                            setTruckEdit(rate);
                            setTruckEditOpen(true);
                          }}
                          className="p-1.5 rounded hover:bg-surface-table-hover"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDeleteTruckRate(rate.rate_id)} className="p-1.5 rounded hover:bg-surface-table-hover">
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
        {truckEditOpen && (
          <TruckRateFormModal
            rate={truckEdit}
            onSave={handleSaveTruckRate}
            onClose={() => {
              setTruckEditOpen(false);
              setTruckEdit(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

function TruckRateFormModal({
  rate,
  onSave,
  onClose,
}: {
  rate: TruckRate | null;
  onSave: (rate: TruckRate) => void;
  onClose: () => void;
}) {
  const [formData, setFormData] = useState<TruckRate>(
    rate || {
      rate_id: "",
      origin_location: "",
      destination_location: "",
      container_type: "",
      rate_per_unit: 0,
      valid_from: new Date().toISOString().split("T")[0],
      valid_to: new Date().toISOString().split("T")[0],
      is_active: true,
      created_by: "Admin",
    }
  );

  const [errors, setErrors] = useState<string[]>([]);

  const validate = () => {
    const errs: string[] = [];
    if (!formData.origin_location) errs.push("Origin is required");
    if (!formData.destination_location) errs.push("Destination is required");
    if (!formData.container_type) errs.push("Container type is required");
    if (formData.rate_per_unit <= 0) errs.push("Rate must be greater than 0");
    if (!formData.valid_from) errs.push("Valid from date is required");
    if (!formData.valid_to) errs.push("Valid to date is required");
    if (new Date(formData.valid_from) > new Date(formData.valid_to))
      errs.push("Valid from date must be before valid to date");
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (errs.length === 0) {
      onSave(formData);
    } else {
      setErrors(errs);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="w-full max-w-2xl rounded-xl shadow-xl"
        style={{ background: "var(--popover)", border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-xl font-bold">{rate ? "Edit Truck Rate" : "Add Truck Rate"}</h2>
        </div>

        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {errors.length > 0 && (
            <div className="p-3 rounded-lg" style={{ background: "rgba(220,38,38,0.1)", borderColor: "rgba(220,38,38,0.25)" }}>
              <p style={{ color: "var(--error)" }} className="text-sm font-semibold mb-2">
                Please fix the following errors:
              </p>
              <ul className="space-y-1">
                {errors.map((err, i) => (
                  <li key={i} style={{ color: "var(--error)" }} className="text-sm">
                    • {err}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Origin</label>
              <input
                type="text"
                value={formData.origin_location}
                onChange={(e) => setFormData({ ...formData, origin_location: e.target.value })}
                placeholder="City, Country"
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Destination</label>
              <input
                type="text"
                value={formData.destination_location}
                onChange={(e) => setFormData({ ...formData, destination_location: e.target.value })}
                placeholder="City, Country"
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Container Type</label>
              <select
                value={formData.container_type}
                onChange={(e) => setFormData({ ...formData, container_type: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              >
                <option value="">Select...</option>
                {CONTAINER_TYPES.map((ct) => (
                  <option key={ct.code} value={ct.code}>
                    {ct.code}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Rate ($)</label>
              <input
                type="number"
                value={formData.rate_per_unit}
                onChange={(e) => setFormData({ ...formData, rate_per_unit: parseFloat(e.target.value) })}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Valid From</label>
              <input
                type="date"
                value={formData.valid_from}
                onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Valid To</label>
              <input
                type="date"
                value={formData.valid_to}
                onChange={(e) => setFormData({ ...formData, valid_to: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border)",
                  color: "var(--foreground)",
                }}
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex gap-3 justify-end" style={{ borderColor: "var(--border)" }}>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-semibold"
            style={{
              background: "var(--glass-bg)",
              border: "1px solid var(--glass-border)",
              color: "var(--foreground)",
            }}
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
            {rate ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
