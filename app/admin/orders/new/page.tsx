"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AdminOrderForm } from "@/components/voltuswave/admin-order-form";
import type { FullOrder } from "@/lib/admin-orders-data";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function NewOrderPage() {
  const router = useRouter();
  const { add: showToast } = useToasts();

  const handleSave = (orderData: Partial<FullOrder>) => {
    showToast(`Order created successfully.`, "success");
    router.push("/admin/orders");
  };

  const handleSaveAndNew = (orderData: Partial<FullOrder>) => {
    showToast(`Order created. Form reset for next order.`, "success");
  };

  const handleCancel = () => {
    router.push("/admin/orders");
  };

  return (
    <AdminOrderForm
      onSave={handleSave}
      onSaveAndNew={handleSaveAndNew}
      onCancel={handleCancel}
      showToast={showToast}
    />
  );
}
