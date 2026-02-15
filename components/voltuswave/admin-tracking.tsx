"use client";

import { useState, useEffect } from "react";
import { AlertCircle, ArrowRight, Search } from "lucide-react";
import { SEED_ORDERS, type FullOrder, type OrderStatus } from "@/lib/admin-orders-data";

const STATUS_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  "Booked": ["In Transit", "Cancelled"],
  "In Transit": ["Arrived", "Cancelled"],
  "Arrived": ["Delivered", "Cancelled"],
  "Delivered": [],
  "Cancelled": [],
};

interface AdminTrackingProps {
  showToast: (msg: string, type: string) => void;
  initialOrderId?: string;
}

export function AdminTracking({ showToast, initialOrderId }: AdminTrackingProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<FullOrder | null>(null);
  const [formData, setFormData] = useState({ newStatus: "", eventDate: "", eta: "", notes: "" });
  const [orderUpdates, setOrderUpdates] = useState<Record<string, FullOrder>>({});
  const [simulateConflict, setSimulateConflict] = useState(false);

  useEffect(() => {
    if (initialOrderId && initialOrderId.trim()) {
      const order = SEED_ORDERS.find((o) => o.id === initialOrderId.trim());
      if (order) {
        setSearchQuery(order.id);
        setSelectedOrder(order);
        showToast(`Order ${order.id} loaded for tracking`, "info");
      } else {
        setSearchQuery(initialOrderId);
        setSelectedOrder(null);
      }
    }
  }, [initialOrderId, showToast]);

  const recentOrderIds = SEED_ORDERS.slice(0, 5).map(o => o.id);

  const handleSearch = () => {
    const order = SEED_ORDERS.find(o => o.id === searchQuery);
    if (order) {
      setSelectedOrder(order);
      showToast(`Order ${order.id} found!`, "info");
    } else {
      showToast("Order not found", "error");
      setSelectedOrder(null);
    }
  };

  const handleOrderPillClick = (orderId: string) => {
    setSearchQuery(orderId);
    const order = SEED_ORDERS.find(o => o.id === orderId);
    if (order) {
      setSelectedOrder(order);
      showToast(`Order ${order.id} selected!`, "info");
    }
  };

  const handleSubmitUpdate = () => {
    if (!selectedOrder || !formData.newStatus || !formData.eventDate) {
      showToast("Please fill in required fields", "error");
      return;
    }

    if (simulateConflict) {
      showToast("Conflict detected! Order modified by Vikram Singh 2 minutes ago", "warning");
      return;
    }

    const updated = {
      ...selectedOrder,
      status: formData.newStatus as OrderStatus,
      eta: formData.eta || selectedOrder.eta,
      statusHistory: [
        ...selectedOrder.statusHistory,
        {
          status: formData.newStatus as OrderStatus,
          date: formData.eventDate,
          note: formData.notes || "Tracking updated",
          by: "Priya Sharma",
        },
      ],
    };

    setOrderUpdates(prev => ({ ...prev, [selectedOrder.id]: updated }));
    showToast(`Tracking updated for ${selectedOrder.id} → ${formData.newStatus}. Customer notified via WhatsApp and email.`, "success");
    setFormData({ newStatus: "", eventDate: "", eta: "", notes: "" });
    setSelectedOrder({ ...updated });
  };



  const validTransitions = selectedOrder ? STATUS_TRANSITIONS[selectedOrder.status] : [];
  const currentDate = new Date().toISOString().split("T")[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
          Tracking Management
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Update order tracking statuses manually
        </p>
      </div>

      {/* Manual Update Content */}
      <div className="space-y-6">
          {/* Search */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Find Order</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search by Order ID"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSearch()}
                className="flex-1 rounded-lg px-4 py-2.5 text-sm"
                style={{
                  background: "var(--input)",
                  border: "1px solid var(--input-border-visible)",
                  color: "var(--foreground)",
                }}
              />
              <button
                onClick={handleSearch}
                className="px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: "var(--accent)",
                  color: "var(--accent-foreground)",
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 16px var(--glow-accent)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            {/* Recent pills */}
            <div className="flex flex-wrap gap-2">
              {recentOrderIds.map(id => (
                <button
                  key={id}
                  onClick={() => handleOrderPillClick(id)}
                  className="rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200"
                  style={{
                    background: "var(--glass-bg)",
                    border: "1px solid var(--glass-border)",
                    color: "var(--foreground)",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = "0 0 12px var(--glow-accent)";
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = "var(--glass-border)";
                  }}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Summary Card */}
              <div
                className="rounded-xl p-5 space-y-4"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>Order ID</p>
                    <p className="font-mono text-sm font-semibold">{selectedOrder.id}</p>
                  </div>
                  <div
                    className="px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: selectedOrder.status === "Booked" ? "rgba(59,130,246,0.15)" :
                        selectedOrder.status === "In Transit" ? "rgba(251,146,60,0.15)" :
                        selectedOrder.status === "Arrived" ? "rgba(168,85,247,0.15)" :
                        selectedOrder.status === "Delivered" ? "rgba(34,197,94,0.15)" : "rgba(107,114,128,0.15)",
                      color: selectedOrder.status === "Booked" ? "#3B82F6" :
                        selectedOrder.status === "In Transit" ? "#FB923C" :
                        selectedOrder.status === "Arrived" ? "#A855F7" :
                        selectedOrder.status === "Delivered" ? "#22C55E" : "#6B7280",
                    }}
                  >
                    {selectedOrder.status}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p style={{ color: "var(--muted-foreground)" }} className="text-xs">Route</p>
                    <p className="font-medium">{selectedOrder.originCode} → {selectedOrder.destCode}</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)" }} className="text-xs">ETA</p>
                    <p className="font-medium">{selectedOrder.eta || "N/A"}</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)" }} className="text-xs">Containers</p>
                    <p className="font-medium">{selectedOrder.containerType} × {selectedOrder.containerCount}</p>
                  </div>
                  <div>
                    <p style={{ color: "var(--muted-foreground)" }} className="text-xs">Customer</p>
                    <p className="font-medium">{selectedOrder.customer}</p>
                  </div>
                </div>
              </div>

              {/* Warning Banner */}
              <div
                className="rounded-lg p-4 flex items-start gap-3"
                style={{
                  background: "rgba(251,146,60,0.10)",
                  border: "1px solid rgba(251,146,60,0.25)",
                }}
              >
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0 animate-warning-pulse" />
                <div className="text-sm" style={{ color: "var(--foreground)" }}>
                  This will notify the customer via WhatsApp and email
                </div>
              </div>

              {/* Update Form */}
              <div
                className="rounded-xl p-5 space-y-4"
                style={{
                  background: "var(--surface-card)",
                  border: "1px solid var(--card-border)",
                }}
              >
                <div className="space-y-3">
                  <label className="block text-sm font-medium">New Status</label>
                  <select
                    value={formData.newStatus}
                    onChange={e => setFormData(prev => ({ ...prev, newStatus: e.target.value }))}
                    className="w-full rounded-lg px-3 py-2.5 text-sm"
                    style={{
                      background: "var(--input)",
                      border: "1px solid var(--input-border)",
                      color: "var(--foreground)",
                    }}
                  >
                    <option value="">Select new status...</option>
                    {validTransitions.length > 0 ? (
                      validTransitions.map(status => (
                        <option key={status} value={status}>
                          {selectedOrder.status} → {status}
                        </option>
                      ))
                    ) : (
                      <option disabled>{selectedOrder.status === "Delivered" ? "Order already delivered" : "No forward transitions available"}</option>
                    )}
                  </select>
                  {formData.newStatus && (
                    <div className="flex items-center gap-2 text-xs animate-status-arrow" style={{ color: "var(--accent)" }}>
                      {selectedOrder.status} <ArrowRight className="h-3 w-3" /> {formData.newStatus}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium">Event Date *</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={e => setFormData(prev => ({ ...prev, eventDate: e.target.value }))}
                    max={currentDate}
                    className="w-full rounded-lg px-3 py-2.5 text-sm"
                    style={{
                      background: "var(--input)",
                      border: "1px solid var(--input-border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                {formData.newStatus !== "Delivered" && (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium">Update ETA</label>
                    <input
                      type="date"
                      value={formData.eta}
                      onChange={e => setFormData(prev => ({ ...prev, eta: e.target.value }))}
                      className="w-full rounded-lg px-3 py-2.5 text-sm"
                      style={{
                        background: "var(--input)",
                        border: "1px solid var(--input-border)",
                        color: "var(--foreground)",
                      }}
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <label className="block text-sm font-medium">Notes (optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add any notes about this update..."
                    rows={3}
                    className="w-full rounded-lg px-3 py-2.5 text-sm resize-none"
                    style={{
                      background: "var(--input)",
                      border: "1px solid var(--input-border)",
                      color: "var(--foreground)",
                    }}
                  />
                </div>

                {/* Simulate Conflict toggle */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg" style={{ background: "rgba(251,146,60,0.06)" }}>
                  <input
                    type="checkbox"
                    checked={simulateConflict}
                    onChange={e => setSimulateConflict(e.target.checked)}
                    className="rounded"
                  />
                  <label className="text-xs font-medium" style={{ color: "var(--foreground)" }}>
                    Simulate Conflict (shows conflict dialog on save)
                  </label>
                </div>

                <button
                  onClick={handleSubmitUpdate}
                  className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{
                    background: "var(--accent)",
                    color: "var(--accent-foreground)",
                  }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 16px var(--glow-accent)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
                >
                  Submit Tracking Update
                </button>
              </div>

              {/* Tracking History */}
              {(orderUpdates[selectedOrder.id] || selectedOrder).statusHistory.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3">Tracking History for {selectedOrder.id}</h3>
                  <div className="space-y-0">
                    {[...(orderUpdates[selectedOrder.id] || selectedOrder).statusHistory].reverse().map((entry, idx) => (
                      <div
                        key={idx}
                        className="animate-tracking-slide relative flex gap-4 pb-4"
                        style={{ animationDelay: `${idx * 80}ms` }}
                      >
                        {/* Connecting line */}
                        {idx < ((orderUpdates[selectedOrder.id] || selectedOrder).statusHistory.length - 1) && (
                          <div
                            className="absolute left-1.5 top-6 bottom-0 w-0.5"
                            style={{
                              background: "linear-gradient(180deg, var(--accent), transparent)",
                            }}
                          />
                        )}
                        {/* Dot */}
                        <div
                          className="relative flex-shrink-0 mt-1"
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            background: "var(--accent)",
                            border: "2px solid var(--background)",
                            boxShadow: "0 0 8px var(--glow-accent)",
                          }}
                        />
                        {/* Content */}
                        <div
                          className="flex-1 rounded-lg p-3 text-sm"
                          style={{
                            background: "var(--surface-card)",
                            border: "1px solid var(--card-border)",
                          }}
                        >
                          <div className="font-mono font-semibold text-xs" style={{ color: "var(--accent)" }}>
                            {entry.status}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
                            <span>{entry.date}</span>
                            <span>•</span>
                            <span>by {entry.by}</span>
                          </div>
                          {entry.note && (
                            <p className="mt-2 text-xs">{entry.note}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
      </div>
    </div>
  );
}
