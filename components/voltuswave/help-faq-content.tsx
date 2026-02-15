"use client";

import { useState, useRef, useEffect } from "react";
import {
  HelpCircle,
  ChevronDown,
  Mail,
  Phone,
  MessageCircle,
  Send,
  Bug,
  Lightbulb,
  MessageSquare,
  Paperclip,
  X,
  CheckCircle2,
  Search,
  Ship,
  FileText,
  Package,
  DollarSign,
  User,
} from "lucide-react";

/* ── Toast System ── */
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

/* ── FAQ Data (6 categories per PRD §14.9) ── */
const FAQ_CATEGORIES = [
  {
    category: "How to Search Rates",
    icon: Search,
    questions: [
      {
        q: "How do I find freight rates for my route?",
        a: "Navigate to 'Search Rates' in the sidebar. Enter your origin and destination ports — our auto-complete will help you find the right port. Select your container type, commodity, weight, and quantity, then click 'Search Rates' to see instant pricing.",
      },
      {
        q: "What if no rate is shown for my route?",
        a: "If we don't have instant rates for your route, you'll see a 'Request a Quote' option. Submit a quote request and our team will respond within 2 hours with a custom rate.",
      },
      {
        q: "Can I get rates without creating an account?",
        a: "Yes! Rate search is available to everyone. To request an exact quote, you'll need to provide your name, email, and phone number — but no account is required.",
      },
    ],
  },
  {
    category: "Tracking Your Shipments",
    icon: Ship,
    questions: [
      {
        q: "How do I track my shipment?",
        a: "Go to 'Track Shipment' and enter your Bill of Lading (BL) number or container number. You'll see a real-time timeline showing your shipment's progress from booking to delivery.",
      },
      {
        q: "Can I share tracking information with my team?",
        a: "Yes! On any tracking result, click the 'Share Tracking Link' button to copy a public URL. Anyone with the link can view the tracking status without logging in.",
      },
      {
        q: "How often is tracking updated?",
        a: "Tracking is updated by our operations team at every milestone — when your cargo is loaded, departs, arrives at the destination port, and is delivered. You'll receive notifications at each update.",
      },
    ],
  },
  {
    category: "Managing Documents",
    icon: FileText,
    questions: [
      {
        q: "How do I upload documents to my order?",
        a: "Go to 'Documents' and click 'Upload Document'. Select the order, choose the document type, and drag-and-drop or browse for your file. We accept PDF, JPG, and PNG files up to 10MB.",
      },
      {
        q: "What does 'Pending Verification' mean?",
        a: "When you upload a document, it starts as 'Pending Verification'. Our operations team reviews the document and marks it as 'Verified' once confirmed. You'll see a green checkmark when verified.",
      },
    ],
  },
  {
    category: "Orders & Bookings",
    icon: Package,
    questions: [
      {
        q: "How do I place an order?",
        a: "Start by searching for rates and submitting a quote request. Once our team provides an exact rate, your order will be created and appear in 'My Orders'. You'll receive email and WhatsApp confirmations.",
      },
      {
        q: "Can I cancel an order?",
        a: "To cancel an order, please contact our support team. Cancellations are subject to our cancellation policy and may incur charges depending on the shipment stage.",
      },
    ],
  },
  {
    category: "Invoices & Payments",
    icon: DollarSign,
    questions: [
      {
        q: "Where can I find my invoices?",
        a: "All your invoices are available under 'Invoices' in the sidebar. You can view details, see payment status, and download PDF copies.",
      },
      {
        q: "How do I make a payment?",
        a: "Currently, payments are processed via bank transfer. Invoice details include our bank information. Online payment will be available soon. Contact finance@voltuswave.com for payment queries.",
      },
    ],
  },
  {
    category: "Account & Profile",
    icon: User,
    questions: [
      {
        q: "How do I update my profile?",
        a: "Go to 'Profile' to update your name, phone, company name, and address. Note that your email cannot be changed after verification.",
      },
      {
        q: "How do I change my password?",
        a: "In 'Profile', scroll to the 'Change Password' section. Enter your current password, then your new password (minimum 8 characters with uppercase, number, and special character).",
      },
    ],
  },
];

/* ── Accordion Item ── */
function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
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
        <span
          className="flex-1 text-sm font-semibold"
          style={{ color: isOpen ? "var(--accent)" : "var(--foreground)" }}
        >
          {question}
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 transition-transform duration-300"
          style={{
            color: isOpen ? "var(--accent)" : "var(--muted-foreground)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <div
        className="transition-all duration-300 ease-out overflow-hidden"
        style={{ maxHeight: isOpen ? height : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div ref={contentRef} className="px-5 pb-4">
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Feedback Categories ── */
const FEEDBACK_CATEGORIES = [
  { value: "bug", label: "Bug Report", icon: Bug },
  { value: "feature", label: "Feature Request", icon: Lightbulb },
  { value: "general", label: "General Feedback", icon: MessageSquare },
];

/* ── Main Component ── */
export function HelpFAQContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { toasts, addToast } = useToast();

  // Filter FAQ based on search
  const filteredCategories = FAQ_CATEGORIES.map((cat) => ({
    ...cat,
    questions: cat.questions.filter((q) =>
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.questions.length > 0);

  const handleFeedbackSubmit = () => {
    const newErrors: Record<string, string> = {};
    if (!category) newErrors.category = "Please select a category";
    if (!subject.trim()) newErrors.subject = "Subject is required";
    if (!description.trim() || description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccess(true);
        addToast("Thank you for your feedback! We'll review your submission.", "success");
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      }, 500);
    }
  };

  const resetForm = () => {
    setCategory("");
    setSubject("");
    setDescription("");
    setScreenshot(null);
    setErrors({});
    setShowSuccess(false);
  };

  const selectedCat = FEEDBACK_CATEGORIES.find((c) => c.value === category);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
              boxShadow: "0 0 16px var(--glow-accent)",
            }}
          >
            <HelpCircle className="h-5 w-5" style={{ color: "var(--accent-foreground)" }} />
          </div>
          <div>
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Help & FAQ
            </h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Find answers or get in touch
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mt-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4"
            style={{ color: "var(--muted-foreground)" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help articles..."
            className="w-full rounded-xl pl-11 pr-4 py-3 text-sm font-medium transition-all"
            style={{
              background: "var(--input)",
              border: "1.5px solid var(--input-border)",
              color: "var(--foreground)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--input-border)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQ Section - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* FAQ Accordion */}
          <div
            className="rounded-xl p-6"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <h2
              className="text-lg font-bold mb-5"
              style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
            >
              Frequently Asked Questions
            </h2>

            {filteredCategories.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                  No results for &apos;{searchQuery}&apos;. Try a different search term or contact us below.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredCategories.map((cat, catIdx) => {
                  const CategoryIcon = cat.icon;
                  return (
                    <div key={catIdx}>
                      <div className="flex items-center gap-2 mb-3">
                        <CategoryIcon className="h-5 w-5" style={{ color: "var(--accent)" }} />
                        <h3
                          className="text-sm font-bold"
                          style={{ color: "var(--foreground)" }}
                        >
                          {cat.category}
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {cat.questions.map((item, qIdx) => {
                          const key = `${catIdx}-${qIdx}`;
                          return (
                            <AccordionItem
                              key={key}
                              question={item.q}
                              answer={item.a}
                              isOpen={openFaq === key}
                              onToggle={() => setOpenFaq(openFaq === key ? null : key)}
                            />
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Feedback Form */}
          <div
            className="rounded-xl overflow-hidden"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <div className="h-1" style={{ background: "linear-gradient(90deg, var(--accent), var(--cta))" }} />
            <div className="p-6">
              <h2
                className="text-lg font-bold mb-1"
                style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
              >
                Send Feedback
              </h2>
              <p className="text-sm mb-5" style={{ color: "var(--muted-foreground)" }}>
                Help us improve Voltuswave
              </p>

              {showSuccess ? (
                <div className="flex flex-col items-center py-10 gap-4">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full"
                    style={{ background: "var(--success-bg)", boxShadow: "0 0 30px var(--success)" }}
                  >
                    <CheckCircle2 className="h-8 w-8" style={{ color: "var(--success)" }} />
                  </div>
                  <p className="text-base font-semibold text-center" style={{ color: "var(--success)" }}>
                    Thank you for your feedback!
                  </p>
                  <p className="text-sm text-center" style={{ color: "var(--muted-foreground)" }}>
                    We&apos;ll review your submission and get back to you if needed.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all"
                    style={{
                      background: "var(--accent)",
                      color: "var(--accent-foreground)",
                    }}
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Category */}
                  <div className="relative">
                    <label
                      className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Category *
                    </label>
                    <button
                      onClick={() => setCatOpen(!catOpen)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all"
                      style={{
                        background: "var(--input)",
                        border: `1.5px solid ${errors.category ? "var(--error)" : catOpen ? "var(--accent)" : "var(--input-border)"}`,
                        color: category ? "var(--foreground)" : "var(--muted-foreground)",
                        boxShadow: catOpen ? "0 0 0 3px var(--glow-accent)" : "none",
                      }}
                    >
                      <div className="flex items-center gap-2">
                        {selectedCat ? (
                          <>
                            <selectedCat.icon className="h-4 w-4" style={{ color: "var(--accent)" }} />
                            <span style={{ color: "var(--foreground)" }}>{selectedCat.label}</span>
                          </>
                        ) : (
                          "Select a category"
                        )}
                      </div>
                      <ChevronDown
                        className="h-4 w-4 transition-transform"
                        style={{
                          transform: catOpen ? "rotate(180deg)" : "none",
                          color: "var(--muted-foreground)",
                        }}
                      />
                    </button>
                    {catOpen && (
                      <div
                        className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl overflow-hidden"
                        style={{
                          background: "var(--popover)",
                          border: "1px solid var(--glass-border)",
                          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                        }}
                      >
                        {FEEDBACK_CATEGORIES.map((cat) => {
                          const CatIcon = cat.icon;
                          return (
                            <button
                              key={cat.value}
                              onClick={() => {
                                setCategory(cat.value);
                                setCatOpen(false);
                                setErrors((e) => {
                                  const n = { ...e };
                                  delete n.category;
                                  return n;
                                });
                              }}
                              className="flex w-full items-center gap-2.5 px-4 py-3 text-sm font-medium transition-colors"
                              style={{ color: "var(--foreground)" }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "var(--surface-table-hover)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "transparent";
                              }}
                            >
                              <CatIcon className="h-4 w-4" style={{ color: "var(--accent)" }} />
                              {cat.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {errors.category && (
                      <p className="mt-1 text-xs font-medium" style={{ color: "var(--error)" }}>
                        {errors.category}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (e.target.value.trim()) {
                          setErrors((er) => {
                            const n = { ...er };
                            delete n.subject;
                            return n;
                          });
                        }
                      }}
                      placeholder="Brief description"
                      className="w-full rounded-xl px-4 py-3 text-sm font-medium transition-all"
                      style={{
                        background: "var(--input)",
                        border: `1.5px solid ${errors.subject ? "var(--error)" : "var(--input-border)"}`,
                        color: "var(--foreground)",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.subject
                          ? "var(--error)"
                          : "var(--input-border)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium" style={{ color: "var(--error)" }}>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Description *
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => {
                        if (e.target.value.length <= 2000) {
                          setDescription(e.target.value);
                          if (e.target.value.length >= 10) {
                            setErrors((er) => {
                              const n = { ...er };
                              delete n.description;
                              return n;
                            });
                          }
                        }
                      }}
                      rows={4}
                      maxLength={2000}
                      className="w-full rounded-xl px-4 py-3 text-sm font-medium transition-all resize-none"
                      style={{
                        background: "var(--input)",
                        border: `1.5px solid ${errors.description ? "var(--error)" : "var(--input-border)"}`,
                        color: "var(--foreground)",
                      }}
                      placeholder="Tell us more..."
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.boxShadow = "0 0 0 3px var(--glow-accent)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = errors.description
                          ? "var(--error)"
                          : "var(--input-border)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                    <div className="flex items-center justify-between mt-1">
                      {errors.description ? (
                        <p className="text-xs font-medium" style={{ color: "var(--error)" }}>
                          {errors.description}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span
                        className="text-[11px]"
                        style={{
                          color:
                            description.length > 1900
                              ? "var(--warning)"
                              : "var(--muted-foreground)",
                        }}
                      >
                        {description.length} / 2000
                      </span>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div>
                    <label
                      className="text-[10px] font-semibold uppercase tracking-widest mb-1.5 block"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Screenshot (optional)
                    </label>
                    {screenshot ? (
                      <div
                        className="flex items-center gap-2 rounded-xl px-4 py-3"
                        style={{
                          background: "var(--surface-selected)",
                          border: "1px solid var(--accent)",
                        }}
                      >
                        <Paperclip className="h-4 w-4" style={{ color: "var(--accent)" }} />
                        <span
                          className="flex-1 text-sm font-medium truncate"
                          style={{ color: "var(--foreground)" }}
                        >
                          {screenshot.name}
                        </span>
                        <button
                          onClick={() => setScreenshot(null)}
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <label
                        className="flex flex-col items-center gap-2 rounded-xl px-4 py-6 text-sm font-medium transition-all cursor-pointer"
                        style={{
                          background: "var(--input)",
                          border: "1.5px dashed var(--input-border)",
                          color: "var(--muted-foreground)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "var(--accent)";
                          e.currentTarget.style.color = "var(--accent)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "var(--input-border)";
                          e.currentTarget.style.color = "var(--muted-foreground)";
                        }}
                      >
                        <Paperclip className="h-5 w-5" />
                        <span>Drag and drop or click to attach a screenshot</span>
                        <span className="text-xs">JPG, PNG — Max 5MB</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file && file.size <= 5 * 1024 * 1024) {
                              setScreenshot(file);
                            } else if (file) {
                              addToast("File size must be less than 5MB", "error");
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={handleFeedbackSubmit}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all disabled:opacity-50"
                      style={{
                        background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                        color: "var(--accent-foreground)",
                        boxShadow: "0 4px 16px var(--glow-accent)",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) e.currentTarget.style.transform = "translateY(-1px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "none";
                      }}
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? "Submitting..." : "Submit Feedback"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Contact Section - 1 column */}
        <div className="space-y-6">
          {/* Contact Us Card */}
          <div
            className="rounded-xl overflow-hidden"
            style={{
              background: "var(--card)",
              border: "1px solid var(--card-border)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <div className="h-1" style={{ background: "var(--accent)" }} />
            <div className="p-6">
              <h2
                className="text-base font-bold mb-5"
                style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}
              >
                Contact Us
              </h2>
              <div className="space-y-4">
                  {/* Email */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("support@voltuswave.com");
                      addToast("Email copied: support@voltuswave.com", "success");
                    }}
                    className="flex items-start gap-3 p-4 rounded-lg transition-all cursor-pointer w-full text-left"
                    style={{ background: "var(--secondary)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--surface-table-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--secondary)";
                    }}
                  >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--info-bg)", color: "var(--info)" }}
                  >
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      support@voltuswave.com
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      We respond within 2 hours
                    </p>
                  </div>
                </button>

                  {/* Phone */}
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText("+91 22 4000 5000");
                      addToast("Phone number copied: +91 22 4000 5000", "success");
                    }}
                    className="flex items-start gap-3 p-4 rounded-lg transition-all cursor-pointer w-full text-left"
                    style={{ background: "var(--secondary)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--surface-table-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--secondary)";
                    }}
                  >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--success-bg)", color: "var(--success)" }}
                  >
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      +91-22-4000-5000
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      Mon–Sat, 9 AM – 7 PM IST
                    </p>
                  </div>
                </button>

                {/* WhatsApp */}
                <button
                  onClick={() => {
                    addToast("Opening WhatsApp...", "info");
                    setTimeout(() => {
                      window.open("https://wa.me/919876500000", "_blank");
                    }, 500);
                  }}
                  className="flex items-start gap-3 p-4 rounded-lg transition-all w-full text-left"
                  style={{ background: "var(--secondary)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--surface-table-hover)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "var(--secondary)";
                  }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: "var(--warning-bg)", color: "var(--warning)" }}
                  >
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      +91-98765-00000
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      Quick responses on WhatsApp
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
