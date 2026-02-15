"use client";

import { useState, useCallback } from "react";
import { AdminAllDocuments } from "@/components/voltuswave/admin-all-documents";

type ToastItem = { id: number; msg: string; type: string };

function useToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p: ToastItem[]) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p: ToastItem[]) => p.filter((t: ToastItem) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminDocumentsPage() {
  const { add: showToast } = useToasts();

  return <AdminAllDocuments showToast={showToast} />;
}
