"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Ship, ArrowRight, X } from "lucide-react";

interface TourStep {
  target: string; // data-nav-id value or CSS selector
  title: string;
  description: string;
  position: "right" | "bottom" | "top";
}

const TOUR_STEPS: TourStep[] = [
  {
    target: "welcome",
    title: "Welcome to Voltuswave",
    description: "Your premium NVOCC freight shipping dashboard. Let us show you around in 30 seconds.",
    position: "bottom",
  },
  {
    target: "dashboard",
    title: "Dashboard Overview",
    description: "Your command center. See active shipments, documents, and KPIs at a glance.",
    position: "right",
  },
  {
    target: "search-rates",
    title: "Search Rates",
    description: "Compare freight rates across carriers instantly. Get quotes in seconds.",
    position: "right",
  },
  {
    target: "tracking",
    title: "Track Shipments",
    description: "Real-time tracking for all your containers with milestone updates.",
    position: "right",
  },
  {
    target: "documents",
    title: "Document Center",
    description: "Manage Bills of Lading, invoices, and certificates. All verified and secure.",
    position: "right",
  },
];

export function OnboardingTour({
  isActive,
  onComplete,
}: {
  isActive: boolean;
  onComplete: () => void;
}) {
  const [step, setStep] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<DOMRect | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const currentStep = TOUR_STEPS[step];
  const isWelcome = step === 0;
  const isLastStep = step === TOUR_STEPS.length - 1;

  const findTarget = useCallback(() => {
    if (isWelcome) return null;
    const el = document.querySelector(`[data-nav-id="${currentStep.target}"]`);
    if (el) return el.getBoundingClientRect();
    return null;
  }, [currentStep, isWelcome]);

  useEffect(() => {
    if (!isActive) return;
    const rect = findTarget();
    setSpotlightRect(rect);
  }, [step, isActive, findTarget]);

  useEffect(() => {
    if (!isActive) return;
    const handleResize = () => {
      const rect = findTarget();
      setSpotlightRect(rect);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isActive, findTarget]);

  const goNext = () => {
    if (isLastStep) {
      onComplete();
      return;
    }
    setTransitioning(true);
    setTimeout(() => {
      setStep((s) => s + 1);
      setTransitioning(false);
    }, 200);
  };

  const skip = () => {
    onComplete();
  };

  if (!isActive) return null;

  // Welcome full-screen overlay
  if (isWelcome) {
    return (
      <div
        className="fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-300"
        style={{ background: "var(--surface-overlay)", backdropFilter: "blur(8px)" }}
      >
        <div
          className="relative mx-4 max-w-lg w-full rounded-3xl p-8 text-center animate-modal-enter"
          style={{
            background: "var(--glass-bg)",
            backdropFilter: "blur(24px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          }}
        >
          {/* Close */}
          <button
            onClick={skip}
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full transition-colors"
            style={{ color: "var(--muted-foreground)" }}
            aria-label="Skip tour"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Ship illustration */}
          <div className="mx-auto mb-6 w-40 h-24 relative">
            <svg viewBox="0 0 200 80" className="w-full h-full">
              {/* Water */}
              <path d="M0 55 Q25 48 50 55 T100 55 T150 55 T200 55 V80 H0 Z" fill="var(--accent)" opacity="0.12">
                <animate
                  attributeName="d"
                  values="M0 55 Q25 48 50 55 T100 55 T150 55 T200 55 V80 H0 Z;M0 50 Q25 58 50 50 T100 50 T150 50 T200 50 V80 H0 Z;M0 55 Q25 48 50 55 T100 55 T150 55 T200 55 V80 H0 Z"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </path>
              {/* Ship */}
              <g>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0;2,-3;0,0;-2,2;0,0"
                  dur="4s"
                  repeatCount="indefinite"
                />
                <path d="M60 48 L72 22 L128 22 L140 48 Z" fill="var(--accent)" opacity="0.25" />
                <rect x="92" y="10" width="4" height="12" fill="var(--accent)" opacity="0.4" rx="1" />
                <polygon points="96,10 96,18 114,14" fill="var(--accent)" opacity="0.2" />
                <rect x="78" y="28" width="44" height="14" rx="3" fill="var(--accent)" opacity="0.18" />
                {/* Windows */}
                <rect x="84" y="32" width="6" height="6" rx="1" fill="var(--accent)" opacity="0.3" />
                <rect x="94" y="32" width="6" height="6" rx="1" fill="var(--accent)" opacity="0.3" />
                <rect x="104" y="32" width="6" height="6" rx="1" fill="var(--accent)" opacity="0.3" />
              </g>
            </svg>
          </div>

          <h2
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
          >
            Welcome to Voltuswave
          </h2>
          <p className="text-sm mb-8 leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            Your premium NVOCC freight shipping dashboard. Let us give you a quick tour of the key features
            -- it only takes 30 seconds.
          </p>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={goNext}
              className="inline-flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                color: "var(--accent-foreground)",
                boxShadow: "0 4px 20px var(--glow-accent)",
              }}
            >
              Start Tour <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={skip}
              className="rounded-xl px-6 py-3 text-sm font-medium transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            >
              Skip
            </button>
          </div>

          {/* Step dots */}
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {TOUR_STEPS.map((_, i) => (
              <span
                key={i}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === step ? 16 : 6,
                  background: i === step ? "var(--accent)" : "var(--border)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Spotlight step
  const padding = 8;
  const sr = spotlightRect;

  return (
    <div className="fixed inset-0 z-[200]" onClick={skip}>
      {/* Dark overlay with cutout */}
      <svg className="fixed inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
        <defs>
          <mask id="spotlight-mask">
            <rect width="100%" height="100%" fill="white" />
            {sr && (
              <rect
                x={sr.left - padding}
                y={sr.top - padding}
                width={sr.width + padding * 2}
                height={sr.height + padding * 2}
                rx={12}
                fill="black"
                className="transition-all duration-300"
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.65)"
          mask="url(#spotlight-mask)"
          style={{ pointerEvents: "all" }}
        />
      </svg>

      {/* Spotlight glow ring */}
      {sr && (
        <div
          className="fixed rounded-xl animate-spotlight pointer-events-none transition-all duration-300"
          style={{
            left: sr.left - padding,
            top: sr.top - padding,
            width: sr.width + padding * 2,
            height: sr.height + padding * 2,
          }}
        />
      )}

      {/* Tooltip */}
      {sr && (
        <div
          ref={tooltipRef}
          className="fixed z-[201] w-72 rounded-2xl p-5 transition-all duration-300"
          style={{
            left: currentStep.position === "right" ? sr.right + 16 : sr.left,
            top:
              currentStep.position === "right"
                ? sr.top + sr.height / 2 - 60
                : currentStep.position === "bottom"
                  ? sr.bottom + 16
                  : sr.top - 160,
            background: "var(--glass-bg)",
            backdropFilter: "blur(24px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.25)",
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? "translateY(8px)" : "translateY(0)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Arrow for right-positioned tooltip */}
          {currentStep.position === "right" && (
            <div
              className="absolute left-[-6px] top-6 h-3 w-3 rotate-45"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", borderRight: "none", borderTop: "none" }}
            />
          )}

          <div className="flex items-center gap-2 mb-2">
            <div
              className="flex h-6 w-6 items-center justify-center rounded-md"
              style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
            >
              <span className="text-[10px] font-bold">{step}</span>
            </div>
            <h4
              className="text-sm font-semibold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              {currentStep.title}
            </h4>
          </div>
          <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--muted-foreground)" }}>
            {currentStep.description}
          </p>

          <div className="flex items-center justify-between">
            <button
              onClick={(e) => {
                e.stopPropagation();
                skip();
              }}
              className="text-xs font-medium transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            >
              Skip
            </button>

            <div className="flex items-center gap-3">
              {/* Step dots */}
              <div className="flex gap-1">
                {TOUR_STEPS.map((_, i) => (
                  <span
                    key={i}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: i === step ? 12 : 5,
                      background: i <= step ? "var(--accent)" : "var(--border)",
                    }}
                  />
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                  color: "var(--accent-foreground)",
                }}
              >
                {isLastStep ? "Done" : "Next"} <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
