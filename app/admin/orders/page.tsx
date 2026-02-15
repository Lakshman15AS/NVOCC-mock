"use client";

import { useState, useCallback } from "react";
import { AdminOrderList } from "@/components/voltuswave/admin-order-list";
import { AdminOrderForm } from "@/components/voltuswave/admin-order-form";
import { SEED_ORDERS, type FullOrder } from "@/lib/admin-orders-data";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<FullOrder[]>(SEED_ORDERS);
  const [editOrderModal, setEditOrderModal] = useState<FullOrder | null>(null);
  const { toasts, add: showToast } = useToasts();

  const handleCreateOrder = () => {
    router.push("/admin/orders/new");
  };

  const handleEditOrder = (order: FullOrder) => {
    setEditOrderModal(order);
  };

  const handleTrackOrder = (order: FullOrder) => {
    router.push(`/admin/tracking?orderId=${encodeURIComponent(order.id)}`);
  };

  const handleCancelOrder = (orderId: string, reason: string) => {
    setOrders(prev => prev.map(o =>
      o.id === orderId ? {
        ...o, status: "Cancelled" as const, cancellationReason: reason,
        statusHistory: [...o.statusHistory, { status: "Cancelled", date: "2026-02-14", note: `Cancelled: ${reason}`, by: "Priya Sharma" }],
      } : o
    ));
  };

  const handleSaveFromEdit = (orderData: Partial<FullOrder>) => {
    if (!editOrderModal || !orderData.id) return;
    setOrders(prev => prev.map(o => o.id === orderData.id ? { ...o, ...orderData } as FullOrder : o));
    showToast("Order updated successfully.", "success");
    setEditOrderModal(null);
  };

  const handleSaveAndNewFromEdit = (orderData: Partial<FullOrder>) => {
    handleSaveFromEdit(orderData);
    showToast("Order updated. You can create a new order from the list.", "info");
  };

  const handleCloseEditModal = () => {
    setEditOrderModal(null);
  };

  return (
    <>
      <AdminOrderList
        orders={orders}
        onCreateOrder={handleCreateOrder}
        onEditOrder={handleEditOrder}
        onTrackOrder={handleTrackOrder}
        onCancelOrder={handleCancelOrder}
        showToast={showToast}
      />

      {/* Edit Order Modal */}
      {editOrderModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
          style={{ background: "var(--surface-overlay)", backdropFilter: "blur(6px)" }}
          onClick={handleCloseEditModal}
        >
          <div
            className="relative w-full max-w-3xl my-8 rounded-xl overflow-hidden"
            style={{
              background: "var(--popover)",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseEditModal}
              className="absolute top-4 right-4 z-10 p-2 rounded-lg transition-colors"
              style={{ color: "var(--muted-foreground)" }}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="p-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
              <AdminOrderForm
                editOrder={editOrderModal}
                onSave={handleSaveFromEdit}
                onSaveAndNew={handleSaveAndNewFromEdit}
                onCancel={handleCloseEditModal}
                showToast={showToast}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
