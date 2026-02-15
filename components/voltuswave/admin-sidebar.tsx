"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, MapPin, DollarSign, Users, FileText,
  Receipt, Settings, ChevronDown, ChevronLeft, ChevronRight,
  ListOrdered, MessageSquarePlus, Plus, Upload, Table2,
  Truck, UserCheck, UserPlus, BookOpen, Globe, Wheat, ScrollText,
  Shield, User, Lock,
} from "lucide-react";
import { pendingRFQs, adminUser } from "@/lib/admin-data";

interface NavGroup {
  label: string;
  icon: React.ElementType;
  items: { id: string; label: string; icon: React.ElementType; badge?: number }[];
}

// Map nav IDs to routes
const navRoutes: { [key: string]: string } = {
  "admin-dashboard": "/admin/dashboard",
  "all-orders": "/admin/orders",
  "quote-requests": "/admin/rfqs",
  "create-order": "/admin/orders/new",
  "update-tracking": "/admin/tracking",
  "bulk-upload": "/admin/tracking/bulk",
  "rate-tables": "/admin/rates",
  "truck-rates": "/admin/rates/truck",
  "customer-list": "/admin/customers",
  "guest-leads": "/admin/leads",
  "invoices": "/admin/invoices",
  "all-documents": "/admin/documents",
  "user-management": "/admin/users",
  "port-database": "/admin/ports",
  "commodity-list": "/admin/commodities",
  "audit-logs": "/admin/audit",
  "admin-profile": "/admin/profile",
  "admin-account": "/admin/account",
};

const navGroups: NavGroup[] = [
  {
    label: "Orders",
    icon: Package,
    items: [
      { id: "all-orders", label: "All Orders", icon: ListOrdered },
      { id: "quote-requests", label: "Quote Requests", icon: MessageSquarePlus, badge: pendingRFQs.length },
      { id: "create-order", label: "Create Order", icon: Plus },
    ],
  },
  {
    label: "Tracking",
    icon: MapPin,
    items: [
      { id: "update-tracking", label: "Update Tracking", icon: Upload },
      { id: "bulk-upload", label: "Bulk Upload", icon: Table2 },
    ],
  },
  {
    label: "Rates",
    icon: DollarSign,
    items: [
      { id: "rate-tables", label: "Rate Tables", icon: Table2 },
      { id: "truck-rates", label: "Truck Rates", icon: Truck },
    ],
  },
  {
    label: "Customers",
    icon: Users,
    items: [
      { id: "customer-list", label: "Customer List", icon: UserCheck },
      { id: "guest-leads", label: "Guest Leads", icon: UserPlus },
    ],
  },
  {
    label: "Finance",
    icon: Receipt,
    items: [
      { id: "invoices", label: "Invoices", icon: Receipt },
    ],
  },
  {
    label: "Documents",
    icon: FileText,
    items: [
      { id: "all-documents", label: "All Documents", icon: BookOpen },
    ],
  },
  {
    label: "Settings",
    icon: Settings,
    items: [
      { id: "admin-profile", label: "Profile", icon: User },
      { id: "admin-account", label: "Account Settings", icon: Lock },
      { id: "user-management", label: "User Management", icon: Shield },
      { id: "port-database", label: "Port Database", icon: Globe },
      { id: "commodity-list", label: "Commodity List", icon: Wheat },
      { id: "audit-logs", label: "Audit Logs", icon: ScrollText },
    ],
  },
];

interface AdminSidebarProps {
  activeNav: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function AdminSidebar({
  activeNav,
  collapsed = false,
  onToggleCollapse,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["Orders"]);

  // Determine active nav item based on current pathname
  const getActiveNavFromPath = (path: string): string => {
    for (const [navId, route] of Object.entries(navRoutes)) {
      if (path === route) {
        return navId;
      }
    }
    return activeNav;
  };

  const currentActiveNav = getActiveNavFromPath(pathname);

  // Auto-expand groups that contain the active nav item
  useEffect(() => {
    navGroups.forEach((group) => {
      const hasActiveItem = group.items.some((item) => item.id === currentActiveNav);
      if (hasActiveItem && !expandedGroups.includes(group.label)) {
        setExpandedGroups((prev) => [...prev, group.label]);
      }
    });
  }, [currentActiveNav]);

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) =>
      prev.includes(label) ? prev.filter((g) => g !== label) : [...prev, label]
    );
  };

  const isItemActive = (itemId: string) => currentActiveNav === itemId;
  const isGroupActive = (group: NavGroup) =>
    group.items.some((item) => item.id === currentActiveNav);

  return (
    <aside
      className="hidden md:flex flex-col fixed left-0 bottom-0 z-40 transition-all duration-300"
      style={{
        top: 56, // Position below the fixed header (header height is 56px)
        width: collapsed ? 72 : 260,
        background: "var(--sidebar)",
        backdropFilter: "blur(20px) saturate(1.8)",
        borderRight: "1px solid var(--sidebar-border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-2.5 px-4 py-4"
        style={{ borderBottom: "1px solid var(--sidebar-border)" }}
      >
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-semibold text-sm text-white"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            boxShadow: "0 0 20px var(--glow-accent)",
          }}
        >
          {adminUser.role.charAt(0).toUpperCase()}
        </div>
        {!collapsed && (
          <span 
            className="text-[10px] font-medium tracking-widest uppercase" 
            style={{ color: "var(--muted-foreground)" }}
          >
            {adminUser.role}
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          className="ml-auto flex h-6 w-6 items-center justify-center rounded-md transition-colors"
          style={{ color: "var(--muted-foreground)" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "var(--sidebar-foreground)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "var(--muted-foreground)"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Dashboard nav item */}
      <div className="px-2.5 pt-3 pb-1">
        <Link
          href="/admin/dashboard"
          className="group relative flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200"
          style={{
            background:
              currentActiveNav === "admin-dashboard"
                ? "var(--sidebar-accent)"
                : "transparent",
            color:
              currentActiveNav === "admin-dashboard"
                ? "var(--sidebar-accent-foreground)"
                : "var(--muted-foreground)",
          }}
          onMouseEnter={(e) => {
            if (currentActiveNav !== "admin-dashboard")
              e.currentTarget.style.background = "var(--surface-sidebar)";
          }}
          onMouseLeave={(e) => {
            if (currentActiveNav !== "admin-dashboard")
              e.currentTarget.style.background = "transparent";
          }}
        >
          {currentActiveNav === "admin-dashboard" && (
            <span
              className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full"
              style={{ background: "var(--accent)" }}
            />
          )}
          <LayoutDashboard className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Dashboard</span>}
        </Link>
      </div>

      {/* Grouped navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-1 space-y-0.5 scrollbar-thin">
        {navGroups.map((group) => {
          const Icon = group.icon;
          const isExpanded = expandedGroups.includes(group.label);
          const groupActive = isGroupActive(group);

          return (
            <div key={group.label}>
              {/* Group header */}
              <button
                onClick={() => {
                  if (!collapsed) toggleGroup(group.label);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200"
                style={{
                  color: groupActive
                    ? "var(--sidebar-accent-foreground)"
                    : "var(--muted-foreground)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--surface-sidebar)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{group.label}</span>
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform duration-200"
                      style={{
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                        opacity: 0.5,
                      }}
                    />
                  </>
                )}
              </button>

              {/* Group items - animated */}
              {!collapsed && (
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isExpanded ? `${group.items.length * 36}px` : "0px",
                    opacity: isExpanded ? 1 : 0,
                  }}
                >
                  <div className="ml-4 pl-2 space-y-0.5 pb-1" style={{ borderLeft: "1px solid var(--sidebar-border)" }}>
                    {group.items.map((item) => {
                      const ItemIcon = item.icon;
                      const active = isItemActive(item.id);
                      const href = navRoutes[item.id] || "/admin/dashboard";
                      return (
                        <Link
                          key={item.id}
                          href={href}
                          className="relative flex w-full items-center gap-2.5 rounded-md px-2.5 py-[6px] text-[12px] font-medium transition-all duration-150"
                          style={{
                            background: active
                              ? "var(--sidebar-accent)"
                              : "transparent",
                            color: active
                              ? "var(--sidebar-accent-foreground)"
                              : "var(--muted-foreground)",
                          }}
                          onMouseEnter={(e) => {
                            if (!active)
                              e.currentTarget.style.background = "var(--surface-sidebar)";
                            e.currentTarget.style.color = active
                              ? "var(--sidebar-accent-foreground)"
                              : "var(--sidebar-foreground)";
                          }}
                          onMouseLeave={(e) => {
                            if (!active)
                              e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = active
                              ? "var(--sidebar-accent-foreground)"
                              : "var(--muted-foreground)";
                          }}
                        >
                          <ItemIcon className="h-3.5 w-3.5 shrink-0" />
                          <span className="flex-1 text-left">{item.label}</span>
                          {item.badge && item.badge > 0 && (
                            <span
                              className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold"
                              style={{
                                background: "var(--warning)",
                                color: "#000",
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>


    </aside>
  );
}
