"use client";

import { useState, useCallback } from "react";
import { AdminCustomerManagement } from "@/components/voltuswave/admin-customer-management";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminCustomersPage() {
  const { add: showToast } = useToasts();

  return <AdminCustomerManagement showToast={showToast} />;
}
