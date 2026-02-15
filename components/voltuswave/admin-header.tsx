"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Bell, Moon, Sun, Sparkles, Palette, Check, RotateCcw, User, Ship } from "lucide-react";
import { useTheme, type Theme, type ColorPreset } from "@/components/voltuswave/theme-provider";

interface AdminHeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
  showToast?: (message: string, type?: string) => void;
}

export function AdminHeader({ onToggleSidebar, sidebarCollapsed, showToast }: AdminHeaderProps) {
  const { theme, setTheme, colorPreset, setColorPreset } = useTheme();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showThemeSettings, setShowThemeSettings] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 h-14 z-50 flex items-center justify-between px-6"
      style={{
        background: "var(--background)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
          >
            <Ship className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg" style={{ color: "var(--foreground)" }}>
              Voltuswave
            </span>
          </div>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-3">
        {/* AI Toggle */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-colors"
          style={{
            background: "var(--surface-card)",
            borderColor: "var(--border)",
          }}
        >
          <Sparkles className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
          <span className="text-sm font-medium uppercase" style={{ color: "var(--foreground)" }}>
            AI
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={aiEnabled}
            aria-label="Toggle AI"
            onClick={() => setAiEnabled((prev) => !prev)}
            className="relative w-9 h-5 rounded-full shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
            style={{
              background: aiEnabled ? "var(--accent)" : "var(--muted)",
            }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200"
              style={{ transform: aiEnabled ? "translateX(1rem)" : "translateX(0)" }}
            />
          </button>
        </div>

        {/* Theme Settings */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowThemeSettings(true);
            }}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
            style={{
              background: "var(--surface-card)",
              border: "1px solid var(--border)",
            }}
          >
            <Palette className="w-4 h-4" style={{ color: "var(--foreground)" }} />
          </button>

          {showThemeSettings && typeof document !== "undefined" && createPortal(
            <>
              <div
                className="fixed inset-0 z-[100]"
                style={{ background: "transparent" }}
                onClick={() => setShowThemeSettings(false)}
                aria-hidden
              />
              <div
                className="fixed left-4 right-4 md:left-auto md:right-4 top-16 md:top-14 w-auto md:w-96 rounded-xl shadow-lg overflow-hidden z-[101] max-h-[calc(100vh-5rem)] overflow-y-auto"
                style={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="px-4 py-3 border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  <h3 className="font-semibold text-base" style={{ color: "var(--foreground)" }}>
                    Theme Settings
                  </h3>
                </div>

                <div className="p-4 space-y-4">
                  {/* Theme Mode */}
                  <div>
                    <label className="text-sm font-medium mb-2 block" style={{ color: "var(--foreground)" }}>
                      Theme Mode
                    </label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setTheme("light")}
                        className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2"
                        style={{
                          background: theme === "light" ? "var(--accent)" : "var(--surface-card)",
                          color: theme === "light" ? "#FFFFFF" : "var(--foreground)",
                          border: `1px solid ${theme === "light" ? "var(--accent)" : "var(--border)"}`,
                        }}
                      >
                        <Sun className="w-4 h-4" />
                        Light
                        {theme === "light" && <Check className="w-4 h-4 ml-auto" />}
                      </button>
                      <button
                        onClick={() => setTheme("dark")}
                        className="flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2"
                        style={{
                          background: theme === "dark" ? "var(--accent)" : "var(--surface-card)",
                          color: theme === "dark" ? "#FFFFFF" : "var(--foreground)",
                          border: `1px solid ${theme === "dark" ? "var(--accent)" : "var(--border)"}`,
                        }}
                      >
                        <Moon className="w-4 h-4" />
                        Dark
                        {theme === "dark" && <Check className="w-4 h-4 ml-auto" />}
                      </button>
                    </div>
                  </div>

                  {/* Color Presets (same as customer header) */}
                  <div>
                    <label className="text-sm font-medium mb-2 block" style={{ color: "var(--foreground)" }}>
                      Color Presets
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { key: "default" as ColorPreset, label: "Default", color: "#64748B" },
                        { key: "red" as ColorPreset, label: "Red", color: "#EF4444" },
                        { key: "orange" as ColorPreset, label: "Orange", color: "#F97316" },
                        { key: "yellow" as ColorPreset, label: "Yellow", color: "#EAB308" },
                        { key: "green" as ColorPreset, label: "Green", color: "#10B981" },
                        { key: "rose" as ColorPreset, label: "Rose", color: "#F43F5E" },
                        { key: "blue" as ColorPreset, label: "Blue", color: "#3B82F6" },
                        { key: "violet" as ColorPreset, label: "Violet", color: "#8B5CF6" },
                      ].map((preset) => (
                        <button
                          key={preset.key}
                          onClick={() => setColorPreset(preset.key)}
                          className="px-3 md:px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm transition-all flex items-center gap-2 justify-center"
                          style={{
                            background: colorPreset === preset.key ? "var(--accent)" : "var(--surface-card)",
                            color: colorPreset === preset.key ? "#FFFFFF" : "var(--foreground)",
                            border: `1px solid ${colorPreset === preset.key ? "var(--accent)" : "var(--border)"}`,
                          }}
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ background: preset.color }}
                          />
                          {preset.label}
                          {colorPreset === preset.key && <Check className="w-4 h-4 ml-auto" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reset to Default (same as customer header) */}
                  <button
                    onClick={() => {
                      setTheme("light");
                      setColorPreset("default");
                    }}
                    className="w-full px-4 py-2.5 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2"
                    style={{
                      background: "var(--surface-card)",
                      color: "var(--foreground)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset to Default
                  </button>
                </div>
              </div>
            </>,
            document.body
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:opacity-80 relative"
            style={{
              background: "var(--surface-card)",
              border: "1px solid var(--border)",
            }}
          >
            <Bell className="w-4 h-4" style={{ color: "var(--foreground)" }} />
            <span
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
              style={{ background: "#EF4444" }}
            >
              5
            </span>
          </button>

          {showNotifications && typeof document !== "undefined" && createPortal(
            <>
              <div
                className="fixed inset-0 z-[100]"
                onClick={() => setShowNotifications(false)}
                aria-hidden
              />
              <div
                className="fixed left-4 right-4 md:left-auto md:right-4 top-16 md:top-14 w-auto md:w-80 rounded-xl shadow-lg overflow-hidden z-[101]"
                style={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <h3 className="font-semibold" style={{ color: "var(--foreground)" }}>
                    Notifications
                  </h3>
                </div>
                <div className="max-h-[60vh] md:max-h-96 overflow-y-auto">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="p-4 border-b hover:bg-opacity-50 cursor-pointer"
                      style={{
                        borderColor: "var(--border)",
                        background: i === 1 ? "var(--surface-table-hover)" : "transparent",
                      }}
                    >
                      <div className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                        New order created
                      </div>
                      <div className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                        2 minutes ago
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>,
            document.body
          )}
        </div>

        {/* User Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-lg flex items-center justify-center font-semibold text-sm text-white transition-all hover:opacity-90"
            style={{ background: "var(--accent)" }}
          >
            PS
          </button>

          {showUserMenu && typeof document !== "undefined" && createPortal(
            <>
              <div
                className="fixed inset-0 z-[100]"
                onClick={() => setShowUserMenu(false)}
                aria-hidden
              />
              <div
                className="fixed right-4 md:right-4 top-16 md:top-14 w-64 md:w-56 rounded-xl shadow-lg overflow-hidden z-[101]"
                style={{
                  background: "var(--popover)",
                  border: "1px solid var(--border)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b" style={{ borderColor: "var(--border)" }}>
                  <div className="font-semibold" style={{ color: "var(--foreground)" }}>
                    Priya Sharma
                  </div>
                  <div className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                    Super Admin
                  </div>
                </div>
                <div className="p-2">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    router.push("/admin/profile");
                  }}
                  className="w-full px-3 py-2 rounded-lg text-sm text-left transition-all"
                  style={{ color: "var(--foreground)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  Profile Settings
                </button>
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    router.push("/admin/account");
                  }}
                  className="w-full px-3 py-2 rounded-lg text-sm text-left transition-all"
                  style={{ color: "var(--foreground)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  Account Settings
                </button>
                <div className="my-2 border-t" style={{ borderColor: "var(--border)" }} />
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    router.push("/auth");
                  }}
                  className="w-full px-3 py-2 rounded-lg text-sm text-left transition-all"
                  style={{ color: "#EF4444" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  Sign Out
                </button>
              </div>
            </div>
            </>,
            document.body
          )}
        </div>
      </div>
    </header>
  );
}
