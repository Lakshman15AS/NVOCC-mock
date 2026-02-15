"use client";

import { useState, useMemo } from "react";
import {
  Shield, UserPlus, Edit2, Ban, RefreshCw, List, X, Copy, Check,
  Lock, Eye, EyeOff, AlertTriangle, Users, UserCheck, UserX, Clock,
} from "lucide-react";

// ========== TYPES ==========
interface ActivityLogEntry {
  action: string;
  entity: string;
  timestamp: string;
  details: string;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Operations" | "Finance" | "Customer Service";
  status: "Active" | "Inactive";
  phone: string;
  createdAt: string;
  lastLogin: string;
  activityLog: ActivityLogEntry[];
}

interface AdminUserManagementProps {
  showToast: (msg: string, type?: string) => void;
}

// ========== SEED DATA ==========
const SEED_USERS: AdminUser[] = [
  {
    id: "USR-001",
    name: "Priya Sharma",
    email: "priya@voltuswave.com",
    role: "Super Admin",
    status: "Active",
    phone: "+91-98765-00001",
    createdAt: "2025-06-01",
    lastLogin: "2026-02-14T09:30:00",
    activityLog: [
      {
        action: "Verified Document",
        entity: "DOC-006",
        timestamp: "2026-02-14T09:30:00",
        details: "Verified BL_Iyer_224.pdf for ORD-20260224",
      },
      {
        action: "Created Invoice",
        entity: "INV-20260055",
        timestamp: "2026-02-13T17:00:00",
        details: "Invoice for Vikram Singh — ORD-20260218 — $8,750",
      },
      {
        action: "Created Order",
        entity: "ORD-20260225",
        timestamp: "2026-02-14T08:15:00",
        details: "John Doe — Chennai → Singapore — 2×20GP",
      },
      {
        action: "Converted Lead",
        entity: "LEAD-003",
        timestamp: "2026-02-13T14:00:00",
        details: "Chen Wei converted to customer",
      },
      {
        action: "Deactivated User",
        entity: "USR-006",
        timestamp: "2026-02-10T09:00:00",
        details: "Kavita Desai — On extended leave",
      },
      {
        action: "Updated Rate",
        entity: "RATE-005",
        timestamp: "2026-02-11T15:00:00",
        details: "Chennai → Shanghai: $1,350 → $1,400",
      },
    ],
  },
  {
    id: "USR-002",
    name: "Vikram Singh",
    email: "vikram.ops@voltuswave.com",
    role: "Operations",
    status: "Active",
    phone: "+91-98765-00002",
    createdAt: "2025-06-15",
    lastLogin: "2026-02-14T08:15:00",
    activityLog: [
      {
        action: "Updated Tracking",
        entity: "ORD-20260189",
        timestamp: "2026-02-14T09:30:00",
        details: "Status: In Transit → Arrived at Jebel Ali",
      },
      {
        action: "Uploaded Document",
        entity: "DOC-015",
        timestamp: "2026-02-04T15:30:00",
        details: "BL_Kumar_215.pdf for ORD-20260215",
      },
      {
        action: "Updated Order",
        entity: "ORD-20260185",
        timestamp: "2026-02-12T16:00:00",
        details: "Status: In Transit → Arrived",
      },
      {
        action: "Verified Document",
        entity: "DOC-008",
        timestamp: "2026-02-08T11:15:00",
        details: "Invoice_Iyer_175.pdf verified",
      },
    ],
  },
  {
    id: "USR-003",
    name: "Neha Gupta",
    email: "neha@voltuswave.com",
    role: "Finance",
    status: "Active",
    phone: "+91-98765-00003",
    createdAt: "2025-07-01",
    lastLogin: "2026-02-13T17:00:00",
    activityLog: [
      {
        action: "Created Invoice",
        entity: "INV-20260052",
        timestamp: "2026-02-05T14:00:00",
        details: "John Doe — ORD-20260189 — $5,850",
      },
      {
        action: "Recorded Payment",
        entity: "INV-20260052",
        timestamp: "2026-02-12T10:30:00",
        details: "$3,000 via Bank Transfer — NEFT-20260212-4455",
      },
      {
        action: "Uploaded Document",
        entity: "DOC-017",
        timestamp: "2026-02-11T09:00:00",
        details: "PaymentReceipt_Kumar.pdf",
      },
    ],
  },
  {
    id: "USR-004",
    name: "Arjun Reddy",
    email: "arjun.cs@voltuswave.com",
    role: "Customer Service",
    status: "Active",
    phone: "+91-98765-00004",
    createdAt: "2026-02-12",
    lastLogin: "2026-02-14T10:00:00",
    activityLog: [
      {
        action: "Updated Lead",
        entity: "LEAD-002",
        timestamp: "2026-02-12T14:30:00",
        details: "Status: New → Contacted — Called Fatima Al-Rashid",
      },
      {
        action: "Updated Lead",
        entity: "LEAD-008",
        timestamp: "2026-02-13T11:00:00",
        details: "Status: New → Contacted — Emailed Lisa Chen",
      },
    ],
  },
  {
    id: "USR-005",
    name: "Rahul Joshi",
    email: "rahul@voltuswave.com",
    role: "Operations",
    status: "Active",
    phone: "+91-98765-00005",
    createdAt: "2025-09-10",
    lastLogin: "2026-02-13T16:30:00",
    activityLog: [
      {
        action: "Updated Tracking",
        entity: "ORD-20260215",
        timestamp: "2026-02-06T10:00:00",
        details: "Status: Booked → In Transit",
      },
      {
        action: "Created Order",
        entity: "ORD-20260220",
        timestamp: "2026-02-13T09:00:00",
        details: "Priya Nair — Kochi → Hamburg — 4×20RF",
      },
    ],
  },
  {
    id: "USR-006",
    name: "Kavita Desai",
    email: "kavita@voltuswave.com",
    role: "Operations",
    status: "Inactive",
    phone: "+91-98765-00006",
    createdAt: "2025-08-01",
    lastLogin: "2026-01-20T11:00:00",
    activityLog: [
      {
        action: "Updated Tracking",
        entity: "ORD-20260145",
        timestamp: "2026-01-15T14:00:00",
        details: "Status: Booked → In Transit",
      },
    ],
  },
];

const CURRENT_USER_ID = "USR-001"; // Priya Sharma

// ========== UTILITIES ==========
function formatRelativeTime(timestamp: string): string {
  if (timestamp === "Never") return "Never";
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatDateTime(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function generatePassword(): string {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*";
  const all = upper + lower + numbers + symbols;
  let password = "";
  password += upper[Math.floor(Math.random() * upper.length)];
  password += lower[Math.floor(Math.random() * lower.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  for (let i = 0; i < 8; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }
  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}

// ========== MAIN COMPONENT ==========
export function AdminUserManagement({ showToast }: AdminUserManagementProps) {
  const [users, setUsers] = useState<AdminUser[]>(SEED_USERS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    type: "deactivate" | "reactivate";
    user: AdminUser;
  } | null>(null);

  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === "Active").length;
    const inactive = users.filter((u) => u.status === "Inactive").length;
    return { total, active, inactive };
  }, [users]);

  const handleDeactivate = (user: AdminUser) => {
    setConfirmAction({ type: "deactivate", user });
    setShowConfirmModal(true);
  };

  const handleReactivate = (user: AdminUser) => {
    setConfirmAction({ type: "reactivate", user });
    setShowConfirmModal(true);
  };

  const confirmStatusChange = () => {
    if (!confirmAction) return;
    const { type, user } = confirmAction;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === user.id ? { ...u, status: type === "deactivate" ? "Inactive" : "Active" } : u
      )
    );
    showToast(`User ${type === "deactivate" ? "deactivated" : "reactivated"}`, "success");
    setShowConfirmModal(false);
    setConfirmAction(null);
  };

  const handleAddUser = (userData: Omit<AdminUser, "id" | "createdAt" | "lastLogin" | "activityLog" | "status">) => {
    const newUser: AdminUser = {
      ...userData,
      id: `USR-${String(users.length + 1).padStart(3, "0")}`,
      status: "Active",
      createdAt: "2026-02-14",
      lastLogin: "Never",
      activityLog: [],
    };
    setUsers((prev) => [...prev, newUser]);
    showToast(`User ${userData.name} created successfully`, "success");
    setShowAddModal(false);
  };

  const handleEditUser = (userData: Omit<AdminUser, "id" | "createdAt" | "lastLogin" | "activityLog">) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === selectedUser?.id ? { ...u, ...userData } : u))
    );
    showToast("User updated", "success");
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const openActivity = (user: AdminUser) => {
    setSelectedUser(user);
    setShowActivityModal(true);
  };

  const openEdit = (user: AdminUser) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
              User Management
            </h1>
            <div
              className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
              style={{
                background: "var(--muted)",
                color: "var(--muted-foreground)",
              }}
            >
              <Lock className="h-3 w-3" />
              Super Admin Only
            </div>
          </div>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Manage admin and staff accounts
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-2"
          style={{
            background: "var(--cta)",
            color: "var(--cta-foreground)",
            boxShadow: "0 4px 12px var(--glow-cta)",
          }}
        >
          <UserPlus className="h-4 w-4" />
          Add User
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div
          className="p-4 rounded-xl"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center"
              style={{ background: "var(--muted)" }}
            >
              <Users className="h-5 w-5" style={{ color: "var(--foreground)" }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Total Users
              </p>
              <p className="text-2xl font-bold font-mono" style={{ color: "var(--foreground)" }}>
                {stats.total}
              </p>
            </div>
          </div>
        </div>

        <div
          className="p-4 rounded-xl"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center"
              style={{ background: "var(--success-bg)" }}
            >
              <UserCheck className="h-5 w-5" style={{ color: "var(--success)" }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Active
              </p>
              <p className="text-2xl font-bold font-mono" style={{ color: "var(--success)" }}>
                {stats.active}
              </p>
            </div>
          </div>
        </div>

        <div
          className="p-4 rounded-xl"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(16px)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center"
              style={{ background: "var(--muted)" }}
            >
              <UserX className="h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Inactive
              </p>
              <p className="text-2xl font-bold font-mono" style={{ color: "var(--muted-foreground)" }}>
                {stats.inactive}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(16px)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: "var(--surface-card)", borderBottom: "1px solid var(--border)" }}>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                NAME
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                EMAIL
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                ROLE
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                STATUS
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                LAST LOGIN
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                CREATED
              </th>
              <th className="px-6 py-4 text-left font-semibold" style={{ color: "var(--muted-foreground)" }}>
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const isCurrentUser = user.id === CURRENT_USER_ID;
              const isInactive = user.status === "Inactive";
              return (
                <tr
                  key={user.id}
                  className="border-t transition-all"
                  style={{
                    borderColor: "var(--border)",
                    opacity: isInactive ? 0.6 : 1,
                    textDecoration: isInactive ? "line-through" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isInactive) e.currentTarget.style.background = "var(--surface-table-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                        {user.name}
                      </span>
                      {isCurrentUser && (
                        <span
                          className="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-md text-xs font-medium"
                          style={{
                            background: "var(--accent)",
                            color: "#FFF",
                          }}
                        >
                          Current User
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4" style={{ color: "var(--accent)" }}>
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <RoleBadge role={user.role} />
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: user.status === "Active" ? "var(--success-bg)" : "var(--muted)",
                        color: user.status === "Active" ? "var(--success)" : "var(--muted-foreground)",
                      }}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4" style={{ color: "var(--muted-foreground)" }}>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      <span title={user.lastLogin !== "Never" ? formatDateTime(user.lastLogin) : ""}>
                        {formatRelativeTime(user.lastLogin)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
                    {user.createdAt}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEdit(user)}
                        className="p-1.5 rounded hover:bg-opacity-80 transition-colors"
                        style={{ background: "var(--muted)" }}
                        title="Edit User"
                      >
                        <Edit2 className="h-4 w-4" style={{ color: "var(--foreground)" }} />
                      </button>
                      {!isCurrentUser && user.status === "Active" && (
                        <button
                          onClick={() => handleDeactivate(user)}
                          className="p-1.5 rounded hover:bg-opacity-80 transition-colors"
                          style={{ background: "var(--error-bg)" }}
                          title="Deactivate User"
                        >
                          <Ban className="h-4 w-4" style={{ color: "var(--error)" }} />
                        </button>
                      )}
                      {user.status === "Inactive" && (
                        <button
                          onClick={() => handleReactivate(user)}
                          className="p-1.5 rounded hover:bg-opacity-80 transition-colors"
                          style={{ background: "var(--success-bg)" }}
                          title="Reactivate User"
                        >
                          <RefreshCw className="h-4 w-4" style={{ color: "var(--success)" }} />
                        </button>
                      )}
                      <button
                        onClick={() => openActivity(user)}
                        className="p-1.5 rounded hover:bg-opacity-80 transition-colors"
                        style={{ background: "var(--muted)" }}
                        title="View Activity"
                      >
                        <List className="h-4 w-4" style={{ color: "var(--foreground)" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddUserModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddUser}
          existingEmails={users.map((u) => u.email)}
          showToast={showToast}
        />
      )}
      {showEditModal && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
          }}
          onSave={handleEditUser}
          existingEmails={users.filter((u) => u.id !== selectedUser.id).map((u) => u.email)}
          showToast={showToast}
        />
      )}
      {showActivityModal && selectedUser && (
        <ActivityLogModal
          user={selectedUser}
          onClose={() => {
            setShowActivityModal(false);
            setSelectedUser(null);
          }}
        />
      )}
      {showConfirmModal && confirmAction && (
        <ConfirmModal
          action={confirmAction}
          onConfirm={confirmStatusChange}
          onCancel={() => {
            setShowConfirmModal(false);
            setConfirmAction(null);
          }}
        />
      )}
    </div>
  );
}

// ========== ROLE BADGE ==========
function RoleBadge({ role }: { role: AdminUser["role"] }) {
  const config = {
    "Super Admin": { bg: "#E9D5FF", color: "#7C3AED", icon: Shield },
    Operations: { bg: "#DBEAFE", color: "#2563EB", icon: null },
    Finance: { bg: "#D1FAE5", color: "#059669", icon: null },
    "Customer Service": { bg: "#CCFBF1", color: "#0D9488", icon: null },
  };
  const { bg, color, icon: Icon } = config[role];
  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1"
      style={{ background: bg, color }}
    >
      {Icon && <Icon className="h-3 w-3" />}
      {role}
    </span>
  );
}

// ========== ADD USER MODAL ==========
interface AddUserModalProps {
  onClose: () => void;
  onSave: (userData: Omit<AdminUser, "id" | "createdAt" | "lastLogin" | "activityLog" | "status">) => void;
  existingEmails: string[];
  showToast: (msg: string, type?: string) => void;
}

function AddUserModal({ onClose, onSave, existingEmails, showToast }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "+91-",
    role: "Operations" as AdminUser["role"],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordCopied, setPasswordCopied] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    else if (existingEmails.includes(formData.email)) newErrors.email = "Email already exists";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) {
      // Shake animation on invalid fields
      return;
    }
    const password = generatePassword();
    setGeneratedPassword(password);
    setShowPassword(true);
  };

  const handleDone = () => {
    onSave(formData);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(generatedPassword);
    setPasswordCopied(true);
    showToast("Password copied to clipboard", "success");
    setTimeout(() => setPasswordCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl p-6 relative"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(24px)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
            Add User
          </h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-opacity-80 transition-colors">
            <X className="h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
          </button>
        </div>

        {!showPassword ? (
          <>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                  Full Name <span style={{ color: "var(--error)" }}>*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border transition-all"
                  style={{
                    background: "var(--input)",
                    borderColor: errors.name ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="Enter full name"
                />
                {errors.name && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                  Email <span style={{ color: "var(--error)" }}>*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border transition-all"
                  style={{
                    background: "var(--input)",
                    borderColor: errors.email ? "var(--error)" : "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="user@voltuswave.com"
                />
                {errors.email && (
                  <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                  Phone
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border transition-all"
                  style={{
                    background: "var(--input)",
                    borderColor: "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                  placeholder="+91-98765-12345"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                  Role <span style={{ color: "var(--error)" }}>*</span>
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as AdminUser["role"] })}
                  className="w-full px-4 py-2 rounded-lg border transition-all"
                  style={{
                    background: "var(--input)",
                    borderColor: "var(--input-border)",
                    color: "var(--foreground)",
                  }}
                >
                  <option value="Operations">Operations</option>
                  <option value="Finance">Finance</option>
                  <option value="Customer Service">Customer Service</option>
                </select>
                <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                  Cannot create Super Admin users
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: "var(--muted)",
                  color: "var(--foreground)",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: "var(--accent)",
                  color: "#FFF",
                }}
              >
                Generate Password
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              <div
                className="p-4 rounded-lg flex items-center justify-between"
                style={{
                  background: "rgba(20, 184, 166, 0.1)",
                  border: "1px solid rgba(20, 184, 166, 0.3)",
                }}
              >
                <code
                  className="text-lg font-mono font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  {generatedPassword}
                </code>
                <button
                  onClick={copyPassword}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                  style={{
                    background: passwordCopied ? "var(--success)" : "var(--accent)",
                    color: "#FFF",
                  }}
                >
                  {passwordCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div
                className="p-3 rounded-lg flex items-start gap-2"
                style={{
                  background: "var(--warning-bg)",
                  border: "1px solid var(--warning)",
                }}
              >
                <AlertTriangle className="h-4 w-4 mt-0.5" style={{ color: "var(--warning)" }} />
                <p className="text-sm" style={{ color: "var(--warning-foreground)" }}>
                  Save this password — it won't be shown again
                </p>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: "var(--cta)",
                color: "#FFF",
              }}
            >
              Done
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ========== EDIT USER MODAL ==========
interface EditUserModalProps {
  user: AdminUser;
  onClose: () => void;
  onSave: (userData: Omit<AdminUser, "id" | "createdAt" | "lastLogin" | "activityLog">) => void;
  existingEmails: string[];
  showToast: (msg: string, type?: string) => void;
}

function EditUserModal({ user, onClose, onSave, existingEmails, showToast }: EditUserModalProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [passwordCopied, setPasswordCopied] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name || formData.name.length < 2) newErrors.name = "Name must be at least 2 characters";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format";
    else if (existingEmails.includes(formData.email)) newErrors.email = "Email already exists";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave(formData);
  };

  const handleResetPassword = () => {
    const password = generatePassword();
    setGeneratedPassword(password);
    setShowResetPassword(true);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(generatedPassword);
    setPasswordCopied(true);
    showToast("Password copied to clipboard", "success");
    setTimeout(() => setPasswordCopied(false), 2000);
  };

  const isSuperAdmin = user.role === "Super Admin";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl p-6 relative"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(24px)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
            Edit User
          </h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-opacity-80 transition-colors">
            <X className="h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
              Full Name <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border transition-all"
              style={{
                background: "var(--input)",
                borderColor: errors.name ? "var(--error)" : "var(--input-border)",
                color: "var(--foreground)",
              }}
            />
            {errors.name && (
              <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
              Email <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border transition-all"
              style={{
                background: "var(--input)",
                borderColor: errors.email ? "var(--error)" : "var(--input-border)",
                color: "var(--foreground)",
              }}
            />
            {errors.email && (
              <p className="text-xs mt-1" style={{ color: "var(--error)" }}>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
              Phone
            </label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border transition-all"
              style={{
                background: "var(--input)",
                borderColor: "var(--input-border)",
                color: "var(--foreground)",
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
              Role <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <div className="relative">
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value as AdminUser["role"] })}
                disabled={isSuperAdmin}
                className="w-full px-4 py-2 rounded-lg border transition-all"
                style={{
                  background: isSuperAdmin ? "var(--muted)" : "var(--input)",
                  borderColor: "var(--input-border)",
                  color: "var(--foreground)",
                  cursor: isSuperAdmin ? "not-allowed" : "pointer",
                }}
              >
                {isSuperAdmin && <option value="Super Admin">Super Admin</option>}
                <option value="Operations">Operations</option>
                <option value="Finance">Finance</option>
                <option value="Customer Service">Customer Service</option>
              </select>
              {isSuperAdmin && (
                <Lock
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4"
                  style={{ color: "var(--muted-foreground)" }}
                />
              )}
            </div>
          </div>

          <div>
            <button
              onClick={handleResetPassword}
              className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2"
              style={{
                background: "var(--warning-bg)",
                color: "var(--warning-foreground)",
                border: "1px solid var(--warning)",
              }}
            >
              <Lock className="h-4 w-4" />
              Reset Password
            </button>
          </div>

          {showResetPassword && (
            <div
              className="p-4 rounded-lg"
              style={{
                background: "rgba(20, 184, 166, 0.1)",
                border: "1px solid rgba(20, 184, 166, 0.3)",
              }}
            >
              <p className="text-sm font-medium mb-2" style={{ color: "var(--foreground)" }}>
                New Password:
              </p>
              <div className="flex items-center justify-between">
                <code className="text-base font-mono font-bold" style={{ color: "var(--accent)" }}>
                  {generatedPassword}
                </code>
                <button
                  onClick={copyPassword}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                  style={{
                    background: passwordCopied ? "var(--success)" : "var(--accent)",
                    color: "#FFF",
                  }}
                >
                  {passwordCopied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: "var(--muted)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: "var(--accent)",
              color: "#FFF",
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// ========== ACTIVITY LOG MODAL ==========
interface ActivityLogModalProps {
  user: AdminUser;
  onClose: () => void;
}

function ActivityLogModal({ user, onClose }: ActivityLogModalProps) {
  const getActionBadgeColor = (action: string) => {
    if (action.includes("Created")) return { bg: "#D1FAE5", color: "#065F46" };
    if (action.includes("Updated")) return { bg: "#DBEAFE", color: "#1E40AF" };
    if (action.includes("Verified")) return { bg: "#CCFBF1", color: "#0F766E" };
    if (action.includes("Uploaded")) return { bg: "#E9D5FF", color: "#7C3AED" };
    if (action.includes("Recorded")) return { bg: "#FEF3C7", color: "#92400E" };
    if (action.includes("Converted")) return { bg: "#D1FAE5", color: "#059669" };
    if (action.includes("Deactivated")) return { bg: "#FEE2E2", color: "#991B1B" };
    return { bg: "#F3F4F6", color: "#374151" };
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end p-4"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full rounded-xl p-6 relative overflow-y-auto"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(24px)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold font-heading" style={{ color: "var(--foreground)" }}>
              {user.name} — Activity Log
            </h2>
            <div className="mt-2">
              <RoleBadge role={user.role} />
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-opacity-80 transition-colors">
            <X className="h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
          </button>
        </div>

        {user.activityLog.length === 0 ? (
          <div className="text-center py-12">
            <p style={{ color: "var(--muted-foreground)" }}>No activity recorded yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {user.activityLog.map((log, idx) => {
              const { bg, color } = getActionBadgeColor(log.action);
              return (
                <div
                  key={idx}
                  className="p-4 rounded-lg border"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span
                      className="px-2 py-1 rounded text-xs font-semibold"
                      style={{ background: bg, color }}
                    >
                      {log.action}
                    </span>
                    <span className="text-xs font-mono" style={{ color: "var(--muted-foreground)" }}>
                      {formatDateTime(log.timestamp)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                      Entity:
                    </span>
                    <code className="text-sm font-mono" style={{ color: "var(--accent)" }}>
                      {log.entity}
                    </code>
                  </div>
                  <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                    {log.details}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-6 px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{
            background: "var(--accent)",
            color: "#FFF",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

// ========== CONFIRM MODAL ==========
interface ConfirmModalProps {
  action: {
    type: "deactivate" | "reactivate";
    user: AdminUser;
  };
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({ action, onConfirm, onCancel }: ConfirmModalProps) {
  const { type, user } = action;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "var(--surface-overlay)" }}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl p-6 relative"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(24px)",
          border: "1px solid var(--glass-border)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
          {type === "deactivate" ? "Deactivate User" : "Reactivate User"}
        </h3>
        <p className="text-sm mb-6" style={{ color: "var(--muted-foreground)" }}>
          {type === "deactivate"
            ? `Deactivate ${user.name}? They will lose access to the admin portal. You can reactivate them later.`
            : `Reactivate ${user.name}? They will regain access based on their role (${user.role}).`}
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: "var(--muted)",
              color: "var(--foreground)",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              background: type === "deactivate" ? "var(--error)" : "var(--success)",
              color: "#FFF",
            }}
          >
            {type === "deactivate" ? "Deactivate" : "Reactivate"}
          </button>
        </div>
      </div>
    </div>
  );
}
