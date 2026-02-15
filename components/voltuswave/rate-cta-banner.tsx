"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";

export function RateCtaBanner({ onGetStarted }: { onGetStarted?: () => void }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="px-5 py-16 md:px-8"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      <div
        className="mx-auto max-w-5xl overflow-hidden rounded-2xl px-8 py-12 text-center md:px-16"
        style={{
          background: "linear-gradient(135deg, var(--accent-dark), var(--accent), var(--accent-light))",
          backgroundSize: "200% 200%",
          animation: "hero-gradient-shift 8s ease-in-out infinite",
          boxShadow: "0 12px 48px var(--glow-accent)",
        }}
      >
        <h2
          className="mb-3 text-2xl font-bold md:text-3xl text-balance"
          style={{ fontFamily: "var(--font-heading)", color: "var(--accent-foreground)" }}
        >
          Ready to ship?
        </h2>
        <p
          className="mx-auto mb-8 max-w-md text-sm leading-relaxed"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          Get started with competitive freight rates and world-class digital shipping tools.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={onGetStarted}
            className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:scale-[1.03]"
            style={{
              background: "var(--cta)",
              color: "var(--cta-foreground)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
            }}
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all hover:scale-[1.03]"
            style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              color: "var(--accent-foreground)",
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            <Phone className="h-4 w-4" />
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
}
