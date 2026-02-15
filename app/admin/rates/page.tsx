"use client";

import { useState, useCallback } from "react";
import { AdminRateManagement } from "@/components/voltuswave/admin-rate-management";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminRatesPage() {
  const { add: showToast } = useToasts();

  return <AdminRateManagement showToast={showToast} />;
}
