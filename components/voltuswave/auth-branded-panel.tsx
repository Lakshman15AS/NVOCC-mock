"use client";

import { useState, useEffect } from "react";
import { Ship } from "lucide-react";

const taglines = [
  "Ship Smarter with Voltuswave",
  "Real-Time Container Tracking",
  "Instant Freight Quotes",
  "Digital Document Vault",
];

const testimonials = [
  {
    quote: "Voltuswave reduced our booking turnaround by 60%. The real-time tracking alone is worth it.",
    name: "Priya Sharma",
    company: "Oceanic Freight Pvt. Ltd.",
  },
  {
    quote: "We switched from legacy systems and never looked back. Everything is in one dashboard.",
    name: "Amir Al-Rashidi",
    company: "Gulf Star Logistics",
  },
  {
    quote: "The digital BL and document vault saved us hours of manual work every single week.",
    name: "Chen Wei Lin",
    company: "Pacific Trade Solutions",
  },
];

export function AuthBrandedPanel() {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadingOut(true);
      setTimeout(() => {
        setTaglineIdx((i) => (i + 1) % taglines.length);
        setFadingOut(false);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative hidden md:flex w-[45%] flex-col items-start justify-between overflow-hidden p-10 lg:p-12"
      style={{
        background: `
          radial-gradient(ellipse at 20% 80%, rgba(14,165,233,0.35) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 20%, rgba(45,212,191,0.25) 0%, transparent 45%),
          radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.15) 0%, transparent 55%),
          linear-gradient(135deg, #0B1A30 0%, #0C1222 40%, #051B2C 100%)
        `,
        backgroundSize: "300% 300%",
        animation: "mesh-shift 12s ease-in-out infinite",
      }}
    >
      {/* Geometric overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Noise overlay */}
      <div className="noise-overlay pointer-events-none absolute inset-0" style={{ opacity: 0.04 }} />

      {/* Logo + tagline */}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{
              background: "linear-gradient(135deg, #0EA5E9, #2DD4BF)",
              boxShadow: "0 0 30px rgba(14,165,233,0.4)",
            }}
          >
            <Ship className="h-7 w-7 text-white" />
          </div>
          <span
            className="text-2xl font-bold tracking-tight text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Voltuswave
          </span>
        </div>
        <div className="h-9 overflow-hidden">
          <p
            className="text-lg font-medium transition-all duration-400"
            style={{
              color: "rgba(255,255,255,0.9)",
              fontFamily: "var(--font-heading)",
              opacity: fadingOut ? 0 : 1,
              transform: fadingOut ? "translateY(-8px)" : "translateY(0)",
              transition: "opacity 0.4s ease, transform 0.4s ease",
            }}
          >
            {taglines[taglineIdx]}
          </p>
        </div>
      </div>

      {/* Testimonial */}
      <div className="relative z-10 w-full">
        <div
          className="rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.06)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          <p className="text-sm leading-relaxed text-white/80 italic mb-3">
            {`"${testimonials[testimonialIdx].quote}"`}
          </p>
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold"
              style={{ background: "linear-gradient(135deg, #0EA5E9, #2DD4BF)", color: "#fff" }}
            >
              {testimonials[testimonialIdx].name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <p className="text-xs font-medium text-white/90">{testimonials[testimonialIdx].name}</p>
              <p className="text-[11px] text-white/50">{testimonials[testimonialIdx].company}</p>
            </div>
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center gap-2 mt-4">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className="h-1.5 rounded-full transition-all duration-500"
              style={{
                width: i === testimonialIdx ? 24 : 6,
                background: i === testimonialIdx ? "#0EA5E9" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
