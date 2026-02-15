"use client";

import { useState } from "react";
import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { CustomerHeader } from "@/components/voltuswave/customer-header";
import { DashboardSidebar, MobileBottomTabs } from "@/components/voltuswave/dashboard-sidebar";
import { AccountSettings } from "@/components/voltuswave/account-settings";

export default function AccountSettingsPage() {
  const [activeNav, setActiveNav] = useState("profile");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <VoltusThemeProvider>
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        <CustomerHeader />

        <DashboardSidebar
          activeNav={activeNav}
          onNavChange={setActiveNav}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />

        <MobileBottomTabs activeNav={activeNav} onNavChange={setActiveNav} />

        <main
          className="transition-all duration-300 min-h-screen pb-20 md:pb-8 md:pl-[260px] pt-14"
          style={{
            paddingLeft: collapsed ? 72 : undefined,
          }}
        >
          <div className="px-4 py-6 md:px-8 max-w-6xl">
            <AccountSettings />
          </div>
        </main>
      </div>
    </VoltusThemeProvider>
  );
}
