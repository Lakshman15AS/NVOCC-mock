"use client";

import { useState } from "react";
import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { CustomerHeader } from "@/components/voltuswave/customer-header";
import {
  DashboardSidebar,
  MobileBottomTabs,
} from "@/components/voltuswave/dashboard-sidebar";
import { OrdersContent } from "@/components/voltuswave/orders-content";

export default function OrdersPage() {
  const [activeNav, setActiveNav] = useState("orders");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <VoltusThemeProvider>
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        {/* Customer Header */}
        <CustomerHeader />

        {/* Sidebar */}
        <DashboardSidebar
          activeNav={activeNav}
          onNavChange={setActiveNav}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />

        {/* Mobile bottom tabs */}
        <MobileBottomTabs activeNav={activeNav} onNavChange={setActiveNav} />

        {/* Main content */}
        <main
          className="transition-all duration-300 min-h-screen pb-20 md:pb-8 pt-14"
          style={{
            paddingLeft: collapsed ? 72 : undefined,
          }}
        >
          <div className="hidden md:block" style={{ paddingLeft: collapsed ? 0 : 250 }}>
            <div className="px-4 py-6 md:px-8">
              <OrdersContent />
            </div>
          </div>
          <div className="md:hidden">
            <div className="px-4 py-6">
              <OrdersContent />
            </div>
          </div>
        </main>
      </div>
    </VoltusThemeProvider>
  );
}
