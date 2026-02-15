"use client";

import { useState } from "react";
import {
  LayoutDashboard, Ship, Package, FileText, Users, Settings,
  ChevronDown, LogOut, BarChart3, Home, Search, Bell,
} from "lucide-react";

const navItems = [
  { icon: <LayoutDashboard className="h-4.5 w-4.5" />, label: "Dashboard", count: null, active: true },
  { icon: <Ship className="h-4.5 w-4.5" />, label: "Shipments", count: 24, active: false },
  { icon: <Package className="h-4.5 w-4.5" />, label: "Orders", count: 8, active: false },
  { icon: <FileText className="h-4.5 w-4.5" />, label: "Documents", count: null, active: false },
  { icon: <BarChart3 className="h-4.5 w-4.5" />, label: "Analytics", count: null, active: false },
];

const groupItems = [
  { icon: <Users className="h-4.5 w-4.5" />, label: "Customers", count: 156 },
  { icon: <Settings className="h-4.5 w-4.5" />, label: "Settings", count: null },
];

export function SectionNavigation() {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [groupOpen, setGroupOpen] = useState(true);
  const [mobileActive, setMobileActive] = useState("Home");

  const mobileItems = [
    { icon: <Home className="h-5 w-5" />, label: "Home" },
    { icon: <Ship className="h-5 w-5" />, label: "Shipments" },
    { icon: <Search className="h-5 w-5" />, label: "Search" },
    { icon: <Bell className="h-5 w-5" />, label: "Alerts" },
    { icon: <Users className="h-5 w-5" />, label: "Account" },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Navigation</h2>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Desktop Sidebar */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Desktop Sidebar</h3>
          <div
            className="noise-overlay relative flex w-[280px] flex-col overflow-hidden rounded-2xl"
            style={{
              background: `linear-gradient(180deg, var(--nav-1), var(--nav-2))`,
              backdropFilter: "blur(12px)",
              height: 500,
            }}
          >
            {/* Logo */}
            <div className="relative z-10 flex items-center gap-3 px-5 pt-6 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: "var(--accent)", boxShadow: `0 0 16px var(--glow-accent)` }}>
                <Ship className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
              </div>
              <span className="text-lg font-bold tracking-tight" style={{ fontFamily: "var(--font-heading)", color: "#E8ECF4" }}>
                Voltuswave
              </span>
            </div>

            {/* Nav Items */}
            <nav className="relative z-10 flex flex-1 flex-col gap-0.5 px-3 pt-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveItem(item.label)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all"
                  style={{
                    background: activeItem === item.label ? "rgba(14,165,233,0.12)" : "transparent",
                    color: activeItem === item.label ? "#38BDF8" : "rgba(232,236,244,0.65)",
                    borderLeft: activeItem === item.label ? "3px solid #38BDF8" : "3px solid transparent",
                    fontWeight: activeItem === item.label ? 600 : 400,
                  }}
                  onMouseEnter={(e) => { if (activeItem !== item.label) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                  onMouseLeave={(e) => { if (activeItem !== item.label) e.currentTarget.style.background = "transparent"; }}
                >
                  {item.icon}
                  {item.label}
                  {item.count !== null && (
                    <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "rgba(56,189,248,0.15)", color: "#38BDF8" }}>
                      {item.count}
                    </span>
                  )}
                </button>
              ))}

              {/* Collapsible Group */}
              <div className="mt-3">
                <button
                  className="flex w-full items-center gap-2 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors"
                  style={{ color: "rgba(232,236,244,0.40)" }}
                  onClick={() => setGroupOpen(!groupOpen)}
                >
                  Management
                  <ChevronDown className={`ml-auto h-3 w-3 transition-transform duration-200 ${groupOpen ? "rotate-180" : ""}`} />
                </button>
                <div style={{ maxHeight: groupOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.3s ease" }}>
                  {groupItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setActiveItem(item.label)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all"
                      style={{
                        background: activeItem === item.label ? "rgba(14,165,233,0.12)" : "transparent",
                        color: activeItem === item.label ? "#38BDF8" : "rgba(232,236,244,0.65)",
                        borderLeft: activeItem === item.label ? "3px solid #38BDF8" : "3px solid transparent",
                      }}
                      onMouseEnter={(e) => { if (activeItem !== item.label) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                      onMouseLeave={(e) => { if (activeItem !== item.label) e.currentTarget.style.background = "transparent"; }}
                    >
                      {item.icon}
                      {item.label}
                      {item.count !== null && (
                        <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "rgba(56,189,248,0.15)", color: "#38BDF8" }}>
                          {item.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* User Section */}
            <div className="relative z-10 flex items-center gap-3 px-5 py-4 mt-auto" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: "linear-gradient(135deg, #38BDF8, #0EA5E9)", color: "#0C1222" }}>
                RK
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium" style={{ color: "#E8ECF4" }}>Rajesh Kumar</span>
                <span className="text-[11px] font-medium rounded-full px-1.5" style={{ color: "#38BDF8", background: "rgba(56,189,248,0.12)" }}>Admin</span>
              </div>
              <button className="ml-auto rounded-lg p-1.5 transition-colors" style={{ color: "rgba(232,236,244,0.40)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#FB7185")} onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(232,236,244,0.40)")}>
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Tab */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Mobile Bottom Tab Bar</h3>
          <div className="relative w-[375px] overflow-hidden rounded-2xl" style={{ background: "var(--background)", border: "1px solid var(--card-border)", height: 140 }}>
            {/* Placeholder content */}
            <div className="flex h-full items-center justify-center pb-16" style={{ color: "var(--muted-foreground)" }}>
              <span className="text-sm">App Content Area</span>
            </div>
            {/* Tab Bar */}
            <div
              className="absolute bottom-0 left-0 right-0 flex items-center justify-around px-2 pt-2 pb-5 backdrop-blur-xl"
              style={{ background: "var(--glass-bg)", borderTop: "1px solid var(--glass-border)" }}
            >
              {mobileItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setMobileActive(item.label)}
                  className="flex flex-col items-center gap-0.5 transition-all"
                  style={{ color: mobileActive === item.label ? "var(--accent)" : "var(--muted-foreground)" }}
                >
                  <div className="relative">
                    {item.icon}
                    {mobileActive === item.label && (
                      <span className="absolute -bottom-1.5 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full" style={{ background: "var(--accent)", boxShadow: `0 0 8px var(--glow-accent)` }} />
                    )}
                  </div>
                  <span className="text-[10px] font-medium mt-1">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
