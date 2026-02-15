"use client";

import { useState } from "react";
import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { AdminHeader } from "@/components/voltuswave/admin-header";
import { AdminSidebar } from "@/components/voltuswave/admin-sidebar";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  // Map pathname to activeNav id
  const getActiveNav = () => {
    if (pathname === "/admin" || pathname === "/admin/dashboard") return "admin-dashboard";
    if (pathname.startsWith("/admin/orders")) return "all-orders";
    if (pathname.startsWith("/admin/rfqs")) return "quote-requests";
    if (pathname.startsWith("/admin/tracking")) return "update-tracking";
    if (pathname.startsWith("/admin/rates")) return "rate-tables";
    if (pathname.startsWith("/admin/customers")) return "customer-list";
    if (pathname.startsWith("/admin/documents")) return "all-documents";
    if (pathname.startsWith("/admin/invoices")) return "invoices";
    if (pathname.startsWith("/admin/users")) return "user-management";
    if (pathname.startsWith("/admin/ports")) return "port-database";
    if (pathname.startsWith("/admin/commodities")) return "commodity-list";
    if (pathname.startsWith("/admin/audit")) return "audit-logs";
    if (pathname.startsWith("/admin/profile")) return "admin-profile";
    if (pathname.startsWith("/admin/account")) return "admin-account";
    return "admin-dashboard";
  };

  return (
    <VoltusThemeProvider>
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        {/* Fixed Header */}
        <AdminHeader
          onToggleSidebar={() => setCollapsed(!collapsed)}
          sidebarCollapsed={collapsed}
        />

        {/* Sidebar */}
        <AdminSidebar
          activeNav={getActiveNav()}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />

        {/* Main content */}
        <main
          className={`transition-all duration-300 min-h-screen pt-14 pb-8 ${
            collapsed ? 'md:pl-[72px]' : 'md:pl-[260px]'
          }`}
        >
          <div className="px-4 py-4 md:px-8 md:py-6">
            {children}
          </div>
        </main>
      </div>
    </VoltusThemeProvider>
  );
}
