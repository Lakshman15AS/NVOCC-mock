"use client";

import { useEffect, useRef, useState } from "react";
import { Search, FileCheck, Ship } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    label: "Search",
    description: "Enter origin and destination ports to find available rates instantly.",
  },
  {
    icon: FileCheck,
    number: "02",
    label: "Quote",
    description: "Compare rates, select your container type, and request an exact quote.",
  },
  {
    icon: Ship,
    number: "03",
    label: "Ship",
    description: "Confirm your booking and track your shipment from port to port.",
  },
];

export function RateHowItWorks() {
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
    <section
      ref={ref}
      className="px-5 py-20 md:px-8"
      style={{ background: "var(--secondary)" }}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-14 text-center text-2xl font-bold md:text-3xl text-balance"
          style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
        >
          How it works
        </h2>

        <div className="relative flex flex-col items-center gap-12 md:flex-row md:justify-between md:gap-0">
          {/* Connecting line (desktop) */}
          <div
            className="pointer-events-none absolute top-10 left-[16.5%] right-[16.5%] hidden h-[2px] md:block"
            style={{
              background: `linear-gradient(90deg, var(--accent), var(--accent-light), var(--accent))`,
              opacity: visible ? 0.4 : 0,
              transition: "opacity 0.8s ease 0.3s",
            }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="relative flex flex-col items-center text-center md:flex-1"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.5s ease ${i * 0.2}s, transform 0.5s ease ${i * 0.2}s`,
                }}
              >
                <div
                  className="relative mb-5 flex h-20 w-20 items-center justify-center rounded-full"
                  style={{
                    background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                    boxShadow: "0 8px 32px var(--glow-accent)",
                  }}
                >
                  <Icon className="h-8 w-8" style={{ color: "var(--accent-foreground)" }} />
                  <span
                    className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      background: "var(--cta)",
                      color: "var(--cta-foreground)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3
                  className="mb-1.5 text-base font-semibold"
                  style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
                >
                  {step.label}
                </h3>
                <p
                  className="max-w-[200px] text-sm leading-relaxed"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
