"use client";

import { VoltusThemeProvider, ThemeToggle } from "@/components/voltuswave/theme-provider";
import { SectionTypography } from "@/components/voltuswave/section-typography";
import { SectionColors } from "@/components/voltuswave/section-colors";
import { SectionButtons } from "@/components/voltuswave/section-buttons";
import { SectionBadges } from "@/components/voltuswave/section-badges";
import { SectionCards } from "@/components/voltuswave/section-cards";
import { SectionInputs } from "@/components/voltuswave/section-inputs";
import { SectionTable } from "@/components/voltuswave/section-table";
import { SectionNavigation } from "@/components/voltuswave/section-navigation";
import { SectionModal } from "@/components/voltuswave/section-modal";
import { SectionTimeline } from "@/components/voltuswave/section-timeline";
import { SectionToasts } from "@/components/voltuswave/section-toasts";
import { SectionUpload } from "@/components/voltuswave/section-upload";
import { SectionGradients } from "@/components/voltuswave/section-gradients";
import { Ship, LogIn, Anchor, MapPin, LayoutDashboard, Package, FileSearch, Receipt, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <VoltusThemeProvider>
      <ThemeToggle />
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        {/* Hero Header */}
        <header
          className="noise-overlay relative overflow-hidden px-6 pb-12 pt-16 md:px-12 lg:px-20"
          style={{
            background: `radial-gradient(ellipse at 20% 80%, var(--accent) 0%, transparent 45%),
                         radial-gradient(ellipse at 80% 20%, var(--accent-dark) 0%, transparent 40%),
                         radial-gradient(ellipse at 50% 50%, var(--secondary) 0%, transparent 60%),
                         var(--background)`,
          }}
        >
          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: "var(--accent)", boxShadow: `0 0 20px var(--glow-accent)` }}
              >
                <Ship className="h-6 w-6" style={{ color: "var(--accent-foreground)" }} />
              </div>
              <span
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
              >
                Voltuswave
              </span>
            </div>
            <h1
              className="text-4xl font-extrabold tracking-tight md:text-5xl text-balance"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)", lineHeight: 1.15 }}
            >
              Design System & Component Library
            </h1>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              A comprehensive, theme-aware component library for a premium NVOCC container freight shipping
              platform. Switch between Light, Dark, and Ocean themes using the toggle in the top-right corner.
            </p>
            <Link
              href="/auth"
              className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 20px var(--glow-accent)",
              }}
            >
              <LogIn className="h-4 w-4" />
              View Auth Pages
            </Link>
            <Link
              href="/rates"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--cta), var(--cta-dark))",
                color: "var(--cta-foreground)",
                boxShadow: "0 4px 20px var(--glow-cta)",
              }}
            >
              <Anchor className="h-4 w-4" />
              View Rate Search
            </Link>
            <Link
              href="/tracking"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--success), var(--accent-dark))",
                color: "#FFFFFF",
                boxShadow: "0 4px 20px var(--glow-accent)",
              }}
            >
              <MapPin className="h-4 w-4" />
              View Tracking
            </Link>
            <Link
              href="/dashboard"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--nav-1), var(--nav-2))",
                color: "var(--sidebar-foreground)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <LayoutDashboard className="h-4 w-4" />
              View Dashboard
            </Link>
            <Link
              href="/orders"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--warning), var(--cta-dark))",
                color: "#FFFFFF",
                boxShadow: "0 4px 20px var(--glow-cta)",
              }}
            >
              <Package className="h-4 w-4" />
              View My Orders
            </Link>
            <Link
              href="/portal-tracking"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--info), var(--accent-dark))",
                color: "#FFFFFF",
                boxShadow: "0 4px 20px var(--glow-accent)",
              }}
            >
              <FileSearch className="h-4 w-4" />
              Track & Documents
            </Link>
            <Link
              href="/account"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, var(--cta), var(--accent-dark))",
                color: "#FFFFFF",
                boxShadow: "0 4px 20px var(--glow-cta)",
              }}
            >
              <Receipt className="h-4 w-4" />
              Invoices, Profile & Help
            </Link>
            <Link
              href="/admin"
              className="mt-3 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ml-3"
              style={{
                background: "linear-gradient(135deg, #04080E, #0B1A30)",
                color: "#E8ECF4",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Shield className="h-4 w-4" />
              Admin Dashboard
            </Link>
          </div>
        </header>

        {/* Sections */}
        <main className="mx-auto max-w-6xl space-y-16 px-6 py-12 md:px-12 lg:px-20">
          <SectionTypography />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionColors />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionButtons />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionBadges />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionCards />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionInputs />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionTable />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionNavigation />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionModal />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionTimeline />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionToasts />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionUpload />
          <hr style={{ border: "none", borderTop: "1px solid var(--border)" }} />
          <SectionGradients />
        </main>

        {/* Footer */}
        <footer className="px-6 py-8 text-center md:px-12">
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            Voltuswave Design System v2.0 — Built for premium container freight shipping
          </p>
        </footer>
      </div>
    </VoltusThemeProvider>
  );
}
