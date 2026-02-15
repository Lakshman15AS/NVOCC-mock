"use client";

import { useState, useMemo } from "react";
import { Plus, ArrowUp, ArrowDown, Edit2, GripVertical, Lock, Shield } from "lucide-react";

interface Commodity {
  id: string;
  name: string;
  displayOrder: number;
  status: "Active" | "Inactive";
  ordersUsing: number;
}

const SEED_COMMODITIES: Commodity[] = [
  { id: "CMD-001", name: "General Cargo", displayOrder: 1, status: "Active", ordersUsing: 45 },
  { id: "CMD-002", name: "Textiles & Garments", displayOrder: 2, status: "Active", ordersUsing: 32 },
  { id: "CMD-003", name: "Electronics & Components", displayOrder: 3, status: "Active", ordersUsing: 28 },
  { id: "CMD-004", name: "Auto Parts & Machinery", displayOrder: 4, status: "Active", ordersUsing: 22 },
  { id: "CMD-005", name: "Chemicals (Non-Hazardous)", displayOrder: 5, status: "Active", ordersUsing: 18 },
  { id: "CMD-006", name: "Chemicals (Hazardous)", displayOrder: 6, status: "Active", ordersUsing: 8 },
  { id: "CMD-007", name: "Food & Beverages", displayOrder: 7, status: "Active", ordersUsing: 15 },
  { id: "CMD-008", name: "Frozen & Perishable", displayOrder: 8, status: "Active", ordersUsing: 12 },
  { id: "CMD-009", name: "Pharmaceuticals", displayOrder: 9, status: "Active", ordersUsing: 10 },
  { id: "CMD-010", name: "Agricultural Products", displayOrder: 10, status: "Active", ordersUsing: 20 },
  { id: "CMD-011", name: "Handicrafts & Furniture", displayOrder: 11, status: "Active", ordersUsing: 7 },
  { id: "CMD-012", name: "Raw Materials & Minerals", displayOrder: 12, status: "Inactive", ordersUsing: 3 },
];

interface AdminCommodityListProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminCommodityList({ showToast }: AdminCommodityListProps) {
  const [commodities, setCommodities] = useState<Commodity[]>(SEED_COMMODITIES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCommodity, setEditingCommodity] = useState<Commodity | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    show: boolean;
    commodity: Commodity | null;
    action: "deactivate" | "activate";
  }>({ show: false, commodity: null, action: "deactivate" });
  const [reorderingId, setReorderingId] = useState<string | null>(null);

  // Summary stats
  const activeCount = useMemo(() => commodities.filter((c) => c.status === "Active").length, [commodities]);
  const inactiveCount = useMemo(() => commodities.filter((c) => c.status === "Inactive").length, [commodities]);
  const totalOrders = useMemo(() => commodities.reduce((sum, c) => sum + c.ordersUsing, 0), [commodities]);

  // Sort by display order
  const sortedCommodities = useMemo(() => {
    return [...commodities].sort((a, b) => a.displayOrder - b.displayOrder);
  }, [commodities]);

  const handleMoveUp = (commodity: Commodity) => {
    const currentIndex = sortedCommodities.findIndex((c) => c.id === commodity.id);
    if (currentIndex <= 0) return;

    const prevCommodity = sortedCommodities[currentIndex - 1];
    
    setReorderingId(commodity.id);
    
    setCommodities((prev) =>
      prev.map((c) => {
        if (c.id === commodity.id) return { ...c, displayOrder: prevCommodity.displayOrder };
        if (c.id === prevCommodity.id) return { ...c, displayOrder: commodity.displayOrder };
        return c;
      })
    );

    setTimeout(() => setReorderingId(null), 300);
    showToast("Display order updated", "success");
  };

  const handleMoveDown = (commodity: Commodity) => {
    const currentIndex = sortedCommodities.findIndex((c) => c.id === commodity.id);
    if (currentIndex >= sortedCommodities.length - 1) return;

    const nextCommodity = sortedCommodities[currentIndex + 1];
    
    setReorderingId(commodity.id);
    
    setCommodities((prev) =>
      prev.map((c) => {
        if (c.id === commodity.id) return { ...c, displayOrder: nextCommodity.displayOrder };
        if (c.id === nextCommodity.id) return { ...c, displayOrder: commodity.displayOrder };
        return c;
      })
    );

    setTimeout(() => setReorderingId(null), 300);
    showToast("Display order updated", "success");
  };

  const handleDeactivate = (commodity: Commodity) => {
    setConfirmAction({ show: true, commodity, action: "deactivate" });
  };

  const handleActivate = (commodity: Commodity) => {
    setConfirmAction({ show: true, commodity, action: "activate" });
  };

  const confirmToggleStatus = () => {
    if (!confirmAction.commodity) return;

    const newStatus = confirmAction.action === "activate" ? "Active" : "Inactive";
    setCommodities((prev) =>
      prev.map((c) =>
        c.id === confirmAction.commodity!.id ? { ...c, status: newStatus } : c
      )
    );

    showToast(
      `Commodity ${confirmAction.action === "activate" ? "activated" : "deactivated"}`,
      "success"
    );
    setConfirmAction({ show: false, commodity: null, action: "deactivate" });
  };

  const handleEdit = (commodity: Commodity) => {
    setEditingCommodity(commodity);
    setShowEditModal(true);
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
              Commodity List
            </h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Manage commodity categories for rate search and orders
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-lg font-medium text-white flex items-center gap-2 transition-all hover:scale-105"
            style={{ background: "var(--accent)" }}
          >
            <Plus className="w-4 h-4" />
            Add Commodity
          </button>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mt-3"
          style={{ background: "rgba(139, 92, 246, 0.1)", color: "#8B5CF6" }}
        >
          <Shield className="w-3 h-3" />
          Super Admin Only
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div
          className="p-4 rounded-lg border"
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="text-sm mb-1" style={{ color: "var(--muted-foreground)" }}>
            Active
          </div>
          <div className="text-3xl font-bold" style={{ color: "#10B981" }}>
            {activeCount}
          </div>
        </div>
        <div
          className="p-4 rounded-lg border"
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="text-sm mb-1" style={{ color: "var(--muted-foreground)" }}>
            Inactive
          </div>
          <div className="text-3xl font-bold" style={{ color: "#64748B" }}>
            {inactiveCount}
          </div>
        </div>
        <div
          className="p-4 rounded-lg border"
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="text-sm mb-1" style={{ color: "var(--muted-foreground)" }}>
            Total Orders Using
          </div>
          <div className="text-3xl font-bold" style={{ color: "var(--accent)" }}>
            {totalOrders}
          </div>
        </div>
      </div>

      {/* Table */}
      {sortedCommodities.length === 0 ? (
        <div
          className="text-center py-16 rounded-lg border"
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
          }}
        >
          <p style={{ color: "var(--muted-foreground)" }}>
            No commodities configured yet. Add your first commodity category.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--border)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--muted)", borderColor: "var(--border)" }}>
                <th className="px-6 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  ORDER
                </th>
                <th className="px-6 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  NAME
                </th>
                <th className="px-6 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  STATUS
                </th>
                <th className="px-6 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  ORDERS USING
                </th>
                <th className="px-6 py-3 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedCommodities.map((commodity, index) => (
                <tr
                  key={commodity.id}
                  className="border-t transition-all duration-300"
                  style={{
                    borderColor: "var(--border)",
                    background: reorderingId === commodity.id ? "var(--surface-table-hover)" : "transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (reorderingId !== commodity.id) {
                      e.currentTarget.style.background = "var(--surface-table-hover)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (reorderingId !== commodity.id) {
                      e.currentTarget.style.background = "transparent";
                    }
                  }}
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <GripVertical className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                      <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>
                        {commodity.displayOrder}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3 font-semibold" style={{ color: "var(--foreground)" }}>
                    {commodity.name}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className="px-2 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: commodity.status === "Active" ? "#D1FAE5" : "#F3F4F6",
                        color: commodity.status === "Active" ? "#065F46" : "#64748B",
                      }}
                    >
                      {commodity.status}
                    </span>
                  </td>
                  <td className="px-6 py-3" style={{ color: "var(--muted-foreground)" }}>
                    {commodity.ordersUsing}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(commodity)}
                        className="px-2 py-1 rounded text-xs font-medium hover:opacity-80 transition-opacity"
                        style={{ background: "var(--accent)", color: "#FFF" }}
                      >
                        Edit
                      </button>
                      {commodity.status === "Active" ? (
                        <button
                          onClick={() => handleDeactivate(commodity)}
                          className="px-2 py-1 rounded text-xs font-medium hover:opacity-80 transition-opacity"
                          style={{ background: "#64748B", color: "#FFF" }}
                        >
                          Deactivate
                        </button>
                      ) : (
                        <button
                          onClick={() => handleActivate(commodity)}
                          className="px-2 py-1 rounded text-xs font-medium hover:opacity-80 transition-opacity"
                          style={{ background: "#10B981", color: "#FFF" }}
                        >
                          Activate
                        </button>
                      )}
                      <button
                        onClick={() => handleMoveUp(commodity)}
                        disabled={index === 0}
                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                      </button>
                      <button
                        onClick={() => handleMoveDown(commodity)}
                        disabled={index === sortedCommodities.length - 1}
                        className="p-1 rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" style={{ color: "var(--foreground)" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Commodity Modal */}
      <AddCommodityModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(name) => {
          const maxOrder = Math.max(...commodities.map((c) => c.displayOrder), 0);
          const newCommodity: Commodity = {
            id: `CMD-${String(commodities.length + 1).padStart(3, "0")}`,
            name,
            displayOrder: maxOrder + 1,
            status: "Active",
            ordersUsing: 0,
          };
          setCommodities((prev) => [...prev, newCommodity]);
          showToast(`Commodity '${name}' added`, "success");
          setShowAddModal(false);
        }}
        existingNames={commodities.map((c) => c.name.toLowerCase())}
      />

      {/* Edit Commodity Modal */}
      {editingCommodity && (
        <EditCommodityModal
          show={showEditModal}
          commodity={editingCommodity}
          onClose={() => {
            setShowEditModal(false);
            setEditingCommodity(null);
          }}
          onSave={(updatedName, updatedStatus) => {
            setCommodities((prev) =>
              prev.map((c) =>
                c.id === editingCommodity.id
                  ? { ...c, name: updatedName, status: updatedStatus }
                  : c
              )
            );
            showToast("Commodity updated", "success");
            setShowEditModal(false);
            setEditingCommodity(null);
          }}
          existingNames={commodities
            .filter((c) => c.id !== editingCommodity.id)
            .map((c) => c.name.toLowerCase())}
        />
      )}

      {/* Confirmation Modal */}
      {confirmAction.show && confirmAction.commodity && (
        <ConfirmationModal
          show={confirmAction.show}
          commodity={confirmAction.commodity}
          action={confirmAction.action}
          onConfirm={confirmToggleStatus}
          onCancel={() => setConfirmAction({ show: false, commodity: null, action: "deactivate" })}
        />
      )}
    </div>
  );
}

// Add Commodity Modal Component
interface AddCommodityModalProps {
  show: boolean;
  onClose: () => void;
  onAdd: (name: string) => void;
  existingNames: string[];
}

function AddCommodityModal({ show, onClose, onAdd, existingNames }: AddCommodityModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters");
      return;
    }
    if (existingNames.includes(name.trim().toLowerCase())) {
      setError("A commodity with this name already exists");
      return;
    }
    onAdd(name.trim());
    setName("");
    setError("");
  };

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6 rounded-lg border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          Add Commodity
        </h3>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            className="w-full px-3 py-2 rounded-lg border"
            style={{
              background: "var(--input)",
              borderColor: error ? "#EF4444" : "var(--border)",
              color: "var(--foreground)",
            }}
            placeholder="Enter commodity name"
          />
          {error && (
            <p className="text-xs mt-1" style={{ color: "#EF4444" }}>
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-medium transition-colors"
            style={{
              background: "var(--muted)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg font-medium text-white transition-all hover:scale-105"
            style={{ background: "var(--accent)" }}
          >
            Add Commodity
          </button>
        </div>
      </div>
    </div>
  );
}

// Edit Commodity Modal Component
interface EditCommodityModalProps {
  show: boolean;
  commodity: Commodity;
  onClose: () => void;
  onSave: (name: string, status: "Active" | "Inactive") => void;
  existingNames: string[];
}

function EditCommodityModal({ show, commodity, onClose, onSave, existingNames }: EditCommodityModalProps) {
  const [name, setName] = useState(commodity.name);
  const [status, setStatus] = useState<"Active" | "Inactive">(commodity.status);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters");
      return;
    }
    if (existingNames.includes(name.trim().toLowerCase())) {
      setError("A commodity with this name already exists");
      return;
    }
    onSave(name.trim(), status);
  };

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6 rounded-lg border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          Edit Commodity
        </h3>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            className="w-full px-3 py-2 rounded-lg border"
            style={{
              background: "var(--input)",
              borderColor: error ? "#EF4444" : "var(--border)",
              color: "var(--foreground)",
            }}
          />
          {error && (
            <p className="text-xs mt-1" style={{ color: "#EF4444" }}>
              {error}
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
            Status
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setStatus("Active")}
              className="flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: status === "Active" ? "#10B981" : "var(--muted)",
                color: status === "Active" ? "#FFF" : "var(--foreground)",
              }}
            >
              Active
            </button>
            <button
              onClick={() => setStatus("Inactive")}
              className="flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: status === "Inactive" ? "#64748B" : "var(--muted)",
                color: status === "Inactive" ? "#FFF" : "var(--foreground)",
              }}
            >
              Inactive
            </button>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-medium transition-colors"
            style={{
              background: "var(--muted)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg font-medium text-white transition-all hover:scale-105"
            style={{ background: "var(--accent)" }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// Confirmation Modal Component
interface ConfirmationModalProps {
  show: boolean;
  commodity: Commodity;
  action: "deactivate" | "activate";
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmationModal({ show, commodity, action, onConfirm, onCancel }: ConfirmationModalProps) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md p-6 rounded-lg border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          {action === "activate" ? "Activate" : "Deactivate"} Commodity
        </h3>

        <p className="mb-6" style={{ color: "var(--foreground)" }}>
          {action === "deactivate" ? (
            commodity.ordersUsing > 0 ? (
              <>
                Deactivate <strong>{commodity.name}</strong>? It's currently used in{" "}
                <strong>{commodity.ordersUsing}</strong> orders. It will be hidden from new orders but
                preserved in existing data.
              </>
            ) : (
              <>
                Deactivate <strong>{commodity.name}</strong>?
              </>
            )
          ) : (
            <>
              Activate <strong>{commodity.name}</strong>?
            </>
          )}
        </p>

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg font-medium transition-colors"
            style={{
              background: "var(--muted)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg font-medium text-white transition-all hover:scale-105"
            style={{
              background: action === "activate" ? "#10B981" : "#64748B",
            }}
          >
            {action === "activate" ? "Activate" : "Deactivate"}
          </button>
        </div>
      </div>
    </div>
  );
}
