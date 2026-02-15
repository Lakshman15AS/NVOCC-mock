"use client";

import { useState, useCallback } from "react";
import { AdminTruckRates } from "@/components/voltuswave/admin-truck-rates";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminTruckRatesPage() {
  const { add: showToast } = useToasts();

  return <AdminTruckRates showToast={showToast} />;
}
