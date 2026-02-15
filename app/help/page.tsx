"use client";

import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { CustomerHeader } from "@/components/voltuswave/customer-header";
import { DashboardSidebar, MobileBottomTabs } from "@/components/voltuswave/dashboard-sidebar";
import { HelpFAQContent } from "@/components/voltuswave/help-faq-content";
import { useState } from "react";

export default function HelpPage() {
  const [activeNav, setActiveNav] = useState("help");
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
          <div className="px-4 py-6 md:px-8">
            <HelpFAQContent />
          </div>
        </main>
      </div>
    </VoltusThemeProvider>
  );
}
