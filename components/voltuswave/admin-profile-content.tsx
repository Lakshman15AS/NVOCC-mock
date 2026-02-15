"use client";

import { useState } from "react";
import { User, Mail, Shield, Clock, Save } from "lucide-react";

function useToast() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: string }[]>([]);
  const addToast = (message: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  };
  return { toasts, addToast };
}

function ToastContainer({ toasts }: { toasts: { id: number; message: string; type: string }[] }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="rounded-xl px-4 py-3 text-sm font-medium"
          style={{
            background: t.type === "success" ? "var(--success)" : "var(--accent)",
            color: "#FFFFFF",
            boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

export function AdminProfileContent() {
  const { toasts, addToast } = useToast();
  const [name, setName] = useState("Priya Sharma");
  const [email] = useState("priya@voltuswave.com");
  const [role] = useState("Super Admin");
  const [lastLogin, setLastLogin] = useState("Feb 14, 2026, 9:45 AM");
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    addToast("Profile updated successfully", "success");
  };

  return (
    <div>
      <ToastContainer toasts={toasts} />

      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{
              background: "var(--accent)",
              color: "var(--accent-foreground)",
              boxShadow: "0 4px 16px var(--glow-accent)",
            }}
          >
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--foreground)" }}>
              Profile
            </h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Your admin profile and account details
            </p>
          </div>
        </div>
      </div>

      <div
        className="rounded-xl overflow-hidden max-w-2xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div className="h-1" style={{ background: "var(--accent)" }} />
        <div className="p-4 md:p-6">
          <div className="flex items-center gap-2.5 mb-6">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: "var(--accent-bg)", color: "var(--accent)" }}
            >
              <User className="h-4 w-4" />
            </div>
            <h3 className="text-base font-bold" style={{ color: "var(--foreground)" }}>
              Personal Information
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium block mb-1" style={{ color: "var(--muted-foreground)" }}>
                Full Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm border transition-colors"
                  style={{
                    background: "var(--background)",
                    borderColor: "var(--border)",
                    color: "var(--foreground)",
                  }}
                />
              ) : (
                <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  {name}
                </p>
              )}
            </div>
            <div>
              <label className="text-xs font-medium block mb-1 flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
                <Mail className="h-3.5 w-3.5" />
                Email
              </label>
              <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                {email}
              </p>
              <p className="text-[11px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                Email cannot be changed
              </p>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1 flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
                <Shield className="h-3.5 w-3.5" />
                Role
              </label>
              <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                {role}
              </p>
            </div>
            <div>
              <label className="text-xs font-medium block mb-1 flex items-center gap-1.5" style={{ color: "var(--muted-foreground)" }}>
                <Clock className="h-3.5 w-3.5" />
                Last login
              </label>
              <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                {lastLogin}
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all"
                  style={{
                    background: "var(--accent)",
                    color: "var(--accent-foreground)",
                  }}
                >
                  <Save className="h-4 w-4" />
                  Save
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl px-4 py-2 text-sm font-medium transition-all"
                  style={{
                    background: "var(--muted)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="rounded-xl px-4 py-2 text-sm font-medium transition-all"
                style={{
                  background: "var(--muted)",
                  color: "var(--foreground)",
                }}
              >
                Edit profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
