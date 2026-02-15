"use client";

import { useState, useCallback } from "react";
import { Upload, Download, CheckCircle2, ChevronDown } from "lucide-react";

function useToasts() {
  const [toasts, setToasts] = useState<{ id: number; msg: string; type: string }[]>([]);
  const add = useCallback((msg: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);
  return { toasts, add };
}

export function AdminBulkUpload() {
  const { add: showToast } = useToasts();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResults, setUploadResults] = useState<{ success: number; errors: number; details?: any } | null>(null);

  const handleSimulateUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setUploadResults({
            success: 8,
            errors: 3,
            details: {
              successful: [
                { orderId: "ORD-20260145", newStatus: "In Transit", container: "TEMU1234561" },
                { orderId: "ORD-20260146", newStatus: "Arrived", container: "TEMU1234562" },
                { orderId: "ORD-20260147", newStatus: "Delivered", container: "TEMU1234563" },
                { orderId: "ORD-20260148", newStatus: "In Transit", container: "TEMU1234564" },
                { orderId: "ORD-20260149", newStatus: "Arrived", container: "TEMU1234565" },
                { orderId: "ORD-20260150", newStatus: "In Transit", container: "TEMU1234566" },
                { orderId: "ORD-20260151", newStatus: "Delivered", container: "TEMU1234567" },
                { orderId: "ORD-20260152", newStatus: "Arrived", container: "TEMU1234568" },
              ],
              errors: [
                { orderId: "ORD-20260153", reason: "Invalid status transition", container: "TEMU1234569" },
                { orderId: "ORD-20260154", reason: "Order not found", container: "TEMU1234570" },
                { orderId: "ORD-20260155", reason: "Missing required field: eventDate", container: "TEMU1234571" },
              ],
            },
          });
          showToast("Bulk upload completed!", "success");
          return p;
        }
        return p + 10;
      });
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
          Bulk Upload
        </h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Upload an Excel file to update tracking for multiple shipments at once
        </p>
      </div>

      {/* Instructions */}
      <div
        className="rounded-xl p-5"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <p className="text-sm" style={{ color: "var(--foreground)" }}>
          Upload an Excel file to update tracking for multiple shipments at once.
        </p>
        <button
          onClick={() => showToast("Template downloaded to Downloads folder", "info")}
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium"
          style={{ color: "var(--accent)" }}
        >
          <Download className="h-4 w-4" />
          Download Template
        </button>
      </div>

      {/* Upload Zone */}
      <div
        className="rounded-xl p-8 border-2 text-center transition-all duration-200 cursor-pointer"
        style={{
          borderStyle: "dashed",
          borderColor: "rgba(251,146,60,0.5)",
          background: "rgba(251,146,60,0.03)",
        }}
        onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault();
          showToast("File received. Processing...", "info");
          setTimeout(() => handleSimulateUpload(), 300);
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--warning)")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(251,146,60,0.5)")}
      >
        <Upload className="h-8 w-8 mx-auto mb-2" style={{ color: "var(--warning)" }} />
        <p className="text-sm font-medium">Drag and drop your Excel file here, or click to browse</p>
        <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
          Accepted: .xlsx, .xls — Max 500 rows
        </p>
      </div>

      {/* Simulate Upload Button */}
      <button
        onClick={handleSimulateUpload}
        className="w-full py-2.5 rounded-lg text-sm font-semibold"
        style={{
          background: "var(--accent)",
          color: "var(--accent-foreground)",
        }}
      >
        Simulate Upload
      </button>

      {/* Progress Bar */}
      {uploadProgress > 0 && uploadProgress < 100 && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs" style={{ color: "var(--muted-foreground)" }}>
            <span>Processing...</span>
            <span>{Math.round(uploadProgress)}%</span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ background: "var(--card)" }}
          >
            <div
              className="h-full animate-gradient-progress transition-all"
              style={{
                width: `${uploadProgress}%`,
                background: "linear-gradient(90deg, var(--accent), var(--accent-light))",
              }}
            />
          </div>
        </div>
      )}

      {/* Upload Results */}
      {uploadResults && (
        <div className="space-y-4">
          <div
            className="rounded-xl p-5 flex items-start gap-3"
            style={{
              background: "rgba(34,197,94,0.10)",
              border: "1px solid rgba(34,197,94,0.25)",
            }}
          >
            <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm">Upload processed!</p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                {uploadResults.success} rows processed successfully • {uploadResults.errors} rows had errors
              </p>
            </div>
          </div>

          {/* Success Details */}
          <ExpandableSection
            title={`✅ Successful (${uploadResults.success})`}
            items={uploadResults.details?.successful || []}
            renderItem={(item, idx) => (
              <div key={idx} className="flex justify-between py-1.5 text-xs" style={{ borderBottom: "1px solid var(--border)" }}>
                <span className="font-mono">{item.orderId}</span>
                <span style={{ color: "var(--muted-foreground)" }}>{item.container}</span>
                <span style={{ color: "var(--success)" }}>{item.newStatus}</span>
              </div>
            )}
          />

          {/* Error Details */}
          <ExpandableSection
            title={`❌ Errors (${uploadResults.errors})`}
            items={uploadResults.details?.errors || []}
            renderItem={(item, idx) => (
              <div key={idx} className="py-2 text-xs" style={{ borderBottom: "1px solid var(--border)" }}>
                <div className="flex justify-between">
                  <span className="font-mono">{item.orderId}</span>
                  <span style={{ color: "var(--error)" }}>{item.reason}</span>
                </div>
                <div style={{ color: "var(--muted-foreground)" }} className="text-[11px] mt-1">
                  {item.container}
                </div>
              </div>
            )}
          />

          <button
            onClick={() => showToast("Error report downloaded", "info")}
            className="w-full py-2 rounded-lg text-sm font-semibold"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              color: "var(--foreground)",
            }}
          >
            Download Error Report
          </button>
        </div>
      )}

      {/* Template Reference */}
      <div
        className="rounded-xl p-5"
        style={{
          background: "var(--surface-card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <p className="text-sm font-semibold mb-3">Template Format</p>
        <div className="overflow-x-auto text-xs">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["order_id", "container_number", "status", "date", "eta", "notes"].map(col => (
                  <th key={col} className="text-left py-1.5 px-2 font-semibold" style={{ color: "var(--accent)" }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="py-1.5 px-2 font-mono">ORD-20260145</td>
                <td className="py-1.5 px-2">TEMU1234561</td>
                <td className="py-1.5 px-2">In Transit</td>
                <td className="py-1.5 px-2">2026-02-14</td>
                <td className="py-1.5 px-2">2026-03-14</td>
                <td className="py-1.5 px-2">On schedule</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ExpandableSection({ title, items, renderItem }: { title: string; items: any[]; renderItem: (item: any, idx: number) => React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "var(--surface-card)",
        border: "1px solid var(--card-border)",
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors"
      >
        <span className="text-sm font-semibold">{title}</span>
        <ChevronDown
          className="h-4 w-4 transition-transform duration-200"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}
        />
      </button>
      {isOpen && (
        <div className="px-4 py-2 border-t" style={{ borderColor: "var(--border)" }}>
          <div className="space-y-1">{items.map(renderItem)}</div>
        </div>
      )}
    </div>
  );
}
