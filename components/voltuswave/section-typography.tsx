"use client";

export function SectionTypography() {
  const typeScale = [
    { label: "Display", size: "36px", weight: "700", font: "var(--font-heading)", sample: "Ship Smarter with Voltuswave" },
    { label: "H1", size: "30px", weight: "700", font: "var(--font-heading)", sample: "Nhava Sheva \u2192 Jebel Ali" },
    { label: "H2", size: "24px", weight: "600", font: "var(--font-heading)", sample: "Active Shipments Overview" },
    { label: "H3", size: "20px", weight: "600", font: "var(--font-heading)", sample: "$1,200 per container" },
    { label: "Body", size: "14.5px", weight: "400", font: "var(--font-sans)", sample: "Your shipment is currently in transit via MSC Isabella" },
    { label: "Small", size: "12.5px", weight: "400", font: "var(--font-sans)", sample: "Last updated 2 hours ago" },
    { label: "Mono", size: "13px", weight: "400", font: "var(--font-mono)", sample: "ORD-20260189 \u2022 BL-2026-00142 \u2022 MSKU1234567" },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Typography</h2>
      <div className="space-y-4">
        {typeScale.map((t) => (
          <div
            key={t.label}
            className="flex flex-col gap-1 rounded-xl px-5 py-4"
            style={{ background: "var(--surface-card)", border: "1px solid var(--card-border)" }}
          >
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                {t.label}
              </span>
              <span className="text-xs" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>
                {t.size} / {t.weight}
              </span>
            </div>
            <p style={{ fontSize: t.size, fontWeight: t.weight, fontFamily: t.font, color: "var(--foreground)", lineHeight: 1.35 }}>
              {t.sample}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
