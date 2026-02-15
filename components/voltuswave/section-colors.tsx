"use client";

import { useTheme } from "./theme-provider";

interface SwatchData {
  label: string;
  hex: string;
  variable: string;
  usage: string;
}

function Swatch({ s }: { s: SwatchData }) {
  return (
    <div
      className="relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl p-3 pb-4 backdrop-blur-md"
      style={{
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        minWidth: 100,
      }}
    >
      <div
        className="h-12 w-full rounded-xl"
        style={{ background: s.hex, boxShadow: `0 4px 16px ${s.hex}33` }}
      />
      <span className="text-xs font-medium" style={{ color: "var(--foreground)" }}>{s.hex}</span>
      <span className="text-[10px] font-mono" style={{ color: "var(--muted-foreground)" }}>{s.variable}</span>
      <span className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>{s.usage}</span>
    </div>
  );
}

const palettes: Record<string, Record<string, SwatchData[]>> = {
  light: {
    "Primary (Navy)": [
      { label: "50", hex: "#E8ECF4", variable: "--primary-50", usage: "Subtle bg" },
      { label: "200", hex: "#93A3C0", variable: "--primary-200", usage: "Borders" },
      { label: "400", hex: "#3D5A80", variable: "--primary-400", usage: "Secondary text" },
      { label: "600", hex: "#1A3050", variable: "--primary-600", usage: "Headings" },
      { label: "900", hex: "#0A1628", variable: "--primary-900", usage: "Deep brand" },
    ],
    "Accent (Cyan)": [
      { label: "50", hex: "#F0F9FF", variable: "--accent-50", usage: "Tint bg" },
      { label: "200", hex: "#BAE6FD", variable: "--accent-200", usage: "Light accent" },
      { label: "400", hex: "#38BDF8", variable: "--accent-400", usage: "Interactive" },
      { label: "600", hex: "#0EA5E9", variable: "--accent-600", usage: "Links" },
      { label: "800", hex: "#0369A1", variable: "--accent-800", usage: "Pressed" },
    ],
    "CTA (Orange)": [
      { label: "50", hex: "#FFF7ED", variable: "--cta-50", usage: "Highlight bg" },
      { label: "200", hex: "#FED7AA", variable: "--cta-200", usage: "Light CTA" },
      { label: "400", hex: "#FB923C", variable: "--cta-400", usage: "Hover" },
      { label: "600", hex: "#E8622C", variable: "--cta-600", usage: "Primary CTA" },
      { label: "800", hex: "#C2410C", variable: "--cta-800", usage: "Pressed CTA" },
    ],
    Semantic: [
      { label: "Success", hex: "#059669", variable: "--success", usage: "Delivered" },
      { label: "Warning", hex: "#D97706", variable: "--warning", usage: "Pending" },
      { label: "Error", hex: "#DC2626", variable: "--error", usage: "Failed" },
      { label: "Info", hex: "#0284C7", variable: "--info", usage: "Notification" },
    ],
    Neutrals: [
      { label: "0", hex: "#FFFFFF", variable: "--neutral-0", usage: "White" },
      { label: "50", hex: "#FAFAF7", variable: "--neutral-50", usage: "Background" },
      { label: "100", hex: "#F5F3EE", variable: "--neutral-100", usage: "Card bg" },
      { label: "200", hex: "#F0EDE8", variable: "--neutral-200", usage: "Borders" },
      { label: "300", hex: "#D5D0C8", variable: "--neutral-300", usage: "Dividers" },
      { label: "400", hex: "#A8A29E", variable: "--neutral-400", usage: "Placeholder" },
      { label: "500", hex: "#78716C", variable: "--neutral-500", usage: "Muted text" },
      { label: "600", hex: "#57534E", variable: "--neutral-600", usage: "Body text" },
      { label: "800", hex: "#292524", variable: "--neutral-800", usage: "Headings" },
      { label: "950", hex: "#0A1628", variable: "--neutral-950", usage: "Deep black" },
    ],
  },
  dark: {
    "Primary (Navy)": [
      { label: "50", hex: "#E8ECF4", variable: "--primary-50", usage: "Text" },
      { label: "200", hex: "#8896B3", variable: "--primary-200", usage: "Muted" },
      { label: "400", hex: "#4A5F82", variable: "--primary-400", usage: "Borders" },
      { label: "600", hex: "#1A2744", variable: "--primary-600", usage: "Panels" },
      { label: "900", hex: "#0C1222", variable: "--primary-900", usage: "Background" },
    ],
    "Accent (Sky)": [
      { label: "100", hex: "#E0F2FE", variable: "--accent-100", usage: "Faint glow" },
      { label: "300", hex: "#7DD3FC", variable: "--accent-300", usage: "Highlight" },
      { label: "400", hex: "#38BDF8", variable: "--accent-400", usage: "Interactive" },
      { label: "500", hex: "#0EA5E9", variable: "--accent-500", usage: "Focus" },
      { label: "700", hex: "#0369A1", variable: "--accent-700", usage: "Muted accent" },
    ],
    "CTA (Orange)": [
      { label: "100", hex: "#FFEDD5", variable: "--cta-100", usage: "Faint CTA" },
      { label: "300", hex: "#FDBA74", variable: "--cta-300", usage: "Hover" },
      { label: "400", hex: "#FB923C", variable: "--cta-400", usage: "Light CTA" },
      { label: "500", hex: "#F97316", variable: "--cta-500", usage: "Primary CTA" },
      { label: "700", hex: "#C2410C", variable: "--cta-700", usage: "Pressed" },
    ],
    Semantic: [
      { label: "Success", hex: "#34D399", variable: "--success", usage: "Delivered" },
      { label: "Warning", hex: "#FBBF24", variable: "--warning", usage: "Pending" },
      { label: "Error", hex: "#FB7185", variable: "--error", usage: "Failed" },
      { label: "Info", hex: "#38BDF8", variable: "--info", usage: "Notification" },
    ],
    Neutrals: [
      { label: "950", hex: "#0C1222", variable: "--bg", usage: "Background" },
      { label: "900", hex: "#0F1729", variable: "--surface", usage: "Sidebar" },
      { label: "800", hex: "#151F36", variable: "--card", usage: "Cards" },
      { label: "700", hex: "#1A2744", variable: "--secondary", usage: "Inputs" },
      { label: "600", hex: "#2A3A5C", variable: "--elevated", usage: "Hover" },
      { label: "500", hex: "#4A5F82", variable: "--border", usage: "Borders" },
      { label: "400", hex: "#6B7FA3", variable: "--subtle", usage: "Disabled" },
      { label: "300", hex: "#8896B3", variable: "--muted", usage: "Muted text" },
      { label: "200", hex: "#B0BCD0", variable: "--body", usage: "Body" },
      { label: "50", hex: "#E8ECF4", variable: "--text", usage: "Foreground" },
    ],
  },
  ocean: {
    "Primary (Deep Teal)": [
      { label: "50", hex: "#D4ECF7", variable: "--primary-50", usage: "Text" },
      { label: "200", hex: "#6DB5CC", variable: "--primary-200", usage: "Muted" },
      { label: "400", hex: "#2E7D9E", variable: "--primary-400", usage: "Borders" },
      { label: "600", hex: "#0A2E47", variable: "--primary-600", usage: "Panels" },
      { label: "900", hex: "#051B2C", variable: "--primary-900", usage: "Background" },
    ],
    "Accent (Aquamarine)": [
      { label: "100", hex: "#CCFBF1", variable: "--accent-100", usage: "Faint glow" },
      { label: "300", hex: "#5EEAD4", variable: "--accent-300", usage: "Highlight" },
      { label: "400", hex: "#2DD4BF", variable: "--accent-400", usage: "Interactive" },
      { label: "500", hex: "#14B8A6", variable: "--accent-500", usage: "Focus" },
      { label: "700", hex: "#0F766E", variable: "--accent-700", usage: "Muted accent" },
    ],
    "CTA (Orange)": [
      { label: "100", hex: "#FFEDD5", variable: "--cta-100", usage: "Faint CTA" },
      { label: "300", hex: "#FDBA74", variable: "--cta-300", usage: "Hover" },
      { label: "400", hex: "#FB923C", variable: "--cta-400", usage: "Light CTA" },
      { label: "500", hex: "#F97316", variable: "--cta-500", usage: "Primary CTA" },
      { label: "700", hex: "#C2410C", variable: "--cta-700", usage: "Pressed" },
    ],
    Semantic: [
      { label: "Success", hex: "#34D399", variable: "--success", usage: "Delivered" },
      { label: "Warning", hex: "#FBBF24", variable: "--warning", usage: "Pending" },
      { label: "Error", hex: "#FB7185", variable: "--error", usage: "Failed" },
      { label: "Info", hex: "#22D3EE", variable: "--info", usage: "Notification" },
    ],
    Neutrals: [
      { label: "950", hex: "#051B2C", variable: "--bg", usage: "Background" },
      { label: "900", hex: "#04162A", variable: "--surface", usage: "Sidebar" },
      { label: "800", hex: "#082840", variable: "--card", usage: "Cards" },
      { label: "700", hex: "#0A2E47", variable: "--secondary", usage: "Inputs" },
      { label: "600", hex: "#0E3A55", variable: "--elevated", usage: "Hover" },
      { label: "500", hex: "#1A5570", variable: "--border", usage: "Borders" },
      { label: "400", hex: "#3D8DA8", variable: "--subtle", usage: "Disabled" },
      { label: "300", hex: "#6DB5CC", variable: "--muted", usage: "Muted text" },
      { label: "200", hex: "#A0D3E4", variable: "--body", usage: "Body" },
      { label: "50", hex: "#D4ECF7", variable: "--text", usage: "Foreground" },
    ],
  },
};

export function SectionColors() {
  const { theme } = useTheme();
  const currentPalette = palettes[theme] || palettes.light;

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Color Palette</h2>
      {Object.entries(currentPalette).map(([groupName, swatches]) => (
        <div key={groupName} className="space-y-3">
          <h3 className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>{groupName}</h3>
          <div className="flex flex-wrap gap-3">
            {swatches.map((s) => (
              <Swatch key={s.variable + s.hex} s={s} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
