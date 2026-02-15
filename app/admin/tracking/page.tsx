"use client";

import { useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { AdminTracking } from "@/components/voltuswave/admin-tracking";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminTrackingPage() {
  const searchParams = useSearchParams();
  const orderIdFromUrl = searchParams.get("orderId") ?? undefined;
  const { add: showToast } = useToasts();

  return <AdminTracking showToast={showToast} initialOrderId={orderIdFromUrl} />;
}
