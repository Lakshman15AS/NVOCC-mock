"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, MapPin, FileText } from "lucide-react";

const props = [
  {
    icon: Zap,
    title: "Instant Rates",
    description: "Get real-time container freight rates across 200+ trade lanes with transparent pricing.",
  },
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description: "Track every container from port to port with live GPS updates and milestone alerts.",
  },
  {
    icon: FileText,
    title: "Digital Documents",
    description: "Manage bills of lading, invoices, and customs docs in a secure digital vault.",
  },
];

export function RateValueProps() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-12 text-center text-2xl font-bold md:text-3xl text-balance"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          Why leading shippers choose Voltuswave
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {props.map((prop, i) => {
            const Icon = prop.icon;
            return (
              <div
                key={prop.title}
                className="noise-overlay relative overflow-hidden rounded-2xl p-6"
                style={{
                  background: "var(--card)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid var(--card-border)",
                  borderTop: "2px solid var(--accent)",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`,
                }}
              >
                <div className="relative z-10">
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                      boxShadow: "0 4px 16px var(--glow-accent)",
                    }}
                  >
                    <Icon className="h-6 w-6" style={{ color: "var(--accent-foreground)" }} />
                  </div>
                  <h3
                    className="mb-2 text-lg font-semibold"
                    style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
                  >
                    {prop.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    {prop.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
