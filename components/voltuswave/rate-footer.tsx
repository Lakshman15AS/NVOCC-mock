"use client";

import { Ship, Mail, Phone } from "lucide-react";

const footerLinks = {
  Platform: ["Rate Search", "Tracking", "Documents", "Analytics"],
  Company: ["About", "Careers", "Blog", "Press"],
  Support: ["Help Center", "API Docs", "Status", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export function RateFooter() {
  return (
    <footer
      className="px-5 pt-16 pb-8 md:px-8"
      style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Brand column */}
          <div className="max-w-xs">
            <div className="mb-4 flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                }}
              >
                <Ship className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
              </div>
              <span className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>
                Voltuswave
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed" style={{ opacity: 0.7 }}>
              Digital-first container freight platform connecting shippers with competitive NVOCC rates worldwide.
            </p>
            <div className="flex flex-col gap-2 text-sm" style={{ opacity: 0.7 }}>
              <a href="mailto:support@voltuswave.com" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <Mail className="h-3.5 w-3.5" /> support@voltuswave.com
              </a>
              <a href="tel:+912261234567" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                <Phone className="h-3.5 w-3.5" /> +91 22 6123 4567
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4
                  className="mb-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ opacity: 0.5 }}
                >
                  {category}
                </h4>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm transition-opacity hover:opacity-100"
                        style={{ opacity: 0.7, color: "var(--accent)" }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider + Copyright */}
        <div
          className="mt-12 border-t pt-6 text-center text-xs"
          style={{ borderColor: "rgba(255,255,255,0.1)", opacity: 0.5 }}
        >
          2026 Voltuswave Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
