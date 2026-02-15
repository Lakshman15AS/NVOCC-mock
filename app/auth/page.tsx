"use client";

import { useState } from "react";
import { VoltusThemeProvider, ThemeToggle } from "@/components/voltuswave/theme-provider";
import { AuthBrandedPanel } from "@/components/voltuswave/auth-branded-panel";
import { LoginView } from "@/components/voltuswave/auth-view-login";
import { RegisterView } from "@/components/voltuswave/auth-view-register";
import { ForgotPasswordView } from "@/components/voltuswave/auth-view-forgot";
import { ResetPasswordView } from "@/components/voltuswave/auth-view-reset";
import { VerifyEmailView } from "@/components/voltuswave/auth-view-verify";
import { Ship } from "lucide-react";

type AuthView = "login" | "register" | "forgot" | "reset" | "verify";

// Views that use the split layout (left branded panel + right form)
const splitViews: AuthView[] = ["login", "register"];

export default function AuthPage() {
  const [view, setView] = useState<AuthView>("login");

  const isSplit = splitViews.includes(view);

  return (
    <VoltusThemeProvider>
      <ThemeToggle />
      <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
        {/* Split layout: branded panel on left */}
        {isSplit && <AuthBrandedPanel />}

        {/* Form area */}
        <div
          className={`flex flex-1 flex-col ${isSplit ? "md:w-[55%]" : "w-full"}`}
          style={{ background: "var(--background)" }}
        >
          {/* Mobile-only top logo bar */}
          <div className={`flex items-center gap-2.5 px-6 py-4 ${isSplit ? "md:hidden" : ""}`}>
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                boxShadow: "0 0 16px var(--glow-accent)",
              }}
            >
              <Ship className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
            </div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}
            >
              Voltuswave
            </span>
          </div>

          {/* Centered form container */}
          <div className="flex flex-1 items-center justify-center px-6 py-8 md:px-12 lg:px-16">
            <div
              className="w-full max-w-md rounded-2xl p-8"
              style={{
                background: "var(--card)",
                border: "1px solid var(--card-border)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
              }}
            >
              {/* View navigation indicators */}
              {isSplit && (
                <div className="flex items-center gap-3 mb-6" style={{ animation: "fade-in-up 0.4s ease-out both" }}>
                  {(["login", "register"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setView(v)}
                      className="text-xs font-semibold uppercase tracking-wider pb-2 transition-all duration-300 relative"
                      style={{ color: view === v ? "var(--accent)" : "var(--muted-foreground)" }}
                    >
                      {v === "login" ? "Sign In" : "Register"}
                      <span
                        className="absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-300"
                        style={{
                          width: view === v ? "100%" : "0%",
                          background: "var(--accent)",
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}

              {view === "login" && <LoginView onNavigate={(v) => setView(v as AuthView)} />}
              {view === "register" && <RegisterView onNavigate={(v) => setView(v as AuthView)} />}
              {view === "forgot" && <ForgotPasswordView onNavigate={(v) => setView(v as AuthView)} />}
              {view === "reset" && <ResetPasswordView onNavigate={(v) => setView(v as AuthView)} />}
              {view === "verify" && <VerifyEmailView onNavigate={(v) => setView(v as AuthView)} />}
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 text-center">
            <p className="text-[11px]" style={{ color: "var(--muted-foreground)", opacity: 0.5 }}>
              Voltuswave v2.0 &mdash; Secure authentication powered by end-to-end encryption
            </p>
          </div>
        </div>
      </div>
    </VoltusThemeProvider>
  );
}
