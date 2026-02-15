"use client";

import { useState } from "react";
import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { CustomerHeader } from "@/components/voltuswave/customer-header";
import { DashboardSidebar, MobileBottomTabs } from "@/components/voltuswave/dashboard-sidebar";
import { DashboardContent } from "@/components/voltuswave/dashboard-content";
import { OnboardingTour } from "@/components/voltuswave/dashboard-onboarding";
import { Eye, EyeOff, Sparkles } from "lucide-react";

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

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
          className={`transition-all duration-300 min-h-screen pb-20 md:pb-8 pt-14 ${
            collapsed ? 'md:pl-[72px]' : 'md:pl-[260px]'
          }`}
        >
          {/* Dashboard content */}
          <div className="px-4 py-4 md:px-8 md:py-6">
            <DashboardContent isEmpty={showEmpty} />
          </div>
        </main>

        {/* Onboarding tour */}
        <OnboardingTour
          isActive={showOnboarding}
          onComplete={() => setShowOnboarding(false)}
        />
      </div>
    </VoltusThemeProvider>
  );
}
