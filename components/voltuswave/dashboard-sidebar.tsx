"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Search,
  Package,
  MapPin,
  FileText,
  Receipt,
  User,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { useTheme, type Theme } from "@/components/voltuswave/theme-provider";
import { currentUser } from "@/lib/dashboard-data";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { id: "search-rates", label: "Search Rates", icon: Search, href: "/rates" },
  { id: "orders", label: "My Orders", icon: Package, href: "/orders" },
  { id: "tracking", label: "Track Shipment", icon: MapPin, href: "/portal-tracking" },
  { id: "documents", label: "Documents", icon: FileText, href: "/documents" },
  { id: "invoices", label: "Invoices", icon: Receipt, href: "/invoices" },
  { id: "profile", label: "Profile", icon: User, href: "/profile" },
  { id: "help", label: "Help & FAQ", icon: HelpCircle, href: "/help" },
];

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function DashboardSidebar({
  activeNav,
  onNavChange,
  collapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const themes: { key: Theme; label: string; color: string }[] = [
    { key: "light", label: "Light", color: "#FAFAF7" },
    { key: "dark", label: "Dark", color: "#0C1222" },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden fixed top-3.5 left-4 z-50 w-8 h-8 rounded-lg flex items-center justify-center"
        style={{
          background: "var(--surface-card)",
          border: "1px solid var(--border)",
        }}
      >
        {mobileMenuOpen ? (
          <X className="w-4 h-4" style={{ color: "var(--foreground)" }} />
        ) : (
          <Menu className="w-4 h-4" style={{ color: "var(--foreground)" }} />
        )}
      </button>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 flex flex-col fixed left-0 bottom-0 z-40 transition-all duration-300`}
      style={{
        top: 56, // Position below the header
        width: collapsed ? 72 : 260,
        background: "var(--sidebar)",
        backdropFilter: "blur(20px) saturate(1.8)",
        borderRight: "1px solid var(--sidebar-border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4" style={{ borderBottom: "1px solid var(--sidebar-border)" }}>
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-semibold text-sm text-white"
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
            boxShadow: "0 0 20px var(--glow-accent)",
          }}
        >
          {currentUser.role.charAt(0).toUpperCase()}
        </div>
        {!collapsed && (
          <span 
            className="text-[10px] font-medium tracking-widest uppercase" 
            style={{ color: "var(--muted-foreground)" }}
          >
            {currentUser.role}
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

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || activeNav === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              data-nav-id={item.id}
              onClick={() => onNavChange(item.id)}
              className="group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                background: isActive ? "var(--sidebar-accent)" : "transparent",
                color: isActive ? "var(--sidebar-accent-foreground)" : "var(--sidebar-foreground)",
                opacity: isActive ? 1 : 0.7,
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.opacity = "1";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.opacity = "0.7";
                }
              }}
            >
              {/* Active indicator bar */}
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full"
                  style={{ background: "var(--accent)" }}
                />
              )}
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
    </>
  );
}

/* Mobile bottom tab bar */
const mobileNavItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "search-rates", label: "Search", icon: Search },
  { id: "tracking", label: "Track", icon: MapPin },
  { id: "orders", label: "Orders", icon: Package },
  { id: "more", label: "More", icon: HelpCircle },
];

export function MobileBottomTabs({
  activeNav,
  onNavChange,
}: {
  activeNav: string;
  onNavChange: (id: string) => void;
}) {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  return (
    <>
      {/* More drawer */}
      {showMore && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          onClick={() => setShowMore(false)}
        >
          <div
            className="absolute inset-0"
            style={{ background: "var(--surface-overlay)" }}
          />
          <div
            className="absolute bottom-16 left-3 right-3 rounded-2xl p-3 space-y-0.5"
            style={{
              background: "var(--popover)",
              border: "1px solid var(--glass-border)",
              boxShadow: "0 -8px 30px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {navItems
              .filter(
                (n) =>
                  !mobileNavItems.some((m) => m.id === n.id)
              )
              .map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || activeNav === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setShowMore(false);
                      onNavChange(item.id);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                    style={{
                      color: isActive ? "var(--accent)" : "var(--foreground)",
                      background: isActive ? "var(--surface-selected)" : "transparent",
                    }}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
          </div>
        </div>
      )}

      {/* Bottom tabs */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around py-2 md:hidden"
        style={{
          background: "var(--glass-bg)",
          backdropFilter: "blur(20px) saturate(1.8)",
          borderTop: "1px solid var(--glass-border)",
        }}
      >
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const navItem = navItems.find((n) => n.id === item.id);
          const isActive = item.id === "more" ? showMore : (navItem?.href ? pathname === navItem.href : activeNav === item.id);
          
          if (item.id === "more") {
            return (
              <button
                key={item.id}
                onClick={() => setShowMore(!showMore)}
                className="flex flex-col items-center gap-0.5 px-3 py-1 transition-all"
                style={{
                  color: isActive ? "var(--accent)" : "var(--muted-foreground)",
                }}
              >
                <Icon
                  className="h-5 w-5 transition-transform"
                  style={{ transform: isActive ? "scale(1.1)" : "scale(1)" }}
                />
                <span className="text-[10px] font-medium">{item.label}</span>
                {isActive && (
                  <span
                    className="absolute top-0 h-[2px] w-8 rounded-full"
                    style={{ background: "var(--accent)" }}
                  />
                )}
              </button>
            );
          }
          
          return (
            <Link
              key={item.id}
              href={navItem?.href || "#"}
              onClick={() => {
                if (navItem) {
                  onNavChange(navItem.id);
                }
              }}
              className="flex flex-col items-center gap-0.5 px-3 py-1 transition-all"
              style={{
                color: isActive ? "var(--accent)" : "var(--muted-foreground)",
              }}
            >
              <Icon
                className="h-5 w-5 transition-transform"
                style={{ transform: isActive ? "scale(1.1)" : "scale(1)" }}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <span
                  className="absolute top-0 h-[2px] w-8 rounded-full"
                  style={{ background: "var(--accent)" }}
                />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
