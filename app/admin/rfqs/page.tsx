"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AdminRFQManagement } from "@/components/voltuswave/admin-rfq-management";
import { SEED_RFQS, type FullRFQ, type RFQStatus } from "@/lib/admin-orders-data";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export default function AdminRFQsPage() {
  const router = useRouter();
  const [rfqs, setRfqs] = useState<FullRFQ[]>(SEED_RFQS);
  const { add: showToast } = useToasts();

  const handleCreateOrderFromRFQ = (rfq: FullRFQ) => {
    setRfqs(prev => prev.map(r => r.id === rfq.id ? { ...r, status: "Converted" as RFQStatus } : r));
    showToast(`Pre-filling order from ${rfq.id}...`, "info");
    router.push("/admin/orders/new");
  };

  const handleUpdateRFQ = (id: string, status: RFQStatus) => {
    setRfqs(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  return (
    <AdminRFQManagement
      rfqs={rfqs}
      onCreateOrderFromRFQ={handleCreateOrderFromRFQ}
      onUpdateRFQ={handleUpdateRFQ}
      showToast={showToast}
    />
  );
}
