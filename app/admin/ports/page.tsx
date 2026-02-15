"use client";

import { useState, useCallback } from "react";
import { AdminPortDatabase } from "@/components/voltuswave/admin-port-database";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminPortsPage() {
  const { add: showToast } = useToasts();

  return <AdminPortDatabase showToast={showToast} />;
}
