"use client";

import { useState, useRef, useEffect } from "react";
import {
  HelpCircle,
  ChevronDown,
  Mail,
  Phone,
  Clock,
  Send,
  Bug,
  Lightbulb,
  MessageSquare,
  Paperclip,
  X,
  CheckCircle2,
  Search,
  FileText,
  Shield,
  CreditCard,
  Headphones,
  MapPin,
} from "lucide-react";

/* ── Toast ── */
function useToast() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: string }[]>([]);
  const addToast = (message: string, type = "info") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3000);
  };
  return { toasts, addToast };
}

function ToastContainer({ toasts }: { toasts: { id: number; message: string; type: string }[] }) {
  if (!toasts.length) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="animate-toast-enter rounded-xl px-4 py-3 text-sm font-medium"
          style={{
            background: t.type === "success" ? "var(--success)" : t.type === "error" ? "var(--error)" : "var(--accent)",
            color: "#FFFFFF",
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

/* ── FAQ Data ── */
const FAQ_ITEMS = [
  {
    icon: Search,
    question: "How do I search for freight rates?",
    answer: "Navigate to Search Rates from the sidebar or homepage. Enter your origin port, destination port, and preferred container type. Our system instantly searches across multiple NVOCC carriers to find the best available rates for your route.",
  },
  {
    icon: MapPin,
    question: "How do I track my shipment?",
    answer: "Go to Track Shipment from the sidebar and enter your BL number or container number. You will see real-time status updates, current vessel location, ETA estimates, and a complete milestone timeline from booking through delivery.",
  },
  {
    icon: FileText,
    question: "How do I upload documents?",
    answer: "Visit the Documents section from the sidebar. Click the upload button, select the related order, choose your document type, and drag-and-drop or browse to upload your files. Supported formats include PDF, JPG, and PNG up to 10MB.",
  },
  {
    icon: Shield,
    question: "How do I manage my account?",
    answer: "Head to Profile in the sidebar to update your personal details, change your password, and manage notification preferences for WhatsApp and email alerts. Your account information and order history are also visible there.",
  },
  {
    icon: CreditCard,
    question: "How does invoicing work?",
    answer: "All invoices are generated automatically when you confirm a booking. Visit the Invoices section to view, download, and track payment status. Invoices marked as overdue will be highlighted with special indicators for your attention.",
  },
  {
    icon: Headphones,
    question: "How do I contact support?",
    answer: "You can reach our support team via email at support@voltuswave.com or by phone at +91 22 4000 1234 during business hours (Monday to Saturday, 9 AM to 6 PM IST). You can also submit feedback directly through the form below.",
  },
];

/* ── Accordion Item ── */
function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof FAQ_ITEMS)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [isOpen]);

  const Icon = item.icon;

  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300"
      style={{
        background: "var(--card)",
        border: `1px solid ${isOpen ? "var(--accent)" : "var(--card-border)"}`,
        boxShadow: isOpen ? "0 4px 20px var(--glow-accent)" : "0 2px 8px rgba(0,0,0,0.04)",
        borderLeft: isOpen ? "3px solid var(--accent)" : "3px solid transparent",
      }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-3 px-5 py-4 text-left transition-all"
      >
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300"
          style={{
            background: isOpen ? "var(--surface-selected)" : "var(--secondary)",
            color: isOpen ? "var(--accent)" : "var(--muted-foreground)",
          }}
        >
          <Icon className="h-4 w-4" />
        </div>
        <span
          className="flex-1 text-sm font-semibold"
          style={{ color: isOpen ? "var(--accent)" : "var(--foreground)" }}
        >
          {item.question}
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 transition-transform duration-300"
          style={{
            color: "var(--muted-foreground)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <div
        className="transition-all duration-300 ease-out overflow-hidden"
        style={{ maxHeight: isOpen ? height : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div ref={contentRef} className="px-5 pb-4 pl-16">
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Feedback Category ── */
const CATEGORIES = [
  { value: "bug", label: "Bug Report", icon: Bug, color: "var(--error)" },
  { value: "feature", label: "Feature Request", icon: Lightbulb, color: "var(--warning)" },
  { value: "general", label: "General Inquiry", icon: MessageSquare, color: "var(--accent)" },
];

/* ── Main Help Component ── */
export function PortalHelp() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [feedbackErrors, setFeedbackErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { toasts, addToast } = useToast();

  const submitFeedback = () => {
    const errors: Record<string, string> = {};
    if (!category) errors.category = "Please select a category";
    if (!description.trim() || description.trim().length < 20) errors.description = "Description must be at least 20 characters";
    setFeedbackErrors(errors);
    if (Object.keys(errors).length === 0) {
      setShowSuccess(true);
      addToast("Thank you! Your feedback has been submitted.", "success");
      setTimeout(() => {
        setShowSuccess(false);
        setCategory("");
        setDescription("");
        setScreenshot(null);
      }, 3000);
    }
  };

  const selectedCat = CATEGORIES.find((c) => c.value === category);

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", boxShadow: "0 0 16px var(--glow-accent)" }}
          >
            <HelpCircle className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>{"Help & FAQ"}</h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>Find answers and get support</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQ Accordion - takes 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-lg font-bold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem
                  key={i}
                  item={item}
                  isOpen={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </div>

          {/* Feedback Form */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
          >
            <div className="h-1" style={{ background: "linear-gradient(90deg, var(--accent), var(--cta))" }} />
            <div className="p-6">
              <h2 className="text-lg font-bold mb-1" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
                Send Feedback
              </h2>
              <p className="text-sm mb-5" style={{ color: "var(--muted-foreground)" }}>
                Help us improve Voltuswave
              </p>

              {showSuccess ? (
                <div className="flex flex-col items-center py-10 gap-4">
                  <div className="animate-success-check" style={{ opacity: 0 }}>
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full"
                      style={{ background: "var(--success-bg)", boxShadow: "0 0 30px var(--glow-accent)" }}
                    >
                      <CheckCircle2 className="h-8 w-8" style={{ color: "var(--success)" }} />
                    </div>
                  </div>
                  <p className="text-base font-semibold" style={{ color: "var(--success)" }}>
                    Thank you! Your feedback has been submitted.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Category dropdown */}
                  <div className="relative">
                    <label className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block" style={{ color: "var(--muted-foreground)" }}>
                      Category *
                    </label>
                    <button
                      onClick={() => setCatOpen(!catOpen)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all"
                      style={{
                        background: "var(--input)",
                        border: `1.5px solid ${feedbackErrors.category ? "var(--error)" : catOpen ? "var(--accent)" : "var(--input-border)"}`,
                        color: category ? "var(--foreground)" : "var(--muted-foreground)",
                        boxShadow: catOpen ? "0 0 0 3px var(--glow-accent)" : "none",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {selectedCat ? (
                          <>
                            <selectedCat.icon className="h-4 w-4" style={{ color: selectedCat.color }} />
                            <span style={{ color: "var(--foreground)" }}>{selectedCat.label}</span>
                          </>
                        ) : (
                          "Select a category"
                        )}
                      </div>
                      <ChevronDown
                        className="h-4 w-4 transition-transform"
                        style={{ transform: catOpen ? "rotate(180deg)" : "none", color: "var(--muted-foreground)" }}
                      />
                    </button>
                    {catOpen && (
                      <div
                        className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl overflow-hidden"
                        style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.2)" }}
                      >
                        {CATEGORIES.map((cat) => {
                          const CatIcon = cat.icon;
                          return (
                            <button
                              key={cat.value}
                              onClick={() => {
                                setCategory(cat.value);
                                setCatOpen(false);
                                setFeedbackErrors((e) => { const n = { ...e }; delete n.category; return n; });
                              }}
                              className="flex w-full items-center gap-2.5 px-4 py-3 text-sm font-medium transition-colors"
                              style={{ color: "var(--foreground)" }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                            >
                              <CatIcon className="h-4 w-4" style={{ color: cat.color }} />
                              {cat.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {feedbackErrors.category && (
                      <p className="mt-1 text-xs font-medium" style={{ color: "var(--error)" }}>{feedbackErrors.category}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block" style={{ color: "var(--muted-foreground)" }}>
                      Description *
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (e.target.value.length >= 20) setFeedbackErrors((er) => { const n = { ...er }; delete n.description; return n; });
                      }}
                      rows={4}
                      className="w-full rounded-xl px-4 py-3 text-sm font-medium transition-all resize-none"
                      style={{
                        background: "var(--input)",
                        border: `1.5px solid ${feedbackErrors.description ? "var(--error)" : "var(--input-border)"}`,
                        color: "var(--foreground)",
                      }}
                      placeholder="Describe your feedback in detail..."
                      onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)"; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = feedbackErrors.description ? "var(--error)" : "var(--input-border)"; e.currentTarget.style.boxShadow = "none"; }}
                    />
                    <div className="flex items-center justify-between mt-1">
                      {feedbackErrors.description ? (
                        <p className="text-xs font-medium" style={{ color: "var(--error)" }}>{feedbackErrors.description}</p>
                      ) : <span />}
                      <span className="text-[11px]" style={{ color: description.length >= 20 ? "var(--success)" : "var(--muted-foreground)" }}>
                        {description.length}/20 min
                      </span>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block" style={{ color: "var(--muted-foreground)" }}>
                      Screenshot (optional)
                    </label>
                    {screenshot ? (
                      <div
                        className="flex items-center gap-2 rounded-xl px-4 py-3"
                        style={{ background: "var(--surface-selected)", border: "1px solid var(--accent)" }}
                      >
                        <Paperclip className="h-4 w-4" style={{ color: "var(--accent)" }} />
                        <span className="flex-1 text-sm font-medium truncate" style={{ color: "var(--foreground)" }}>{screenshot}</span>
                        <button onClick={() => setScreenshot(null)} style={{ color: "var(--muted-foreground)" }}>
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setScreenshot("screenshot-2026-02-14.png")}
                        className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all w-full"
                        style={{
                          background: "var(--input)",
                          border: "1.5px dashed var(--input-border)",
                          color: "var(--muted-foreground)",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--input-border)"; e.currentTarget.style.color = "var(--muted-foreground)"; }}
                      >
                        <Paperclip className="h-4 w-4" />
                        Attach a screenshot
                      </button>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex justify-end">
                    <button
                      onClick={submitFeedback}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
                      style={{
                        background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                        color: "var(--accent-foreground)",
                        boxShadow: "0 4px 16px var(--glow-accent)",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
                    >
                      <Send className="h-4 w-4" /> Submit Feedback
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Contact Section - sidebar */}
        <div className="space-y-6">
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: "var(--card)", border: "1px solid var(--card-border)", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
          >
            <div className="h-1" style={{ background: "var(--accent)" }} />
            <div className="p-6">
              <h2 className="text-base font-bold mb-4" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
                Contact Us
              </h2>
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--info-bg)", color: "var(--info)" }}
                  >
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Email</p>
                    <a
                      href="mailto:support@voltuswave.com"
                      className="text-sm font-semibold transition-colors"
                      style={{ color: "var(--accent)" }}
                    >
                      support@voltuswave.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--success-bg)", color: "var(--success)" }}
                  >
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Phone</p>
                    <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                      +91 22 4000 1234
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--warning-bg)", color: "var(--warning)" }}
                  >
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>Business Hours</p>
                    <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                      {"Monday \u2013 Saturday"}
                    </p>
                    <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                      {"9:00 AM \u2013 6:00 PM IST"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick tips card */}
          <div
            className="rounded-xl p-6"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              boxShadow: "0 8px 30px var(--glow-accent)",
            }}
          >
            <h3 className="text-sm font-bold mb-2" style={{ color: "var(--accent-foreground)" }}>
              Quick Tips
            </h3>
            <ul className="space-y-2 text-xs" style={{ color: "var(--accent-foreground)", opacity: 0.9 }}>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Use the sidebar to navigate between all platform features</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Track shipments with BL numbers or container IDs</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Switch themes using the dots at the bottom of the sidebar</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>Download invoices as PDF for your records</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
