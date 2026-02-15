"use client";

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import {
  FileText,
  FileImage,
  FileSpreadsheet,
  Download,
  Eye,
  Upload,
  Plus,
  X,
  CheckCircle2,
  Clock,
  Search,
  ChevronUp,
  ChevronDown,
  File,
  AlertCircle,
  Filter,
} from "lucide-react";
import { fullOrders } from "@/lib/orders-data";

/* ======== types ======== */
interface Document {
  id: string;
  fileName: string;
  orderId: string;
  type: string;
  uploadDate: string;
  size: string;
  sizeBytes: number;
  status: "Verified" | "Pending";
  uploadedBy: "Customer" | "Admin";
}

/* ======== seed docs ======== */
const initialDocuments: Document[] = [
  { id: "DOC-001", fileName: "BL_183.pdf", orderId: "ORD-20260183", type: "Bill of Lading", uploadDate: "2026-01-22", size: "245 KB", sizeBytes: 245000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-002", fileName: "CommercialInvoice_183.pdf", orderId: "ORD-20260183", type: "Commercial Invoice", uploadDate: "2026-01-20", size: "128 KB", sizeBytes: 128000, status: "Verified", uploadedBy: "Customer" },
  { id: "DOC-003", fileName: "PackingList_183.pdf", orderId: "ORD-20260183", type: "Packing List", uploadDate: "2026-01-20", size: "92 KB", sizeBytes: 92000, status: "Verified", uploadedBy: "Customer" },
  { id: "DOC-004", fileName: "BL_189.pdf", orderId: "ORD-20260189", type: "Bill of Lading", uploadDate: "2026-02-03", size: "238 KB", sizeBytes: 238000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-005", fileName: "PhytoSanitaryCert_189.jpg", orderId: "ORD-20260189", type: "Certificate of Origin", uploadDate: "2026-02-01", size: "1.2 MB", sizeBytes: 1200000, status: "Pending", uploadedBy: "Customer" },
  { id: "DOC-006", fileName: "BL_175.pdf", orderId: "ORD-20260175", type: "Bill of Lading", uploadDate: "2026-01-07", size: "256 KB", sizeBytes: 256000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-007", fileName: "FumigationCert_175.png", orderId: "ORD-20260175", type: "Certificate of Origin", uploadDate: "2026-01-05", size: "890 KB", sizeBytes: 890000, status: "Pending", uploadedBy: "Customer" },
  { id: "DOC-008", fileName: "BookingConfirmation_201.pdf", orderId: "ORD-20260201", type: "Booking Confirmation", uploadDate: "2026-02-05", size: "110 KB", sizeBytes: 110000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-009", fileName: "CommercialInvoice_201.pdf", orderId: "ORD-20260201", type: "Commercial Invoice", uploadDate: "2026-02-06", size: "134 KB", sizeBytes: 134000, status: "Pending", uploadedBy: "Customer" },
  { id: "DOC-010", fileName: "PaymentReceipt_160.pdf", orderId: "ORD-20260160", type: "Payment Receipt", uploadDate: "2025-12-30", size: "78 KB", sizeBytes: 78000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-011", fileName: "BL_195.pdf", orderId: "ORD-20260195", type: "Bill of Lading", uploadDate: "2026-02-10", size: "242 KB", sizeBytes: 242000, status: "Verified", uploadedBy: "Admin" },
  { id: "DOC-012", fileName: "TemperatureLog_195.jpg", orderId: "ORD-20260195", type: "Other", uploadDate: "2026-02-11", size: "2.1 MB", sizeBytes: 2100000, status: "Pending", uploadedBy: "Customer" },
];

/* ======== helpers ======== */
const docTypes = [
  "All",
  "Bill of Lading",
  "Commercial Invoice",
  "Packing List",
  "Certificate of Origin",
  "Payment Receipt",
  "Booking Confirmation",
  "Other",
];
const statuses = ["All", "Pending", "Verified"];
const orderIds = ["All Orders", ...Array.from(new Set(fullOrders.map((o) => o.order_id)))];

function getFileExt(name: string) {
  return name.split(".").pop()?.toLowerCase() || "";
}

function FileIcon({ name }: { name: string }) {
  const ext = getFileExt(name);
  if (ext === "pdf") return <FileText className="h-4 w-4" style={{ color: "var(--error)" }} />;
  if (ext === "jpg" || ext === "jpeg") return <FileImage className="h-4 w-4" style={{ color: "var(--success)" }} />;
  if (ext === "png") return <FileImage className="h-4 w-4" style={{ color: "var(--info)" }} />;
  return <File className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} />;
}

function FileIconLarge({ name }: { name: string }) {
  const ext = getFileExt(name);
  if (ext === "pdf") return <FileText className="h-6 w-6" style={{ color: "var(--error)" }} />;
  if (ext === "jpg" || ext === "jpeg") return <FileImage className="h-6 w-6" style={{ color: "var(--success)" }} />;
  if (ext === "png") return <FileImage className="h-6 w-6" style={{ color: "var(--info)" }} />;
  return <File className="h-6 w-6" style={{ color: "var(--muted-foreground)" }} />;
}

const typeColors: Record<string, { bg: string; color: string }> = {
  "Bill of Lading": { bg: "var(--info-bg)", color: "var(--info-foreground)" },
  "Commercial Invoice": { bg: "var(--warning-bg)", color: "var(--warning-foreground)" },
  "Packing List": { bg: "var(--success-bg)", color: "var(--success-foreground)" },
  "Certificate of Origin": { bg: "rgba(139,92,246,0.12)", color: "#8B5CF6" },
  "Payment Receipt": { bg: "var(--error-bg)", color: "var(--error-foreground)" },
  "Booking Confirmation": { bg: "var(--surface-selected)", color: "var(--accent)" },
  Other: { bg: "var(--secondary)", color: "var(--muted-foreground)" },
};

/* ======== mini toast ======== */
function MiniToast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div
      className="fixed bottom-24 right-6 z-[60] flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium animate-toast-enter"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(16px)",
        border: "1px solid var(--glass-border)",
        color: "var(--foreground)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
      }}
    >
      <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--success)" }} />
      {message}
    </div>
  );
}

/* ======== Preview Modal ======== */
function PreviewModal({ doc, onClose }: { doc: Document; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0" style={{ background: "var(--surface-overlay)", backdropFilter: "blur(6px)" }} />
      <div
        className="relative w-full max-w-md rounded-2xl p-6 animate-modal-enter"
        style={{
          background: "var(--popover)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-lg transition-colors"
          style={{ color: "var(--muted-foreground)", background: "var(--secondary)" }}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div
            className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: "var(--secondary)" }}
          >
            <FileIconLarge name={doc.fileName} />
          </div>
          <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
            {doc.fileName}
          </h3>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            {doc.type} &middot; {doc.size}
          </p>
          <div
            className="mt-5 w-full rounded-xl p-6"
            style={{ background: "var(--secondary)", border: "1px dashed var(--border)" }}
          >
            <FileText className="mx-auto h-8 w-8 mb-2" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Preview not available in demo
            </p>
          </div>
          <button
            onClick={onClose}
            className="mt-4 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
            style={{
              background: "var(--secondary)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* ======== Upload Modal ======== */
function UploadModal({ onClose, onUpload }: { onClose: () => void; onUpload: (docs: Document[]) => void }) {
  const [selectedOrder, setSelectedOrder] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [showOrderDropdown, setShowOrderDropdown] = useState(false);
  const [docType, setDocType] = useState("");
  const [files, setFiles] = useState<{ name: string; size: string; sizeBytes: number; ext: string }[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState(false);
  const fileZoneRef = useRef<HTMLDivElement>(null);
  const orderDropdownRef = useRef<HTMLDivElement>(null);

  const filteredOrders = fullOrders.filter((o) =>
    o.order_id.toLowerCase().includes(orderSearch.toLowerCase())
  );

  const addMockFile = () => {
    if (files.length >= 3) return;
    const mockFiles = [
      { name: "Document_scan.pdf", size: "324 KB", sizeBytes: 324000, ext: "pdf" },
      { name: "Certificate_photo.jpg", size: "1.8 MB", sizeBytes: 1800000, ext: "jpg" },
      { name: "Export_clearance.png", size: "567 KB", sizeBytes: 567000, ext: "png" },
    ];
    const next = mockFiles[files.length];
    if (next) setFiles([...files, next]);
  };

  const removeFile = (idx: number) => {
    setFiles(files.filter((_, i) => i !== idx));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!selectedOrder) errs.order = "Please select an order";
    if (!docType) errs.type = "Please select document type";
    if (files.length === 0) errs.files = "Please add at least one file";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleUpload = () => {
    if (!validate()) return;
    setUploading(true);
    setTimeout(() => {
      const newDocs: Document[] = files.map((f, i) => ({
        id: `DOC-NEW-${Date.now()}-${i}`,
        fileName: f.name,
        orderId: selectedOrder,
        type: docType,
        uploadDate: "2026-02-14",
        size: f.size,
        sizeBytes: f.sizeBytes,
        status: "Pending" as const,
        uploadedBy: "Customer" as const,
      }));
      onUpload(newDocs);
      setUploading(false);
      onClose();
    }, 1200);
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (orderDropdownRef.current && !orderDropdownRef.current.contains(e.target as Node)) {
        setShowOrderDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0"
        style={{ background: "var(--surface-overlay)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-lg rounded-2xl animate-modal-enter overflow-hidden"
        style={{
          background: "var(--popover)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent top border */}
        <div className="h-1" style={{ background: "linear-gradient(90deg, var(--accent), var(--cta), var(--accent))" }} />

        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Upload Document
            </h3>
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
              style={{ color: "var(--muted-foreground)", background: "var(--secondary)" }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Select Order - searchable dropdown */}
          <div className="mb-4" ref={orderDropdownRef}>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>
              Select Order <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <div className="relative">
              <input
                value={orderSearch || selectedOrder}
                onChange={(e) => {
                  setOrderSearch(e.target.value);
                  setSelectedOrder("");
                  setShowOrderDropdown(true);
                }}
                onFocus={() => setShowOrderDropdown(true)}
                placeholder="Search order ID..."
                className="w-full rounded-xl py-2.5 px-3.5 text-sm font-mono outline-none transition-all"
                style={{
                  background: "var(--input)",
                  border: `1.5px solid ${errors.order ? "var(--error)" : "var(--input-border)"}`,
                  color: "var(--foreground)",
                }}
              />
              {showOrderDropdown && (
                <div
                  className="absolute left-0 right-0 top-full mt-1 max-h-40 overflow-y-auto rounded-xl py-1 z-10"
                  style={{
                    background: "var(--popover)",
                    border: "1px solid var(--glass-border)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                  }}
                >
                  {filteredOrders.length === 0 ? (
                    <div className="px-3 py-2 text-xs" style={{ color: "var(--muted-foreground)" }}>
                      No orders found
                    </div>
                  ) : (
                    filteredOrders.map((o) => (
                      <button
                        key={o.order_id}
                        onClick={() => {
                          setSelectedOrder(o.order_id);
                          setOrderSearch("");
                          setShowOrderDropdown(false);
                          setErrors((e) => ({ ...e, order: "" }));
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-xs font-mono transition-colors"
                        style={{ color: "var(--foreground)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                      >
                        {o.order_id}
                        <span style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}>
                          {o.origin} &rarr; {o.destination}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
            {errors.order && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.order}</p>}
          </div>

          {/* Document Type */}
          <div className="mb-4">
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>
              Document Type <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <select
              value={docType}
              onChange={(e) => {
                setDocType(e.target.value);
                setErrors((er) => ({ ...er, type: "" }));
              }}
              className="w-full rounded-xl py-2.5 px-3.5 text-sm outline-none transition-all appearance-none"
              style={{
                background: "var(--input)",
                border: `1.5px solid ${errors.type ? "var(--error)" : "var(--input-border)"}`,
                color: docType ? "var(--foreground)" : "var(--muted-foreground)",
              }}
            >
              <option value="">Select type...</option>
              {docTypes.filter((t) => t !== "All").map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.type && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.type}</p>}
          </div>

          {/* Upload zone with marching ants */}
          <div className="mb-4">
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--foreground)" }}>
              Files <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <div
              ref={fileZoneRef}
              onClick={addMockFile}
              className="relative cursor-pointer rounded-xl p-6 text-center transition-all duration-200 group overflow-hidden"
              style={{
                background: "var(--secondary)",
                border: "2px dashed var(--border)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.background = "var(--surface-selected)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--secondary)";
              }}
            >
              {/* Marching ants SVG overlay */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{ opacity: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; }}
              >
                <rect
                  x="1" y="1"
                  width="calc(100% - 2px)" height="calc(100% - 2px)"
                  rx="12" ry="12"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  style={{ animation: "marching-ants-border 0.5s linear infinite" }}
                />
              </svg>

              <Upload
                className="mx-auto h-8 w-8 mb-2 transition-transform group-hover:animate-file-drop"
                style={{ color: "var(--muted-foreground)" }}
              />
              <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                Drag and drop or click to browse
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                PDF, JPG, PNG &mdash; Max 10MB
              </p>
              {files.length >= 3 && (
                <p className="text-xs mt-1" style={{ color: "var(--warning)" }}>
                  Maximum 3 files reached
                </p>
              )}
            </div>
            {errors.files && <p className="mt-1 text-xs" style={{ color: "var(--error)" }}>{errors.files}</p>}

            {/* File preview cards */}
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((f, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 animate-fade-up"
                    style={{
                      background: "var(--card)",
                      border: "1px solid var(--card-border)",
                      animationDelay: `${idx * 80}ms`,
                    }}
                  >
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: "var(--secondary)" }}
                    >
                      <FileIconLarge name={f.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: "var(--foreground)" }}>
                        {f.name}
                      </p>
                      <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{f.size}</p>
                      {/* Upload progress bar */}
                      {uploading && (
                        <div className="mt-1 h-1 w-full rounded-full" style={{ background: "var(--secondary)" }}>
                          <div
                            className="h-full rounded-full animate-upload-bar"
                            style={{
                              background: "linear-gradient(90deg, var(--accent), var(--accent-light))",
                              animationDelay: `${idx * 200}ms`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                    {!uploading && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(idx);
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors"
                        style={{ color: "var(--muted-foreground)", background: "var(--secondary)" }}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              disabled={uploading}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
              style={{
                background: "var(--secondary)",
                color: "var(--foreground)",
                border: "1px solid var(--border)",
                opacity: uploading ? 0.5 : 1,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 16px var(--glow-accent)",
                opacity: uploading ? 0.7 : 1,
              }}
            >
              {uploading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                  Uploading...
                </span>
              ) : (
                `Upload${files.length > 0 ? ` (${files.length})` : ""}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======== Main Documents Component ======== */
export function PortalDocuments() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [filterOrder, setFilterOrder] = useState("All Orders");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"uploadDate" | "fileName">("uploadDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const perPage = 8;

  /* filtered + sorted + paginated */
  const filtered = useMemo(() => {
    let docs = [...documents];

    if (filterOrder !== "All Orders") docs = docs.filter((d) => d.orderId === filterOrder);
    if (filterType !== "All") docs = docs.filter((d) => d.type === filterType);
    if (filterStatus !== "All") docs = docs.filter((d) => d.status === filterStatus);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.fileName.toLowerCase().includes(q) ||
          d.orderId.toLowerCase().includes(q) ||
          d.type.toLowerCase().includes(q)
      );
    }

    docs.sort((a, b) => {
      const aVal = sortField === "uploadDate" ? a.uploadDate : a.fileName;
      const bVal = sortField === "uploadDate" ? b.uploadDate : b.fileName;
      return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

    return docs;
  }, [documents, filterOrder, filterType, filterStatus, searchQuery, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => { setPage(1); }, [filterOrder, filterType, filterStatus, searchQuery]);

  const toggleSort = (field: "uploadDate" | "fileName") => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const handleUploadDocs = (newDocs: Document[]) => {
    setDocuments((prev) => [...newDocs, ...prev]);
    setToast(`${newDocs.length} document${newDocs.length > 1 ? "s" : ""} uploaded successfully`);
  };

  /* highlight matching text */
  const Highlight = ({ text }: { text: string }) => {
    if (!searchQuery.trim()) return <>{text}</>;
    const q = searchQuery.toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return <>{text}</>;
    return (
      <>
        {text.slice(0, idx)}
        <mark
          style={{
            background: "var(--glow-accent)",
            color: "var(--accent)",
            borderRadius: 2,
            padding: "0 2px",
          }}
        >
          {text.slice(idx, idx + q.length)}
        </mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  const SortIcon = ({ field }: { field: "uploadDate" | "fileName" }) => {
    if (sortField !== field) return <ChevronDown className="h-3 w-3" style={{ opacity: 0.3 }} />;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3" style={{ color: "var(--accent)" }} />
    ) : (
      <ChevronDown className="h-3 w-3" style={{ color: "var(--accent)" }} />
    );
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2
            className="text-lg font-bold"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            Documents
          </h2>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            {documents.length} documents across {new Set(documents.map((d) => d.orderId)).size} orders
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div
        className="flex flex-wrap items-center gap-3 rounded-xl p-3"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
        }}
      >
        <Filter className="h-4 w-4 shrink-0" style={{ color: "var(--muted-foreground)" }} />

        {/* Order filter */}
        <select
          value={filterOrder}
          onChange={(e) => setFilterOrder(e.target.value)}
          className="rounded-lg py-1.5 px-2.5 text-xs font-medium outline-none appearance-none cursor-pointer"
          style={{
            background: "var(--input)",
            border: "1px solid var(--input-border)",
            color: filterOrder !== "All Orders" ? "var(--accent)" : "var(--foreground)",
          }}
        >
          {orderIds.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>

        {/* Type filter */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="rounded-lg py-1.5 px-2.5 text-xs font-medium outline-none appearance-none cursor-pointer"
          style={{
            background: "var(--input)",
            border: "1px solid var(--input-border)",
            color: filterType !== "All" ? "var(--accent)" : "var(--foreground)",
          }}
        >
          {docTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        {/* Status filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg py-1.5 px-2.5 text-xs font-medium outline-none appearance-none cursor-pointer"
          style={{
            background: "var(--input)",
            border: "1px solid var(--input-border)",
            color: filterStatus !== "All" ? "var(--accent)" : "var(--foreground)",
          }}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        {/* Search */}
        <div className="relative flex-1 min-w-[180px]">
          <Search
            className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search files..."
            className="w-full rounded-lg py-1.5 pl-8 pr-3 text-xs outline-none transition-all"
            style={{
              background: "var(--input)",
              border: "1px solid var(--input-border)",
              color: "var(--foreground)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--input-border)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      {/* Documents table */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "var(--card)",
          border: "1px solid var(--card-border)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                style={{
                  background: "var(--glass-bg)",
                  backdropFilter: "blur(8px)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>
                  <button onClick={() => toggleSort("fileName")} className="flex items-center gap-1">
                    File Name <SortIcon field="fileName" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>Order ID</th>
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>Type</th>
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>
                  <button onClick={() => toggleSort("uploadDate")} className="flex items-center gap-1">
                    Upload Date <SortIcon field="uploadDate" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>Size</th>
                <th className="text-left px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>Status</th>
                <th className="text-right px-4 py-3 font-semibold text-xs" style={{ color: "var(--muted-foreground)" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "var(--secondary)" }}>
                        <FileText className="h-7 w-7" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
                      </div>
                      <p className="text-sm font-semibold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
                        No documents found
                      </p>
                      <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                        Try adjusting your filters or search query
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                pageData.map((doc, idx) => (
                  <tr
                    key={doc.id}
                    className="transition-all duration-200 group"
                    style={{
                      background: idx % 2 === 0 ? "transparent" : "var(--surface-card)",
                      borderBottom: "1px solid var(--border)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--surface-table-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = idx % 2 === 0 ? "transparent" : "var(--surface-card)";
                    }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                          style={{ background: "var(--secondary)" }}
                        >
                          <FileIcon name={doc.fileName} />
                        </div>
                        <span className="font-medium text-sm font-mono truncate max-w-[180px]" style={{ color: "var(--foreground)" }}>
                          <Highlight text={doc.fileName} />
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "var(--accent)" }}>
                      <Highlight text={doc.orderId} />
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap"
                        style={{
                          background: (typeColors[doc.type] || typeColors.Other).bg,
                          color: (typeColors[doc.type] || typeColors.Other).color,
                        }}
                      >
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
                      {doc.uploadDate}
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                      {doc.size}
                    </td>
                    <td className="px-4 py-3">
                      {doc.status === "Verified" ? (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                          style={{
                            background: "var(--success-bg)",
                            color: "var(--success-foreground)",
                            border: "1px solid var(--success)",
                          }}
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold animate-pending-pulse"
                          style={{
                            background: "var(--warning-bg)",
                            color: "var(--warning-foreground)",
                            border: "1px solid var(--warning)",
                          }}
                        >
                          <Clock className="h-3 w-3" />
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg transition-all opacity-70 group-hover:opacity-100"
                          style={{ color: "var(--foreground)", background: "var(--secondary)" }}
                          title="Preview"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => setToast(`Downloading ${doc.fileName}...`)}
                          className="flex h-7 w-7 items-center justify-center rounded-lg transition-all opacity-70 group-hover:opacity-100"
                          style={{ color: "var(--foreground)", background: "var(--secondary)" }}
                          title="Download"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition-all"
                  style={{
                    background: page === p ? "var(--accent)" : "transparent",
                    color: page === p ? "var(--accent-foreground)" : "var(--muted-foreground)",
                    boxShadow: page === p ? "0 2px 8px var(--glow-accent)" : "none",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FAB Upload button */}
      <button
        onClick={() => setShowUpload(true)}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-40 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-200 hover:scale-105"
        style={{
          background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
          color: "var(--accent-foreground)",
          boxShadow: "0 8px 32px var(--glow-accent)",
        }}
        aria-label="Upload Document"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Modals */}
      {previewDoc && <PreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onUpload={handleUploadDocs}
        />
      )}

      {/* Toast */}
      {toast && <MiniToast message={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
