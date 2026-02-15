"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Upload,
  Eye,
  Download,
  Check,
  Trash2,
  X,
  FileText,
  Image as ImageIcon,
  File,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Clock,
  Folder,
  Cloud,
} from "lucide-react";

interface AdminAllDocumentsProps {
  showToast: (msg: string, type?: string) => void;
}

interface Document {
  id: string;
  fileName: string;
  fileSize: string;
  mimeType: string;
  orderId: string;
  customer: string;
  type: string;
  uploadDate: string;
  uploadedBy: string;
  uploadedByRole: string;
  status: "Pending" | "Verified";
  verifiedBy: string | null;
  verifiedAt: string | null;
}

const SEED_DOCUMENTS: Document[] = [
  {
    id: "DOC-001",
    fileName: "BL_MSKU1234567.pdf",
    fileSize: "245 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260218",
    customer: "Vikram Singh",
    type: "Bill of Lading",
    uploadDate: "2026-02-06",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-06T16:30:00",
  },
  {
    id: "DOC-002",
    fileName: "CommercialInvoice_218.pdf",
    fileSize: "180 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260218",
    customer: "Vikram Singh",
    type: "Commercial Invoice",
    uploadDate: "2026-02-06",
    uploadedBy: "Vikram Singh",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-003",
    fileName: "PackingList_218.pdf",
    fileSize: "132 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260218",
    customer: "Vikram Singh",
    type: "Packing List",
    uploadDate: "2026-02-07",
    uploadedBy: "Vikram Singh",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-004",
    fileName: "BookingConf_195.pdf",
    fileSize: "98 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260195",
    customer: "Vikram Singh",
    type: "Booking Confirmation",
    uploadDate: "2026-02-09",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-09T10:00:00",
  },
  {
    id: "DOC-005",
    fileName: "BL_Singh_195.pdf",
    fileSize: "260 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260195",
    customer: "Vikram Singh",
    type: "Bill of Lading",
    uploadDate: "2026-02-10",
    uploadedBy: "Vikram Singh",
    uploadedByRole: "Customer",
    status: "Verified",
    verifiedBy: "Vikram Singh (Ops)",
    verifiedAt: "2026-02-10T14:20:00",
  },
  {
    id: "DOC-006",
    fileName: "BL_Iyer_224.pdf",
    fileSize: "255 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260224",
    customer: "Ananya Iyer",
    type: "Bill of Lading",
    uploadDate: "2026-02-14",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-14T09:30:00",
  },
  {
    id: "DOC-007",
    fileName: "COO_Iyer_224.pdf",
    fileSize: "175 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260224",
    customer: "Ananya Iyer",
    type: "Certificate of Origin",
    uploadDate: "2026-02-14",
    uploadedBy: "Ananya Iyer",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-008",
    fileName: "Invoice_Iyer_175.pdf",
    fileSize: "145 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260175",
    customer: "Ananya Iyer",
    type: "Commercial Invoice",
    uploadDate: "2026-02-07",
    uploadedBy: "Ananya Iyer",
    uploadedByRole: "Customer",
    status: "Verified",
    verifiedBy: "Vikram Singh (Ops)",
    verifiedAt: "2026-02-08T11:15:00",
  },
  {
    id: "DOC-009",
    fileName: "BL_Patel_170.pdf",
    fileSize: "240 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260170",
    customer: "Sanjay Patel",
    type: "Bill of Lading",
    uploadDate: "2026-02-05",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-05T16:45:00",
  },
  {
    id: "DOC-010",
    fileName: "PackingList_Patel_170.pdf",
    fileSize: "110 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260170",
    customer: "Sanjay Patel",
    type: "Packing List",
    uploadDate: "2026-02-05",
    uploadedBy: "Sanjay Patel",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-011",
    fileName: "BL_Mehta_189.pdf",
    fileSize: "268 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260189",
    customer: "John Doe",
    type: "Bill of Lading",
    uploadDate: "2026-02-12",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-12T10:00:00",
  },
  {
    id: "DOC-012",
    fileName: "CommercialInvoice_189.pdf",
    fileSize: "155 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260189",
    customer: "John Doe",
    type: "Commercial Invoice",
    uploadDate: "2026-02-11",
    uploadedBy: "John Doe",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-013",
    fileName: "COO_Mehta_225.pdf",
    fileSize: "190 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260225",
    customer: "John Doe",
    type: "Certificate of Origin",
    uploadDate: "2026-02-13",
    uploadedBy: "John Doe",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-014",
    fileName: "BookingConf_225.pdf",
    fileSize: "95 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260225",
    customer: "John Doe",
    type: "Booking Confirmation",
    uploadDate: "2026-02-10",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-10T14:00:00",
  },
  {
    id: "DOC-015",
    fileName: "BL_Kumar_215.pdf",
    fileSize: "252 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260215",
    customer: "Deepak Kumar",
    type: "Bill of Lading",
    uploadDate: "2026-02-04",
    uploadedBy: "Vikram Singh (Ops)",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Vikram Singh (Ops)",
    verifiedAt: "2026-02-04T15:30:00",
  },
  {
    id: "DOC-016",
    fileName: "Invoice_Kumar_165.pdf",
    fileSize: "140 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260165",
    customer: "Deepak Kumar",
    type: "Commercial Invoice",
    uploadDate: "2026-02-03",
    uploadedBy: "Deepak Kumar",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-017",
    fileName: "PaymentReceipt_Kumar.pdf",
    fileSize: "88 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260165",
    customer: "Deepak Kumar",
    type: "Payment Receipt",
    uploadDate: "2026-02-11",
    uploadedBy: "Neha Gupta",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Neha Gupta",
    verifiedAt: "2026-02-11T09:00:00",
  },
  {
    id: "DOC-018",
    fileName: "BL_Nair_220.pdf",
    fileSize: "275 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260220",
    customer: "Priya Nair",
    type: "Bill of Lading",
    uploadDate: "2026-02-13",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-13T11:00:00",
  },
  {
    id: "DOC-019",
    fileName: "Insurance_Nair_160.pdf",
    fileSize: "165 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260160",
    customer: "Priya Nair",
    type: "Other",
    uploadDate: "2026-02-01",
    uploadedBy: "Priya Nair",
    uploadedByRole: "Customer",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2026-02-02T10:00:00",
  },
  {
    id: "DOC-020",
    fileName: "Customs_Nair_220.jpg",
    fileSize: "1.2 MB",
    mimeType: "image/jpeg",
    orderId: "ORD-20260220",
    customer: "Priya Nair",
    type: "Other",
    uploadDate: "2026-02-13",
    uploadedBy: "Priya Nair",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-021",
    fileName: "BL_Rao_210.pdf",
    fileSize: "248 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260210",
    customer: "Meera Rao",
    type: "Bill of Lading",
    uploadDate: "2026-02-02",
    uploadedBy: "Vikram Singh (Ops)",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Vikram Singh (Ops)",
    verifiedAt: "2026-02-02T14:30:00",
  },
  {
    id: "DOC-022",
    fileName: "Invoice_Rao_155.pdf",
    fileSize: "130 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260155",
    customer: "Meera Rao",
    type: "Commercial Invoice",
    uploadDate: "2026-01-30",
    uploadedBy: "Meera Rao",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-023",
    fileName: "ContainerPhotos_210.png",
    fileSize: "3.4 MB",
    mimeType: "image/png",
    orderId: "ORD-20260210",
    customer: "Meera Rao",
    type: "Other",
    uploadDate: "2026-02-03",
    uploadedBy: "Meera Rao",
    uploadedByRole: "Customer",
    status: "Pending",
    verifiedBy: null,
    verifiedAt: null,
  },
  {
    id: "DOC-024",
    fileName: "BL_Deshmukh_090.pdf",
    fileSize: "230 KB",
    mimeType: "application/pdf",
    orderId: "ORD-20260090",
    customer: "Arjun Deshmukh",
    type: "Bill of Lading",
    uploadDate: "2025-11-22",
    uploadedBy: "Priya Sharma",
    uploadedByRole: "Admin",
    status: "Verified",
    verifiedBy: "Priya Sharma",
    verifiedAt: "2025-11-22T16:00:00",
  },
];

const AVAILABLE_ORDERS = [
  "ORD-20260225 — John Doe — Chennai → Singapore",
  "ORD-20260224 — Ananya Iyer — Nhava Sheva → Jebel Ali",
  "ORD-20260220 — Priya Nair — Kochi → Hamburg",
  "ORD-20260218 — Vikram Singh — Mumbai → Jebel Ali",
  "ORD-20260215 — Deepak Kumar — Nhava Sheva → Colombo",
  "ORD-20260210 — Meera Rao — Vizag → Durban",
  "ORD-20260195 — Vikram Singh — Nhava Sheva → Felixstowe",
  "ORD-20260189 — John Doe — Nhava Sheva → Jebel Ali",
  "ORD-20260185 — John Doe — Nhava Sheva → Felixstowe",
  "ORD-20260170 — Sanjay Patel — Chennai → Colombo",
];

const DOCUMENT_TYPES = [
  "Bill of Lading",
  "Commercial Invoice",
  "Payment Receipt",
  "Packing List",
  "Certificate of Origin",
  "Booking Confirmation",
  "Other",
];

// Glass card and sort header (match admin-invoices table style)
function GlassCard({
  children,
  className = "",
  style = {},
}: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl ${className}`}
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(16px) saturate(1.4)",
        border: "1px solid var(--glass-border)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.06)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SortHeader({
  label,
  sortKey,
  currentSort,
  currentDir,
  onSort,
  align = "left",
}: {
  label: string;
  sortKey: string;
  currentSort: string;
  currentDir: "asc" | "desc";
  onSort: (key: string) => void;
  align?: "left" | "right";
}) {
  const active = currentSort === sortKey;
  return (
    <th
      className={`px-4 py-3 text-[10px] uppercase font-semibold tracking-wider cursor-pointer select-none transition-colors ${align === "right" ? "text-right" : "text-left"}`}
      style={{ color: active ? "var(--accent)" : "var(--muted-foreground)" }}
      onClick={() => onSort(sortKey)}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {active && (currentDir === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
      </span>
    </th>
  );
}

type SortField = "fileName" | "orderId" | "customer" | "uploadDate" | "status";
type SortDirection = "asc" | "desc";

export function AdminAllDocuments({ showToast }: AdminAllDocumentsProps) {
  const [documents, setDocuments] = useState<Document[]>(SEED_DOCUMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOrderId, setFilterOrderId] = useState("All");
  const [filterCustomer, setFilterCustomer] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortField, setSortField] = useState<SortField>("uploadDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showVerifyDialog, setShowVerifyDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const itemsPerPage = 10;

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // KPI calculations
  const totalDocuments = documents.length;
  const verifiedCount = documents.filter((d) => d.status === "Verified").length;
  const pendingCount = documents.filter((d) => d.status === "Pending").length;
  const uploadedTodayCount = documents.filter((d) => d.uploadDate === "2026-02-14").length;

  // Get unique values for filters
  const uniqueOrderIds = Array.from(new Set(documents.map((d) => d.orderId))).sort();
  const uniqueCustomers = Array.from(new Set(documents.map((d) => d.customer))).sort();

  // Filtered and sorted documents
  const filteredDocuments = useMemo(() => {
    let filtered = documents.filter((doc) => {
      const matchesSearch =
        debouncedSearch === "" ||
        doc.fileName.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        doc.orderId.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        doc.customer.toLowerCase().includes(debouncedSearch.toLowerCase());

      const matchesOrderId = filterOrderId === "All" || doc.orderId === filterOrderId;
      const matchesCustomer = filterCustomer === "All" || doc.customer === filterCustomer;
      const matchesType = filterType === "All" || doc.type === filterType;
      const matchesStatus = filterStatus === "All" || doc.status === filterStatus;

      return matchesSearch && matchesOrderId && matchesCustomer && matchesType && matchesStatus;
    });

    // Sort
    filtered.sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      if (sortField === "uploadDate") {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      } else if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [documents, debouncedSearch, filterOrderId, filterCustomer, filterType, filterStatus, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const paginatedDocuments = filteredDocuments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setFilterOrderId("All");
    setFilterCustomer("All");
    setFilterType("All");
    setFilterStatus("All");
    setCurrentPage(1);
  };

  const handleVerify = (doc: Document) => {
    setSelectedDoc(doc);
    setShowVerifyDialog(true);
  };

  const confirmVerify = () => {
    if (!selectedDoc) return;

    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === selectedDoc.id
          ? {
              ...doc,
              status: "Verified" as const,
              verifiedBy: "Priya Sharma",
              verifiedAt: new Date().toISOString(),
            }
          : doc
      )
    );

    showToast("✅ Document verified successfully", "success");
    setShowVerifyDialog(false);
    setSelectedDoc(null);
  };

  const handleDelete = (doc: Document) => {
    setSelectedDoc(doc);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!selectedDoc) return;

    setDocuments((prev) => prev.filter((doc) => doc.id !== selectedDoc.id));
    showToast("Document deleted", "info");
    setShowDeleteDialog(false);
    setSelectedDoc(null);

    // Adjust pagination if needed
    if (paginatedDocuments.length === 1 && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType === "application/pdf") {
      return <FileText className="h-5 w-5" style={{ color: "#EF4444" }} />;
    } else if (mimeType === "image/jpeg") {
      return <ImageIcon className="h-5 w-5" style={{ color: "#10B981" }} />;
    } else if (mimeType === "image/png") {
      return <ImageIcon className="h-5 w-5" style={{ color: "#3B82F6" }} />;
    }
    return <File className="h-5 w-5" />;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Bill of Lading":
        return { bg: "#BFDBFE", color: "#1E40AF" };
      case "Commercial Invoice":
        return { bg: "#DDD6FE", color: "#6B21A8" };
      case "Payment Receipt":
        return { bg: "#A7F3D0", color: "#065F46" };
      case "Packing List":
        return { bg: "#99F6E4", color: "#115E59" };
      case "Certificate of Origin":
        return { bg: "#FED7AA", color: "#92400E" };
      case "Booking Confirmation":
        return { bg: "#BBF7D0", color: "#166534" };
      default:
        return { bg: "#E5E7EB", color: "#374151" };
    }
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1" style={{ color: "var(--foreground)", fontFamily: "Outfit" }}>
            All Documents
          </h1>
          <p style={{ color: "var(--muted-foreground)", fontFamily: "Instrument Sans" }}>
            Manage documents across all orders
          </p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all hover:scale-105"
          style={{
            background: "#F97316",
            color: "#FFF",
            fontFamily: "Outfit",
          }}
        >
          <Upload className="h-5 w-5" />
          Upload Document
        </button>
      </div>

      {/* KPI Cards (same style as admin dashboard cards) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div
          className="relative overflow-hidden rounded-xl p-4"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "var(--accent)" }} />
          <File className="absolute right-2 bottom-2 h-10 w-10" style={{ color: "var(--foreground)", opacity: 0.03 }} />
          <p className="text-[11px] font-medium mb-1 relative z-10" style={{ color: "var(--muted-foreground)" }}>
            Total Documents
          </p>
          <div className="text-xl leading-none relative z-10" style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)" }}>
            {totalDocuments}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-xl p-4"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "#10B981" }} />
          <CheckCircle className="absolute right-2 bottom-2 h-10 w-10" style={{ color: "var(--foreground)", opacity: 0.03 }} />
          <p className="text-[11px] font-medium mb-1 relative z-10" style={{ color: "var(--muted-foreground)" }}>
            Verified
          </p>
          <div className="text-xl leading-none relative z-10" style={{ color: "#10B981", fontFamily: "var(--font-mono)" }}>
            {verifiedCount}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-xl p-4"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "#F59E0B" }} />
          <Clock className="absolute right-2 bottom-2 h-10 w-10 animate-pulse" style={{ color: "var(--foreground)", opacity: 0.03 }} />
          <p className="text-[11px] font-medium mb-1 relative z-10" style={{ color: "var(--muted-foreground)" }}>
            Pending Verification
          </p>
          <div
            className="text-xl leading-none relative z-10"
            style={{ color: "#F59E0B", fontFamily: "var(--font-mono)", animation: "pulse 2s ease-in-out infinite" }}
          >
            {pendingCount}
          </div>
        </div>

        <div
          className="relative overflow-hidden rounded-xl p-4"
          style={{
            background: "var(--card)",
            border: "1px solid var(--card-border)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "#3B82F6" }} />
          <Upload className="absolute right-2 bottom-2 h-10 w-10" style={{ color: "var(--foreground)", opacity: 0.03 }} />
          <p className="text-[11px] font-medium mb-1 relative z-10" style={{ color: "var(--muted-foreground)" }}>
            Uploaded Today
          </p>
          <div className="text-xl leading-none relative z-10" style={{ color: "#3B82F6", fontFamily: "var(--font-mono)" }}>
            {uploadedTodayCount}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-[300px] relative">
            <Search className="absolute left-3 top-3 h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
            <input
              type="text"
              placeholder="Search by file name, order ID, or customer"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border"
              style={{
                background: "var(--surface-input)",
                borderColor: "var(--border)",
                color: "var(--foreground)",
                fontFamily: "Instrument Sans",
              }}
            />
          </div>

          {/* Order ID */}
          <select
            value={filterOrderId}
            onChange={(e) => setFilterOrderId(e.target.value)}
            className="px-4 py-2 rounded-lg border"
            style={{
              background: "var(--surface-input)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
              fontFamily: "Instrument Sans",
            }}
          >
            <option value="All">All Orders</option>
            {uniqueOrderIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>

          {/* Customer */}
          <select
            value={filterCustomer}
            onChange={(e) => setFilterCustomer(e.target.value)}
            className="px-4 py-2 rounded-lg border"
            style={{
              background: "var(--surface-input)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
              fontFamily: "Instrument Sans",
            }}
          >
            <option value="All">All Customers</option>
            {uniqueCustomers.map((customer) => (
              <option key={customer} value={customer}>
                {customer}
              </option>
            ))}
          </select>

          {/* Document Type */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 rounded-lg border"
            style={{
              background: "var(--surface-input)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
              fontFamily: "Instrument Sans",
            }}
          >
            <option value="All">All Types</option>
            {DOCUMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border"
            style={{
              background: "var(--surface-input)",
              borderColor: "var(--border)",
              color: "var(--foreground)",
              fontFamily: "Instrument Sans",
            }}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
          </select>

          {/* Clear Filters */}
          <button
            onClick={handleClearFilters}
            className="px-4 py-2 rounded-lg font-medium transition-colors"
            style={{
              color: "#14B8A6",
              background: "transparent",
              border: "1px solid #14B8A6",
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Table (same layout as admin-invoices) */}
      <GlassCard className="overflow-hidden mb-4">
        {filteredDocuments.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.4 }} />
            <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
              {searchQuery || filterOrderId !== "All" || filterCustomer !== "All" || filterType !== "All" || filterStatus !== "All"
                ? "No documents match your filters"
                : "No documents yet. Upload documents using the button above."}
            </p>
            {(searchQuery || filterOrderId !== "All" || filterCustomer !== "All" || filterType !== "All" || filterStatus !== "All") && (
              <button onClick={handleClearFilters} className="mt-2 text-xs font-semibold" style={{ color: "var(--accent)" }}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "var(--surface-table-hover)" }}>
                    <SortHeader label="File Name" sortKey="fileName" currentSort={sortField} currentDir={sortDirection} onSort={(key) => handleSort(key as SortField)} />
                    <SortHeader label="Order ID" sortKey="orderId" currentSort={sortField} currentDir={sortDirection} onSort={(key) => handleSort(key as SortField)} />
                    <SortHeader label="Customer" sortKey="customer" currentSort={sortField} currentDir={sortDirection} onSort={(key) => handleSort(key as SortField)} />
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Type</th>
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Size</th>
                    <SortHeader label="Upload Date" sortKey="uploadDate" currentSort={sortField} currentDir={sortDirection} onSort={(key) => handleSort(key as SortField)} />
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Uploaded By</th>
                    <SortHeader label="Status" sortKey="status" currentSort={sortField} currentDir={sortDirection} onSort={(key) => handleSort(key as SortField)} />
                    <th className="px-4 py-3 text-left text-[10px] uppercase font-semibold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedDocuments.map((doc, idx) => {
                    const typeColor = getTypeColor(doc.type);
                    return (
                      <tr
                        key={doc.id}
                        className="transition-colors"
                        style={{ borderTop: "1px solid var(--border)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            {getFileIcon(doc.mimeType)}
                            <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                              {doc.fileName}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => showToast(`Opening order ${doc.orderId}...`, "info")}
                            className="font-mono text-xs font-semibold transition-colors"
                            style={{ color: "var(--accent)" }}
                          >
                            {doc.orderId}
                          </button>
                        </td>
                        <td className="px-4 py-3 font-semibold" style={{ color: "var(--foreground)" }}>
                          {doc.customer}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-semibold"
                            style={{
                              background: typeColor.bg,
                              color: typeColor.color,
                            }}
                          >
                            {doc.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                          {doc.fileSize}
                        </td>
                        <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                          {doc.uploadDate}
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <div style={{ color: "var(--foreground)" }}>{doc.uploadedBy}</div>
                            <div
                              className="text-xs px-2 py-0.5 rounded inline-block mt-1"
                              style={{
                                background: doc.uploadedByRole === "Admin" ? "rgba(20, 184, 166, 0.2)" : "rgba(156, 163, 175, 0.2)",
                                color: doc.uploadedByRole === "Admin" ? "#14B8A6" : "var(--muted-foreground)",
                              }}
                            >
                              {doc.uploadedByRole}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit"
                            style={{
                              background: doc.status === "Verified" ? "#BBF7D0" : "#FED7AA",
                              color: doc.status === "Verified" ? "#065F46" : "#92400E",
                              animation: doc.status === "Pending" ? "pulse 2s ease-in-out infinite" : "none",
                              transition: "all 300ms ease",
                            }}
                          >
                            {doc.status === "Verified" ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Clock className="h-3 w-3" />
                            )}
                            {doc.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => showToast(`Opening ${doc.fileName}...`, "info")}
                              className="p-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center"
                              style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
                              title="View"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => showToast(`Downloading ${doc.fileName}...`, "info")}
                              className="p-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center"
                              style={{ background: "var(--surface-selected)", color: "var(--accent)" }}
                              title="Download"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(doc)}
                              className="p-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center"
                              style={{ background: "var(--error-bg, rgba(239,68,68,0.15))", color: "var(--error)" }}
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            {doc.status === "Pending" && (
                              <button
                                onClick={() => handleVerify(doc)}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                                style={{ background: "var(--success-bg)", color: "var(--success)" }}
                              >
                                <Check className="w-3 h-3" /> Verify
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination (same as invoices) */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                Showing {Math.min((currentPage - 1) * itemsPerPage + 1, filteredDocuments.length)}-{Math.min(currentPage * itemsPerPage, filteredDocuments.length)} of {filteredDocuments.length} documents
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg transition-colors disabled:opacity-30"
                  style={{ color: "var(--foreground)" }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className="w-7 h-7 rounded-lg text-xs font-semibold transition-all"
                    style={{
                      background: currentPage === p ? "var(--accent)" : "transparent",
                      color: currentPage === p ? "#FFF" : "var(--muted-foreground)",
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg transition-colors disabled:opacity-30"
                  style={{ color: "var(--foreground)" }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </GlassCard>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadDocumentModal
          onClose={() => setShowUploadModal(false)}
          onUpload={(newDocs) => {
            setDocuments((prev) => [...newDocs, ...prev]);
            showToast(`✅ ${newDocs.length} document(s) uploaded successfully`, "success");
            setShowUploadModal(false);
          }}
        />
      )}

      {/* Verify Dialog */}
      {showVerifyDialog && selectedDoc && (
        <ConfirmDialog
          title="Verify Document"
          message={`Confirm that '${selectedDoc.fileName}' has been reviewed and is authentic?`}
          details={`Order: ${selectedDoc.orderId} | Customer: ${selectedDoc.customer} | Type: ${selectedDoc.type}`}
          confirmText="Verify Document"
          confirmStyle={{ background: "var(--success)", color: "#FFF" }}
          onConfirm={confirmVerify}
          onCancel={() => {
            setShowVerifyDialog(false);
            setSelectedDoc(null);
          }}
        />
      )}

      {/* Delete Dialog */}
      {showDeleteDialog && selectedDoc && (
        <ConfirmDialog
          title="Delete Document"
          message={`Are you sure you want to delete '${selectedDoc.fileName}'? This action cannot be undone.`}
          warning
          confirmText="Delete"
          confirmStyle={{ background: "var(--error)", color: "#FFF" }}
          onConfirm={confirmDelete}
          onCancel={() => {
            setShowDeleteDialog(false);
            setSelectedDoc(null);
          }}
        />
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }
        @keyframes marchingAnts {
          0% {
            stroke-dashoffset: 0;
          }
          100% {
            stroke-dashoffset: 20;
          }
        }
      `}</style>
    </div>
  );
}

// Upload Modal Component
interface UploadDocumentModalProps {
  onClose: () => void;
  onUpload: (docs: Document[]) => void;
}

function UploadDocumentModal({ onClose, onUpload }: UploadDocumentModalProps) {
  const [selectedOrder, setSelectedOrder] = useState("");
  const [documentType, setDocumentType] = useState("");
  const [files, setFiles] = useState<
    Array<{ name: string; size: string; mimeType: string; progress: number; error?: string }>
  >([]);
  const [errors, setErrors] = useState({ order: "", type: "", files: "" });

  const extractCustomerFromOrder = (orderStr: string) => {
    const match = orderStr.match(/— (.+?) —/);
    return match ? match[1] : "";
  };

  const handleAddFile = () => {
    if (files.length >= 3) return;

    const fileTypes = ["application/pdf", "image/jpeg", "image/png"];
    const randomType = fileTypes[Math.floor(Math.random() * fileTypes.length)];
    const ext = randomType === "application/pdf" ? "pdf" : randomType === "image/jpeg" ? "jpg" : "png";
    const randomSize = Math.floor(Math.random() * 2000) + 80; // 80KB to 2MB
    const sizeStr = randomSize > 1000 ? `${(randomSize / 1000).toFixed(1)} MB` : `${randomSize} KB`;

    const newFile = {
      name: `Document_${Date.now()}.${ext}`,
      size: sizeStr,
      mimeType: randomType,
      progress: 0,
      error: randomSize > 10000 ? "File exceeds 10MB limit" : undefined,
    };

    setFiles((prev) => [...prev, newFile]);

    // Simulate upload progress
    if (!newFile.error) {
      const interval = setInterval(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.name === newFile.name && f.progress < 100 ? { ...f, progress: Math.min(f.progress + 20, 100) } : f
          )
        );
      }, 100);

      setTimeout(() => clearInterval(interval), 500);
    }
  };

  const handleRemoveFile = (fileName: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== fileName));
  };

  const handleSubmit = () => {
    const newErrors = { order: "", type: "", files: "" };

    if (!selectedOrder) newErrors.order = "Please select an order";
    if (!documentType) newErrors.type = "Please select a document type";
    if (files.length === 0) newErrors.files = "Please add at least one file";
    if (files.some((f) => f.error)) newErrors.files = "Some files have errors";

    setErrors(newErrors);

    if (newErrors.order || newErrors.type || newErrors.files) return;

    const orderId = selectedOrder.split(" — ")[0];
    const customer = extractCustomerFromOrder(selectedOrder);

    const newDocs: Document[] = files.map((file, index) => ({
      id: `DOC-${Date.now()}-${index}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.mimeType,
      orderId,
      customer,
      type: documentType,
      uploadDate: "2026-02-14",
      uploadedBy: "Priya Sharma",
      uploadedByRole: "Admin",
      status: "Pending",
      verifiedBy: null,
      verifiedAt: null,
    }));

    onUpload(newDocs);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(8px)",
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl p-6"
        style={{
          background: "linear-gradient(135deg, rgba(15, 43, 70, 0.95) 0%, rgba(15, 43, 70, 0.98) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold" style={{ color: "var(--foreground)", fontFamily: "Outfit" }}>
            Upload Document
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X className="h-5 w-5" style={{ color: "var(--foreground)" }} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Order Selection */}
          <div>
            <label className="block mb-2 font-medium" style={{ color: "var(--foreground)" }}>
              Order ID <span style={{ color: "#EF4444" }}>*</span>
            </label>
            <select
              value={selectedOrder}
              onChange={(e) => {
                setSelectedOrder(e.target.value);
                setErrors((prev) => ({ ...prev, order: "" }));
              }}
              className="w-full px-4 py-2 rounded-lg border"
              style={{
                background: "var(--surface-input)",
                borderColor: errors.order ? "#EF4444" : "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <option value="">Select an order</option>
              {AVAILABLE_ORDERS.map((order) => (
                <option key={order} value={order}>
                  {order}
                </option>
              ))}
            </select>
            {errors.order && (
              <p className="text-sm mt-1" style={{ color: "#EF4444" }}>
                {errors.order}
              </p>
            )}
          </div>

          {/* Document Type */}
          <div>
            <label className="block mb-2 font-medium" style={{ color: "var(--foreground)" }}>
              Document Type <span style={{ color: "#EF4444" }}>*</span>
            </label>
            <select
              value={documentType}
              onChange={(e) => {
                setDocumentType(e.target.value);
                setErrors((prev) => ({ ...prev, type: "" }));
              }}
              className="w-full px-4 py-2 rounded-lg border"
              style={{
                background: "var(--surface-input)",
                borderColor: errors.type ? "#EF4444" : "var(--border)",
                color: "var(--foreground)",
              }}
            >
              <option value="">Select a type</option>
              {DOCUMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.type && (
              <p className="text-sm mt-1" style={{ color: "#EF4444" }}>
                {errors.type}
              </p>
            )}
          </div>

          {/* File Upload Zone */}
          <div>
            <label className="block mb-2 font-medium" style={{ color: "var(--foreground)" }}>
              Files <span style={{ color: "#EF4444" }}>*</span>
            </label>
            <button
              onClick={handleAddFile}
              disabled={files.length >= 3}
              className="w-full p-8 rounded-lg border-2 border-dashed transition-all hover:bg-white/5 disabled:opacity-50"
              style={{
                borderColor: errors.files ? "#EF4444" : "#14B8A6",
                animation: "marchingAnts 0.5s linear infinite",
              }}
            >
              <Cloud className="h-12 w-12 mx-auto mb-2" style={{ color: "#14B8A6" }} />
              <p className="font-medium mb-1" style={{ color: "var(--foreground)" }}>
                Drag and drop files here or click to browse
              </p>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                PDF, JPG, PNG — Max 10MB per file
              </p>
              {files.length > 0 && (
                <p className="text-sm mt-2" style={{ color: "#14B8A6" }}>
                  {files.length}/3 files added
                </p>
              )}
            </button>
            {errors.files && (
              <p className="text-sm mt-1" style={{ color: "#EF4444" }}>
                {errors.files}
              </p>
            )}
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div className="space-y-2">
              {files.map((file) => (
                <div
                  key={file.name}
                  className="p-3 rounded-lg flex items-center justify-between"
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: file.error ? "1px solid #EF4444" : "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div className="flex items-center gap-3 flex-1">
                    {file.mimeType === "application/pdf" ? (
                      <FileText className="h-5 w-5" style={{ color: "#EF4444" }} />
                    ) : (
                      <ImageIcon className="h-5 w-5" style={{ color: "#10B981" }} />
                    )}
                    <div className="flex-1">
                      <p className="font-medium" style={{ color: "var(--foreground)" }}>
                        {file.name}
                      </p>
                      <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                        {file.size}
                      </p>
                      {file.error ? (
                        <p className="text-sm" style={{ color: "#EF4444" }}>
                          {file.error}
                        </p>
                      ) : (
                        <div
                          className="w-full h-1 rounded-full mt-1"
                          style={{ background: "rgba(255, 255, 255, 0.1)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${file.progress}%`,
                              background: "#10B981",
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFile(file.name)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X className="h-4 w-4" style={{ color: "var(--foreground)" }} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg border transition-colors"
            style={{
              background: "transparent",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-lg font-semibold transition-all hover:scale-105"
            style={{
              background: "#F97316",
              color: "#FFF",
            }}
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
}

// Confirm Dialog Component
interface ConfirmDialogProps {
  title: string;
  message: string;
  details?: string;
  warning?: boolean;
  confirmText: string;
  confirmStyle: React.CSSProperties;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  title,
  message,
  details,
  warning,
  confirmText,
  confirmStyle,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "var(--surface-overlay)",
        backdropFilter: "blur(8px)",
      }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{
          background: "var(--popover)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>

        {warning && (
          <div
            className="p-3 rounded-lg mb-4 flex items-center gap-2"
            style={{
              background: "var(--error-bg)",
              border: "1px solid var(--error)",
            }}
          >
            <AlertTriangle className="h-5 w-5 shrink-0" style={{ color: "var(--error)" }} />
            <p className="text-sm font-medium" style={{ color: "var(--error-foreground)" }}>
              Warning: This action cannot be undone
            </p>
          </div>
        )}

        <p className="mb-2 text-sm" style={{ color: "var(--foreground)" }}>
          {message}
        </p>

        {details && (
          <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
            {details}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-6 py-2 rounded-lg border transition-colors"
            style={{
              background: "transparent",
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button onClick={onConfirm} className="px-6 py-2 rounded-lg font-semibold transition-all hover:opacity-90" style={confirmStyle}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
