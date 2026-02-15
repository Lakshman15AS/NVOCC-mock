"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: number;
  type: ToastType;
  title: string;
  message: string;
  exiting?: boolean;
}

const toastConfig: Record<ToastType, { icon: React.ReactNode; accentColor: string; title: string; message: string }> = {
  success: {
    icon: <CheckCircle2 className="h-5 w-5" />,
    accentColor: "var(--success)",
    title: "Booking Confirmed",
    message: "Your shipment ORD-20260189 has been booked successfully.",
  },
  error: {
    icon: <XCircle className="h-5 w-5" />,
    accentColor: "var(--error)",
    title: "Payment Failed",
    message: "Unable to process payment. Please check your card details.",
  },
  warning: {
    icon: <AlertTriangle className="h-5 w-5" />,
    accentColor: "var(--warning)",
    title: "Rate Expiring Soon",
    message: "Your quoted rate will expire in 2 hours. Book now to secure.",
  },
  info: {
    icon: <Info className="h-5 w-5" />,
    accentColor: "var(--info)",
    title: "Shipment Update",
    message: "MSC Isabella has arrived at Jebel Ali port.",
  },
};

let toastId = 0;

export function SectionToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 200);
  }, []);

  const addToast = (type: ToastType) => {
    const id = ++toastId;
    const config = toastConfig[type];
    setToasts((prev) => [...prev, { id, type, title: config.title, message: config.message }]);
  };

  useEffect(() => {
    toasts.forEach((t) => {
      if (!t.exiting) {
        const timer = setTimeout(() => dismissToast(t.id), 3200);
        return () => clearTimeout(timer);
      }
    });
  }, [toasts, dismissToast]);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Toast Notifications</h2>

      <div className="flex flex-wrap gap-3">
        {(["success", "error", "warning", "info"] as ToastType[]).map((type) => (
          <button
            key={type}
            onClick={() => addToast(type)}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium capitalize backdrop-blur-md transition-all hover:scale-[1.02]"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: toastConfig[type].accentColor }}
          >
            {toastConfig[type].icon}
            {type}
          </button>
        ))}
      </div>

      {/* Toast Container */}
      <div className="fixed top-16 right-4 z-[60] flex flex-col gap-2 w-80">
        {toasts.map((t) => {
          const config = toastConfig[t.type];
          return (
            <div
              key={t.id}
              className={`relative flex overflow-hidden rounded-xl backdrop-blur-xl ${t.exiting ? "animate-toast-exit" : "animate-toast-enter"}`}
              style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}
            >
              {/* Accent bar */}
              <div className="w-1 shrink-0" style={{ background: config.accentColor }} />
              <div className="flex flex-1 items-start gap-3 p-3">
                <span style={{ color: config.accentColor }} className="mt-0.5 shrink-0">{config.icon}</span>
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>{t.title}</span>
                  <span className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{t.message}</span>
                </div>
                <button onClick={() => dismissToast(t.id)} className="shrink-0 rounded-md p-1 transition-colors" style={{ color: "var(--muted-foreground)" }}>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              {/* Progress bar */}
              {!t.exiting && (
                <div className="absolute bottom-0 left-1 right-0 h-[2px]">
                  <div className="h-full animate-progress-bar" style={{ background: config.accentColor, opacity: 0.5 }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
