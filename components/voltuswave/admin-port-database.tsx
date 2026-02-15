"use client";

import { useState, useMemo } from "react";
import {
  Search, Plus, Upload, X, ChevronDown, Edit2, Power, PowerOff,
  Lock, Download, Check, AlertCircle, ChevronLeft, ChevronRight,
} from "lucide-react";

interface Port {
  id: string;
  code: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  status: "Active" | "Inactive";
}

const SEED_PORTS: Port[] = [
  { id: "PORT-001", code: "INNSA", name: "Nhava Sheva", city: "Mumbai", country: "India", flag: "🇮🇳", status: "Active" },
  { id: "PORT-002", code: "INMUN", name: "Mundra", city: "Mundra", country: "India", flag: "🇮🇳", status: "Active" },
  { id: "PORT-003", code: "INMAA", name: "Chennai", city: "Chennai", country: "India", flag: "🇮🇳", status: "Active" },
  { id: "PORT-004", code: "INKOK", name: "Kochi", city: "Kochi", country: "India", flag: "🇮🇳", status: "Active" },
  { id: "PORT-005", code: "INVTZ", name: "Visakhapatnam", city: "Vizag", country: "India", flag: "🇮🇳", status: "Active" },
  { id: "PORT-006", code: "AEJEA", name: "Jebel Ali", city: "Dubai", country: "UAE", flag: "🇦🇪", status: "Active" },
  { id: "PORT-007", code: "SGSIN", name: "Singapore", city: "Singapore", country: "Singapore", flag: "🇸🇬", status: "Active" },
  { id: "PORT-008", code: "GBFXT", name: "Felixstowe", city: "Felixstowe", country: "United Kingdom", flag: "🇬🇧", status: "Active" },
  { id: "PORT-009", code: "DEHAM", name: "Hamburg", city: "Hamburg", country: "Germany", flag: "🇩🇪", status: "Active" },
  { id: "PORT-010", code: "NLRTM", name: "Rotterdam", city: "Rotterdam", country: "Netherlands", flag: "🇳🇱", status: "Active" },
  { id: "PORT-011", code: "CNSHA", name: "Shanghai", city: "Shanghai", country: "China", flag: "🇨🇳", status: "Active" },
  { id: "PORT-012", code: "LKCMB", name: "Colombo", city: "Colombo", country: "Sri Lanka", flag: "🇱🇰", status: "Active" },
  { id: "PORT-013", code: "DJJIB", name: "Djibouti", city: "Djibouti", country: "Djibouti", flag: "🇩🇯", status: "Active" },
  { id: "PORT-014", code: "ZADUR", name: "Durban", city: "Durban", country: "South Africa", flag: "🇿🇦", status: "Active" },
  { id: "PORT-015", code: "BRSSZ", name: "Santos", city: "Santos", country: "Brazil", flag: "🇧🇷", status: "Inactive" },
];

const BULK_IMPORT_PORTS: Port[] = [
  { id: "PORT-016", code: "USNYC", name: "New York/New Jersey", city: "New York", country: "United States", flag: "🇺🇸", status: "Active" },
  { id: "PORT-017", code: "AEAUH", name: "Abu Dhabi", city: "Abu Dhabi", country: "UAE", flag: "🇦🇪", status: "Active" },
  { id: "PORT-018", code: "JPYOK", name: "Yokohama", city: "Yokohama", country: "Japan", flag: "🇯🇵", status: "Active" },
  { id: "PORT-019", code: "KRPUS", name: "Busan", city: "Busan", country: "South Korea", flag: "🇰🇷", status: "Active" },
];

interface AdminPortDatabaseProps {
  showToast: (msg: string, type?: string) => void;
}

export function AdminPortDatabase({ showToast }: AdminPortDatabaseProps) {
  const [ports, setPorts] = useState<Port[]>(SEED_PORTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [countryFilter, setCountryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "Active" | "Inactive">("all");
  const [sortBy, setSortBy] = useState<"code" | "name" | "country">("code");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const perPage = 8;

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [editingPort, setEditingPort] = useState<Port | null>(null);
  const [confirmAction, setConfirmAction] = useState<{ type: "activate" | "deactivate"; port: Port } | null>(null);

  // Add/Edit form state
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    city: "",
    country: "",
    status: "Active" as "Active" | "Inactive",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Bulk import state
  const [bulkImportStep, setBulkImportStep] = useState<"upload" | "processing" | "results">("upload");
  const [importProgress, setImportProgress] = useState(0);
  const [importResults, setImportResults] = useState({
    success: [] as string[],
    skipped: [] as string[],
    failed: [] as string[],
  });
  const [showSuccessDetails, setShowSuccessDetails] = useState(false);
  const [showSkippedDetails, setShowSkippedDetails] = useState(false);
  const [showFailedDetails, setShowFailedDetails] = useState(false);

  const uniqueCountries = useMemo(() => {
    const countries = Array.from(new Set(ports.map((p) => p.country))).sort();
    return countries;
  }, [ports]);

  const filteredPorts = useMemo(() => {
    let result = ports;

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.code.toLowerCase().includes(query) ||
          p.name.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query) ||
          p.country.toLowerCase().includes(query)
      );
    }

    // Country filter
    if (countryFilter !== "all") {
      result = result.filter((p) => p.country === countryFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((p) => p.status === statusFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return result;
  }, [ports, searchQuery, countryFilter, statusFilter, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredPorts.length / perPage);
  const paginatedPorts = filteredPorts.slice((page - 1) * perPage, page * perPage);

  const handleSort = (column: "code" | "name" | "country") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const openAddModal = () => {
    setFormData({ code: "", name: "", city: "", country: "", status: "Active" });
    setFormErrors({});
    setShowAddModal(true);
  };

  const openEditModal = (port: Port) => {
    setEditingPort(port);
    setFormData({
      code: port.code,
      name: port.name,
      city: port.city,
      country: port.country,
      status: port.status,
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const validateForm = (isEdit: boolean): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.code.trim()) {
      errors.code = "Port code is required";
    } else if (!isEdit) {
      // Check duplicate only for add
      const existing = ports.find((p) => p.code.toUpperCase() === formData.code.toUpperCase());
      if (existing) {
        errors.code = `Port code ${formData.code.toUpperCase()} already exists`;
      }
    }

    if (!formData.name.trim()) errors.name = "Port name is required";
    if (!formData.city.trim()) errors.city = "City is required";
    if (!formData.country.trim()) errors.country = "Country is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddPort = () => {
    if (!validateForm(false)) return;

    const newPort: Port = {
      id: `PORT-${String(ports.length + 1).padStart(3, "0")}`,
      code: formData.code.toUpperCase(),
      name: formData.name,
      city: formData.city,
      country: formData.country,
      flag: "🏳️", // Default flag
      status: formData.status,
    };

    setPorts([...ports, newPort]);
    showToast(`Port ${newPort.code} — ${newPort.name} added successfully`, "success");
    setShowAddModal(false);
  };

  const handleEditPort = () => {
    if (!editingPort || !validateForm(true)) return;

    setPorts(
      ports.map((p) =>
        p.id === editingPort.id
          ? { ...p, name: formData.name, city: formData.city, country: formData.country, status: formData.status }
          : p
      )
    );
    showToast("Port updated", "success");
    setShowEditModal(false);
    setEditingPort(null);
  };

  const handleToggleStatus = (port: Port, newStatus: "Active" | "Inactive") => {
    setPorts(ports.map((p) => (p.id === port.id ? { ...p, status: newStatus } : p)));
    showToast(
      `Port ${port.code} ${newStatus === "Active" ? "reactivated" : "deactivated"}`,
      newStatus === "Active" ? "success" : "info"
    );
    setConfirmAction(null);
  };

  const handleBulkImport = () => {
    showToast("Downloading port_import_template.csv...", "info");
  };

  const simulateBulkImport = () => {
    setBulkImportStep("processing");
    setImportProgress(0);

    const interval = setInterval(() => {
      setImportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Simulate results
          const success = BULK_IMPORT_PORTS.map((p) => `${p.code} — ${p.name}`);
          const skipped = ["INNSA — Nhava Sheva (duplicate code)"];
          const failed = ["USLA — Los Angeles (missing city)"];

          setImportResults({ success, skipped, failed });
          setBulkImportStep("results");

          // Add the successful ports to the list
          setPorts([...ports, ...BULK_IMPORT_PORTS]);

          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const closeBulkModal = () => {
    setShowBulkModal(false);
    setBulkImportStep("upload");
    setImportProgress(0);
    setImportResults({ success: [], skipped: [], failed: [] });
    setShowSuccessDetails(false);
    setShowSkippedDetails(false);
    setShowFailedDetails(false);
  };

  return (
    <div className="min-h-screen p-6 animate-fade-in" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-3xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
              Port Database
            </h1>
            <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
              Manage ports used across the platform
            </p>
          </div>
          <div
            className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
            style={{ background: "var(--accent)", color: "#FFFFFF" }}
          >
            <Lock className="w-3 h-3" />
            Super Admin Only
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            onClick={openAddModal}
            className="px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all"
            style={{ background: "#14B8A6", color: "#FFFFFF" }}
          >
            <Plus className="w-4 h-4" />
            Add Port
          </button>
          <button
            onClick={() => setShowBulkModal(true)}
            className="px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all border"
            style={{ borderColor: "var(--border)", color: "var(--foreground)", background: "var(--card)" }}
          >
            <Upload className="w-4 h-4" />
            Bulk Import
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-4 flex-wrap">
        {/* Search */}
        <div className="flex-1 min-w-[280px] relative">
          <Search className="absolute left-3 top-3 w-5 h-5" style={{ color: "var(--muted-foreground)" }} />
          <input
            type="text"
            placeholder="Search by port name, code, city, or country"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-10 py-2.5 rounded-lg border font-body text-sm"
            style={{
              background: "var(--input)",
              borderColor: "var(--input-border)",
              color: "var(--foreground)",
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 p-0.5 rounded hover:bg-gray-200 transition"
            >
              <X className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
            </button>
          )}
        </div>

        {/* Country Filter */}
        <select
          value={countryFilter}
          onChange={(e) => {
            setCountryFilter(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-lg border font-body text-sm"
          style={{
            background: "var(--input)",
            borderColor: "var(--input-border)",
            color: "var(--foreground)",
          }}
        >
          <option value="all">All Countries</option>
          {uniqueCountries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as any);
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-lg border font-body text-sm"
          style={{
            background: "var(--input)",
            borderColor: "var(--input-border)",
            color: "var(--foreground)",
          }}
        >
          <option value="all">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      {paginatedPorts.length === 0 ? (
        <div
          className="text-center py-16 rounded-xl"
          style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
        >
          <p className="text-lg font-medium mb-2" style={{ color: "var(--foreground)" }}>
            No ports match your search
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setCountryFilter("all");
              setStatusFilter("all");
            }}
            className="text-sm underline"
            style={{ color: "var(--accent)" }}
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          <div
            className="rounded-xl border overflow-hidden"
            style={{ background: "var(--card)", borderColor: "var(--card-border)" }}
          >
            <table className="w-full">
              <thead>
                <tr style={{ background: "var(--muted)", borderBottom: "1px solid var(--border)" }}>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none"
                    style={{ color: "var(--muted-foreground)" }}
                    onClick={() => handleSort("code")}
                  >
                    Code {sortBy === "code" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none"
                    style={{ color: "var(--muted-foreground)" }}
                    onClick={() => handleSort("name")}
                  >
                    Name {sortBy === "name" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    City
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none"
                    style={{ color: "var(--muted-foreground)" }}
                    onClick={() => handleSort("country")}
                  >
                    Country {sortBy === "country" && (sortOrder === "asc" ? "↑" : "↓")}
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Status
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedPorts.map((port, idx) => (
                  <tr
                    key={port.id}
                    className="border-t transition-colors"
                    style={{
                      borderColor: "var(--border)",
                      animation: `fadeInUp 0.3s ease-out ${idx * 0.05}s backwards`,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td className="px-6 py-4 font-mono text-sm font-bold" style={{ color: "#14B8A6" }}>
                      {port.code}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium" style={{ color: "var(--foreground)" }}>
                      {port.name}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: "var(--muted-foreground)" }}>
                      {port.city}
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: "var(--foreground)" }}>
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{port.flag}</span>
                        {port.country}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: port.status === "Active" ? "var(--success-bg)" : "var(--muted)",
                          color: port.status === "Active" ? "var(--success-foreground)" : "var(--muted-foreground)",
                        }}
                      >
                        {port.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(port)}
                          className="p-1.5 rounded hover:bg-gray-100 transition"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" style={{ color: "var(--accent)" }} />
                        </button>
                        {port.status === "Active" ? (
                          <button
                            onClick={() => setConfirmAction({ type: "deactivate", port })}
                            className="p-1.5 rounded hover:bg-gray-100 transition"
                            title="Deactivate"
                          >
                            <PowerOff className="w-4 h-4" style={{ color: "var(--error)" }} />
                          </button>
                        ) : (
                          <button
                            onClick={() => setConfirmAction({ type: "activate", port })}
                            className="p-1.5 rounded hover:bg-gray-100 transition"
                            title="Activate"
                          >
                            <Power className="w-4 h-4" style={{ color: "var(--success)" }} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filteredPorts.length)} of{" "}
              {filteredPorts.length} ports
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-3 py-1.5 rounded-lg border text-sm font-medium flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                  background: "var(--card)",
                }}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="px-3 py-1.5 rounded-lg border text-sm font-medium flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                  background: "var(--card)",
                }}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add Port Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "var(--surface-overlay)" }}
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="rounded-2xl p-6 max-w-lg w-full shadow-2xl"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6 font-heading" style={{ color: "var(--foreground)" }}>
              Add Port
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Port Code *
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value.toUpperCase() })
                  }
                  className="w-full px-3 py-2 rounded-lg border text-sm font-mono"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.code ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="e.g., INNSA"
                />
                {formErrors.code && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.code}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Port Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.name ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="e.g., Nhava Sheva"
                />
                {formErrors.name && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  City *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.city ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="e.g., Mumbai"
                />
                {formErrors.city && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.city}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Country *
                </label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.country ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="e.g., India"
                  list="countries"
                />
                <datalist id="countries">
                  {uniqueCountries.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
                {formErrors.country && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.country}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Status
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.status === "Active"}
                    onChange={(e) => setFormData({ ...formData, status: e.target.checked ? "Active" : "Inactive" })}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-sm" style={{ color: "var(--foreground)" }}>
                    Active
                  </span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddPort}
                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm"
                style={{ background: "#14B8A6", color: "#FFFFFF" }}
              >
                Add Port
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2.5 rounded-lg font-medium text-sm border"
                style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Port Modal */}
      {showEditModal && editingPort && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "var(--surface-overlay)" }}
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="rounded-2xl p-6 max-w-lg w-full shadow-2xl"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6 font-heading" style={{ color: "var(--foreground)" }}>
              Edit Port
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Port Code
                </label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ background: "var(--muted)", borderColor: "var(--border)" }}>
                  <Lock className="w-4 h-4" style={{ color: "var(--muted-foreground)" }} />
                  <span className="font-mono text-sm font-bold" style={{ color: "var(--muted-foreground)" }}>
                    {formData.code}
                  </span>
                  <span className="text-xs ml-auto" style={{ color: "var(--muted-foreground)" }} title="Port code cannot be changed">
                    Read-only
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Port Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.name ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                />
                {formErrors.name && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  City *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.city ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                />
                {formErrors.city && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.city}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Country *
                </label>
                <input
                  type="text"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border text-sm"
                  style={{
                    background: "var(--input)",
                    borderColor: formErrors.country ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  list="countries"
                />
                {formErrors.country && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {formErrors.country}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--foreground)" }}>
                  Status
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.status === "Active"}
                    onChange={(e) => setFormData({ ...formData, status: e.target.checked ? "Active" : "Inactive" })}
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-sm" style={{ color: "var(--foreground)" }}>
                    Active
                  </span>
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleEditPort}
                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm"
                style={{ background: "#14B8A6", color: "#FFFFFF" }}
              >
                Save Changes
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2.5 rounded-lg font-medium text-sm border"
                style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmAction && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "var(--surface-overlay)" }}
          onClick={() => setConfirmAction(null)}
        >
          <div
            className="rounded-2xl p-6 max-w-md w-full shadow-2xl"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 font-heading" style={{ color: "var(--foreground)" }}>
              {confirmAction.type === "deactivate" ? "Deactivate Port?" : "Reactivate Port?"}
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
              {confirmAction.type === "deactivate"
                ? `Deactivate port ${confirmAction.port.code} — ${confirmAction.port.name}? It will be hidden from rate search and order creation.`
                : `Reactivate port ${confirmAction.port.code} — ${confirmAction.port.name}?`}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() =>
                  handleToggleStatus(
                    confirmAction.port,
                    confirmAction.type === "deactivate" ? "Inactive" : "Active"
                  )
                }
                className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm"
                style={{
                  background: confirmAction.type === "deactivate" ? "var(--error)" : "var(--success)",
                  color: "#FFFFFF",
                }}
              >
                {confirmAction.type === "deactivate" ? "Deactivate" : "Reactivate"}
              </button>
              <button
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2.5 rounded-lg font-medium text-sm border"
                style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Import Modal */}
      {showBulkModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "var(--surface-overlay)" }}
          onClick={closeBulkModal}
        >
          <div
            className="rounded-2xl p-6 max-w-2xl w-full shadow-2xl"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6 font-heading" style={{ color: "var(--foreground)" }}>
              Bulk Import Ports
            </h2>

            {bulkImportStep === "upload" && (
              <>
                <div
                  className="border-2 border-dashed rounded-xl p-12 text-center mb-6 relative overflow-hidden"
                  style={{ borderColor: "#14B8A6" }}
                >
                  <style>{`
                    @keyframes marching-ants {
                      0% { stroke-dashoffset: 0; }
                      100% { stroke-dashoffset: 20; }
                    }
                  `}</style>
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <rect
                      x="0"
                      y="0"
                      width="100%"
                      height="100%"
                      fill="none"
                      stroke="#14B8A6"
                      strokeWidth="2"
                      strokeDasharray="10 10"
                      style={{ animation: "marching-ants 0.5s linear infinite" }}
                    />
                  </svg>
                  <Upload className="w-12 h-12 mx-auto mb-3" style={{ color: "#14B8A6" }} />
                  <p className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
                    Drag and drop your CSV file here
                  </p>
                  <p className="text-sm mb-4" style={{ color: "var(--muted-foreground)" }}>
                    or click to browse files
                  </p>
                  <button
                    onClick={simulateBulkImport}
                    className="px-4 py-2 rounded-lg font-medium text-sm"
                    style={{ background: "#14B8A6", color: "#FFFFFF" }}
                  >
                    Select File
                  </button>
                </div>

                <div className="mb-4">
                  <button
                    onClick={handleBulkImport}
                    className="text-sm underline flex items-center gap-2"
                    style={{ color: "var(--accent)" }}
                  >
                    <Download className="w-4 h-4" />
                    Download Template
                  </button>
                  <p className="text-xs mt-2" style={{ color: "var(--muted-foreground)" }}>
                    Template format: CSV with columns: <strong>port_code, port_name, city, country</strong>
                  </p>
                </div>
              </>
            )}

            {bulkImportStep === "processing" && (
              <div className="py-8">
                <p className="text-center text-lg font-semibold mb-4" style={{ color: "var(--foreground)" }}>
                  Processing your file...
                </p>
                <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${importProgress}%`,
                      background: "linear-gradient(90deg, #14B8A6, #10B981)",
                    }}
                  />
                </div>
                <p className="text-center text-sm mt-2" style={{ color: "var(--muted-foreground)" }}>
                  {importProgress}%
                </p>
              </div>
            )}

            {bulkImportStep === "results" && (
              <div className="space-y-4">
                {/* Success */}
                <div
                  className="p-4 rounded-xl border"
                  style={{ background: "var(--success-bg)", borderColor: "var(--success)" }}
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setShowSuccessDetails(!showSuccessDetails)}
                  >
                    <div className="flex items-center gap-2">
                      <Check className="w-5 h-5" style={{ color: "var(--success)" }} />
                      <span className="font-semibold text-sm" style={{ color: "var(--success-foreground)" }}>
                        {importResults.success.length} ports imported successfully
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${showSuccessDetails ? "rotate-180" : ""}`}
                      style={{ color: "var(--success-foreground)" }}
                    />
                  </div>
                  {showSuccessDetails && (
                    <ul className="mt-3 space-y-1 text-xs" style={{ color: "var(--success-foreground)" }}>
                      {importResults.success.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Skipped */}
                <div
                  className="p-4 rounded-xl border"
                  style={{ background: "var(--warning-bg)", borderColor: "var(--warning)" }}
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setShowSkippedDetails(!showSkippedDetails)}
                  >
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" style={{ color: "var(--warning)" }} />
                      <span className="font-semibold text-sm" style={{ color: "var(--warning-foreground)" }}>
                        {importResults.skipped.length} port skipped (duplicate code)
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${showSkippedDetails ? "rotate-180" : ""}`}
                      style={{ color: "var(--warning-foreground)" }}
                    />
                  </div>
                  {showSkippedDetails && (
                    <ul className="mt-3 space-y-1 text-xs" style={{ color: "var(--warning-foreground)" }}>
                      {importResults.skipped.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Failed */}
                <div
                  className="p-4 rounded-xl border"
                  style={{ background: "var(--error-bg)", borderColor: "var(--error)" }}
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => setShowFailedDetails(!showFailedDetails)}
                  >
                    <div className="flex items-center gap-2">
                      <X className="w-5 h-5" style={{ color: "var(--error)" }} />
                      <span className="font-semibold text-sm" style={{ color: "var(--error-foreground)" }}>
                        {importResults.failed.length} port failed (missing city)
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${showFailedDetails ? "rotate-180" : ""}`}
                      style={{ color: "var(--error-foreground)" }}
                    />
                  </div>
                  {showFailedDetails && (
                    <ul className="mt-3 space-y-1 text-xs" style={{ color: "var(--error-foreground)" }}>
                      {importResults.failed.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  onClick={closeBulkModal}
                  className="w-full px-4 py-2.5 rounded-lg font-medium text-sm mt-6"
                  style={{ background: "#14B8A6", color: "#FFFFFF" }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Keyframes */}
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
      `}</style>
    </div>
  );
}
