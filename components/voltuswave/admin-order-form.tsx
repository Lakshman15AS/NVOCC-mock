"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  ChevronDown, X, Plus, AlertTriangle, ArrowLeft, Save, RefreshCw,
  CheckCircle2, User, Anchor, Container, FileText, Info, Zap,
} from "lucide-react";
import {
  type FullOrder, type FullRFQ, PORTS, CONTAINER_TYPES, COMMODITIES, CUSTOMERS, getFlag,
} from "@/lib/admin-orders-data";

interface Props {
  editOrder?: FullOrder | null;
  fromRFQ?: FullRFQ | null;
  onSave: (order: Partial<FullOrder>) => void;
  onSaveAndNew: (order: Partial<FullOrder>) => void;
  onCancel: () => void;
  showToast: (msg: string, type?: string) => void;
}

interface FormState {
  customer: string; originCode: string; destCode: string; loadingDate: string;
  containerType: string; commodity: string; weightPerContainer: string;
  containerCount: number; hazmat: boolean; blReleaseType: string; agreedRate: string;
  containers: string[]; bls: string[]; notes: string;
}

const BL_TYPES = ["Original", "Telex", "Express", "Seaway Bill"];
const ISO6346 = /^[A-Z]{4}\d{7}$/;

function PortAutocomplete({ label, value, onChange, excludeCode, error }: {
  label: string; value: string; onChange: (code: string) => void; excludeCode?: string; error?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = PORTS.find(p => p.code === value);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = PORTS.filter(p =>
    p.code !== excludeCode &&
    (p.name.toLowerCase().includes(query.toLowerCase()) ||
     p.code.toLowerCase().includes(query.toLowerCase()) ||
     p.country.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div ref={ref} className="relative">
      <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
        {label} <span style={{ color: "var(--error)" }}>*</span>
      </label>
      <input
        value={open ? query : (selected ? `${getFlag(selected.country)} ${selected.name} (${selected.code})` : "")}
        onChange={e => { setQuery(e.target.value); if (!open) setOpen(true); }}
        onFocus={e => { setOpen(true); setQuery(""); (e.target as HTMLInputElement).style.boxShadow = "0 0 0 2px var(--glow-accent)"; }}
        placeholder="Search port..."
        className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none transition-all ${error ? "animate-shake" : ""}`}
        style={{
          background: "var(--input)", border: `1px solid ${error ? "var(--error)" : "var(--input-border)"}`,
          color: "var(--foreground)",
        }}
      />
      {error && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{error}</p>}
      {open && filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-48 overflow-y-auto rounded-xl py-1"
          style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", backdropFilter: "blur(20px)", boxShadow: "0 12px 40px rgba(0,0,0,0.25)" }}>
          {filtered.map(p => (
            <button key={p.code} onClick={() => { onChange(p.code); setOpen(false); setQuery(""); }}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors"
              style={{ color: "var(--foreground)" }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
              <span className="text-base">{getFlag(p.country)}</span>
              <div>
                <span className="font-semibold">{p.name}</span>
                <span className="ml-1.5 font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>({p.code})</span>
                <span className="ml-1.5 text-[10px]" style={{ color: "var(--muted-foreground)" }}>— {p.city}, {p.country}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TagInput({ label, tags, onAdd, onRemove, placeholder, validate, error: externalError }: {
  label: string; tags: string[]; onAdd: (t: string) => void; onRemove: (i: number) => void;
  placeholder: string; validate?: (v: string) => string | null; error?: string;
}) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();
      if (validate) {
        const err = validate(input.trim());
        if (err) {
          setError(err);
          setShakeIdx(-1);
          setTimeout(() => setShakeIdx(null), 400);
          return;
        }
      }
      if (tags.includes(input.trim())) {
        setError("Already added");
        return;
      }
      onAdd(input.trim());
      setInput("");
      setError(null);
    }
  };

  return (
    <div>
      <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>{label}</label>
      <div className="flex flex-wrap gap-1.5 mb-1.5">
        {tags.map((t, i) => (
          <span key={i} className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-mono font-bold ${shakeIdx === i ? "animate-shake" : ""}`}
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: "var(--accent-foreground)" }}>
            {t}
            <button onClick={() => onRemove(i)} className="ml-0.5 hover:opacity-70"><X className="h-2.5 w-2.5" /></button>
          </span>
        ))}
      </div>
      <input value={input} onChange={e => { setInput(e.target.value.toUpperCase()); setError(null); }} onKeyDown={handleKey}
        placeholder={placeholder}
        className={`w-full rounded-lg px-3 py-2 text-sm font-mono outline-none transition-all ${shakeIdx === -1 ? "animate-shake" : ""}`}
        style={{ background: "var(--input)", border: `1px solid ${error || externalError ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }}
      />
      {(error || externalError) && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{error || externalError}</p>}
    </div>
  );
}

function CollapsibleSection({ title, icon: Icon, children, defaultOpen = true }: {
  title: string; icon: React.ElementType; children: React.ReactNode; defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl overflow-hidden mb-4" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", backdropFilter: "blur(8px)" }}>
      <button onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors"
        style={{ borderBottom: open ? "1px solid var(--border)" : "none" }}
        onMouseEnter={e => { e.currentTarget.style.background = "var(--surface-table-hover)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
        <div className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: "var(--surface-selected)" }}>
          <Icon className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
        </div>
        <span className="flex-1 text-sm font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>{title}</span>
        <ChevronDown className="h-4 w-4 transition-transform duration-200" style={{ transform: open ? "rotate(180deg)" : "rotate(0)", color: "var(--muted-foreground)" }} />
      </button>
      <div className="transition-all duration-300 overflow-hidden" style={{ maxHeight: open ? "2000px" : "0px", opacity: open ? 1 : 0 }}>
        <div className="px-4 py-4">{children}</div>
      </div>
    </div>
  );
}

export function AdminOrderForm({ editOrder, fromRFQ, onSave, onSaveAndNew, onCancel, showToast }: Props) {
  const isEdit = !!editOrder;
  const [showRFQBanner, setShowRFQBanner] = useState(!!fromRFQ);
  const [simulateConflict, setSimulateConflict] = useState(false);
  const [conflictDialog, setConflictDialog] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const initial: FormState = editOrder ? {
    customer: editOrder.customer,
    originCode: editOrder.originCode,
    destCode: editOrder.destCode,
    loadingDate: editOrder.loadingDate,
    containerType: editOrder.containerType,
    commodity: editOrder.commodity,
    weightPerContainer: String(editOrder.weightPerContainer),
    containerCount: editOrder.containerCount,
    hazmat: editOrder.hazmat,
    blReleaseType: editOrder.blReleaseType,
    agreedRate: String(editOrder.agreedRate),
    containers: [...editOrder.containers],
    bls: [...editOrder.bls],
    notes: editOrder.notes.map(n => n.text).join("\n"),
  } : fromRFQ ? {
    customer: fromRFQ.isGuest ? "" : fromRFQ.customerName,
    originCode: fromRFQ.originCode,
    destCode: fromRFQ.destCode,
    loadingDate: "",
    containerType: fromRFQ.containerType,
    commodity: fromRFQ.commodity,
    weightPerContainer: fromRFQ.weight.replace(/[^\d]/g, ""),
    containerCount: fromRFQ.containerCount,
    hazmat: fromRFQ.hazmat,
    blReleaseType: "Original",
    agreedRate: "",
    containers: [],
    bls: [],
    notes: fromRFQ.notes,
  } : {
    customer: "", originCode: "", destCode: "", loadingDate: "",
    containerType: "", commodity: "", weightPerContainer: "", containerCount: 1,
    hazmat: false, blReleaseType: "", agreedRate: "", containers: [], bls: [], notes: "",
  };

  const [form, setForm] = useState<FormState>(initial);

  const update = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setIsDirty(true);
    setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
  };

  const selectedType = CONTAINER_TYPES.find(c => c.code === form.containerType);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.customer) errs.customer = "Required";
    if (!form.originCode) errs.originCode = "Required";
    if (!form.destCode) errs.destCode = "Required";
    if (form.originCode && form.destCode && form.originCode === form.destCode) errs.destCode = "Must differ from origin";
    if (!form.loadingDate) errs.loadingDate = "Required";
    if (form.loadingDate && form.loadingDate < new Date().toISOString().split("T")[0]) errs.loadingDate = "Must be today or later";
    if (!form.containerType) errs.containerType = "Required";
    if (!form.commodity) errs.commodity = "Required";
    if (!form.weightPerContainer || Number(form.weightPerContainer) <= 0) errs.weightPerContainer = "Must be > 0";
    if (selectedType && Number(form.weightPerContainer) > selectedType.maxPayload) errs.weightPerContainer = `Max ${selectedType.maxPayload.toLocaleString()} kg`;
    if (form.containerCount < 1) errs.containerCount = "At least 1";
    if (!form.blReleaseType) errs.blReleaseType = "Required";
    if (!form.agreedRate || Number(form.agreedRate) <= 0) errs.agreedRate = "Must be > 0";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = (andNew: boolean) => {
    if (!validate()) {
      showToast("Please fix the highlighted errors", "error");
      return;
    }
    if (isEdit && simulateConflict) {
      setConflictDialog(true);
      return;
    }
    doSave(andNew);
  };

  const doSave = (andNew: boolean) => {
    setSaving(true);
    const origin = PORTS.find(p => p.code === form.originCode);
    const dest = PORTS.find(p => p.code === form.destCode);
    const orderData: Partial<FullOrder> = {
      ...(editOrder ? { id: editOrder.id } : {}),
      customer: form.customer,
      company: CUSTOMERS.find(c => c.name === form.customer)?.company || "",
      email: CUSTOMERS.find(c => c.name === form.customer)?.email || "",
      originPort: origin?.name || "", originCode: form.originCode,
      destPort: dest?.name || "", destCode: form.destCode,
      status: editOrder?.status || "Booked",
      containerType: form.containerType, commodity: form.commodity,
      weightPerContainer: Number(form.weightPerContainer),
      containerCount: form.containerCount,
      agreedRate: Number(form.agreedRate), hazmat: form.hazmat,
      blReleaseType: form.blReleaseType,
      containers: form.containers, bls: form.bls,
      loadingDate: form.loadingDate,
      createdBy: editOrder?.createdBy || "Priya Sharma",
    };
    setTimeout(() => {
      setSaving(false);
      andNew ? onSaveAndNew(orderData) : onSave(orderData);
    }, 600);
  };

  const handleCancel = () => {
    if (isDirty) {
      if (confirm("You have unsaved changes. Discard?")) onCancel();
    } else onCancel();
  };

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={handleCancel} className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
          <ArrowLeft className="h-4 w-4" style={{ color: "var(--foreground)" }} />
        </button>
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>
          {isEdit ? `Edit Order ${editOrder.id}` : "Create New Order"}
        </h1>
      </div>

      {/* RFQ Banner */}
      {showRFQBanner && fromRFQ && (
        <div className="mb-4 rounded-xl px-4 py-3 flex items-center gap-3 animate-fade-up"
          style={{ background: "linear-gradient(135deg, var(--info-bg), var(--accent-light)15)", border: "1px solid var(--accent)", boxShadow: "0 4px 16px var(--glow-accent)" }}>
          <Zap className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
          <div className="flex-1">
            <span className="text-sm font-bold" style={{ color: "var(--accent)" }}>Creating from {fromRFQ.id}</span>
            <span className="text-xs ml-2" style={{ color: "var(--muted-foreground)" }}>Fields pre-populated from quote request</span>
          </div>
          <button onClick={() => setShowRFQBanner(false)} className="p-1 rounded-md" style={{ color: "var(--muted-foreground)" }}>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Conflict toggle (edit mode only) */}
      {isEdit && (
        <div className="mb-4 flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--warning-bg)", border: "1px solid var(--warning)" }}>
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--warning)" }} />
          <span className="text-xs font-semibold flex-1" style={{ color: "var(--warning-foreground)" }}>Simulate Conflict Detection</span>
          <button onClick={() => setSimulateConflict(!simulateConflict)}
            className="relative h-5 w-9 rounded-full transition-all duration-300"
            style={{ background: simulateConflict ? "var(--warning)" : "var(--border)" }}>
            <span className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all duration-300 shadow-sm"
              style={{ left: simulateConflict ? "18px" : "2px" }} />
          </button>
        </div>
      )}

      {/* Section 1: Shipment Details */}
      <CollapsibleSection title="Shipment Details" icon={Anchor}>
        <div className="grid grid-cols-2 gap-4">
          {/* Customer */}
          <div className="col-span-2">
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Customer <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <select value={form.customer} onChange={e => update("customer", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none ${errors.customer ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.customer ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }}>
              <option value="">Select customer...</option>
              {CUSTOMERS.map(c => <option key={c.id} value={c.name}>{c.name} — {c.company}</option>)}
            </select>
            {errors.customer && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.customer}</p>}
          </div>

          {/* Ports */}
          <PortAutocomplete label="Origin Port" value={form.originCode} onChange={v => update("originCode", v)} excludeCode={form.destCode} error={errors.originCode} />
          <PortAutocomplete label="Destination Port" value={form.destCode} onChange={v => update("destCode", v)} excludeCode={form.originCode} error={errors.destCode} />

          {/* Loading Date */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Loading Date <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <input type="date" value={form.loadingDate} onChange={e => update("loadingDate", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none ${errors.loadingDate ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.loadingDate ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }} />
            {errors.loadingDate && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.loadingDate}</p>}
          </div>

          {/* Container Type */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Container Type <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <select value={form.containerType} onChange={e => update("containerType", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none ${errors.containerType ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.containerType ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }}>
              <option value="">Select type...</option>
              {CONTAINER_TYPES.map(c => <option key={c.code} value={c.code}>{c.label} ({c.code})</option>)}
            </select>
            {errors.containerType && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.containerType}</p>}
          </div>

          {/* Commodity */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Commodity <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <select value={form.commodity} onChange={e => update("commodity", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none ${errors.commodity ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.commodity ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }}>
              <option value="">Select commodity...</option>
              {COMMODITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.commodity && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.commodity}</p>}
          </div>

          {/* Weight */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Weight / Container (kg) <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <input type="number" value={form.weightPerContainer} onChange={e => update("weightPerContainer", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm font-mono outline-none ${errors.weightPerContainer ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.weightPerContainer ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }} />
            {selectedType && <p className="text-[10px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>Max payload: {selectedType.maxPayload.toLocaleString()} kg</p>}
            {errors.weightPerContainer && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.weightPerContainer}</p>}
          </div>

          {/* Container count */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Number of Containers <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <div className="flex items-center gap-2">
              <button onClick={() => update("containerCount", Math.max(1, form.containerCount - 1))}
                className="h-9 w-9 rounded-lg flex items-center justify-center text-lg font-bold"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}>-</button>
              <span className="w-12 text-center text-lg font-bold font-mono" style={{ color: "var(--foreground)" }}>{form.containerCount}</span>
              <button onClick={() => update("containerCount", form.containerCount + 1)}
                className="h-9 w-9 rounded-lg flex items-center justify-center text-lg font-bold"
                style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}>+</button>
            </div>
            {errors.containerCount && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.containerCount}</p>}
          </div>

          {/* Hazmat */}
          <div className="flex items-center gap-3">
            <label className="text-[11px] uppercase font-bold tracking-wider" style={{ color: "var(--muted-foreground)" }}>Hazardous Cargo</label>
            <button onClick={() => update("hazmat", !form.hazmat)}
              className="relative h-6 w-11 rounded-full transition-all duration-300"
              style={{ background: form.hazmat ? "var(--error)" : "var(--border)" }}>
              <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-300 shadow-sm"
                style={{ left: form.hazmat ? "22px" : "2px" }} />
            </button>
            {form.hazmat && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--error-bg)", color: "var(--error)" }}>HAZMAT</span>}
          </div>

          {/* BL Release */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              BL Release Type <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <select value={form.blReleaseType} onChange={e => update("blReleaseType", e.target.value)}
              className={`w-full rounded-lg px-3 py-2.5 text-sm outline-none ${errors.blReleaseType ? "animate-shake" : ""}`}
              style={{ background: "var(--input)", border: `1px solid ${errors.blReleaseType ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }}>
              <option value="">Select type...</option>
              {BL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.blReleaseType && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.blReleaseType}</p>}
          </div>

          {/* Agreed Rate */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider mb-1" style={{ color: "var(--muted-foreground)" }}>
              Agreed Rate ($/container) <span style={{ color: "var(--error)" }}>*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold" style={{ color: "var(--muted-foreground)" }}>$</span>
              <input type="number" value={form.agreedRate} onChange={e => update("agreedRate", e.target.value)}
                className={`w-full rounded-lg pl-7 pr-3 py-2.5 text-sm font-mono outline-none ${errors.agreedRate ? "animate-shake" : ""}`}
                style={{ background: "var(--input)", border: `1px solid ${errors.agreedRate ? "var(--error)" : "var(--input-border)"}`, color: "var(--foreground)" }} />
            </div>
            {form.agreedRate && form.containerCount > 0 && (
              <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--accent)" }}>
                Total: ${(Number(form.agreedRate) * form.containerCount).toLocaleString()}
              </p>
            )}
            {errors.agreedRate && <p className="text-[10px] mt-0.5 font-semibold" style={{ color: "var(--error)" }}>{errors.agreedRate}</p>}
          </div>
        </div>
      </CollapsibleSection>

      {/* Section 2: Container & BL Assignment */}
      <CollapsibleSection title="Container & BL Assignment" icon={Container} defaultOpen={isEdit}>
        <div className="space-y-4">
          <TagInput label="Container Numbers" tags={form.containers}
            onAdd={t => update("containers", [...form.containers, t])}
            onRemove={i => update("containers", form.containers.filter((_, idx) => idx !== i))}
            placeholder="Type container # and press Enter (e.g. MSCU1234567)"
            validate={v => !ISO6346.test(v) ? "Invalid ISO 6346 format: 4 uppercase letters + 7 digits" : null}
          />
          <TagInput label="BL Numbers" tags={form.bls}
            onAdd={t => update("bls", [...form.bls, t])}
            onRemove={i => update("bls", form.bls.filter((_, idx) => idx !== i))}
            placeholder="Type BL number and press Enter"
          />
        </div>
      </CollapsibleSection>

      {/* Section 3: Notes */}
      <CollapsibleSection title="Notes" icon={FileText} defaultOpen={false}>
        <div className="relative">
          <textarea value={form.notes} onChange={e => { if (e.target.value.length <= 2000) update("notes", e.target.value); }}
            rows={4} placeholder="Add internal notes about this order..."
            className="w-full rounded-lg p-3 text-sm outline-none resize-none"
            style={{ background: "var(--input)", border: "1px solid var(--input-border)", color: "var(--foreground)" }}
          />
          <span className="absolute bottom-2 right-3 text-[10px] font-mono" style={{ color: form.notes.length > 1900 ? "var(--warning)" : "var(--muted-foreground)" }}>
            {form.notes.length}/2000
          </span>
        </div>
      </CollapsibleSection>

      {/* Actions */}
      <div className="flex items-center gap-3 mt-6">
        <button onClick={() => handleSave(false)} disabled={saving}
          className="flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold transition-all disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", color: "var(--accent-foreground)", boxShadow: "0 4px 16px var(--glow-accent)" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}>
          {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Order"}
        </button>
        {!isEdit && (
          <button onClick={() => handleSave(true)} disabled={saving}
            className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", color: "var(--foreground)" }}>
            <Plus className="h-4 w-4" /> Save & Create Another
          </button>
        )}
        <button onClick={handleCancel} className="px-5 py-2.5 text-sm font-semibold" style={{ color: "var(--muted-foreground)" }}>Cancel</button>
      </div>

      {/* Conflict Detection Dialog */}
      {conflictDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "var(--surface-overlay)" }}>
          <div className="w-full max-w-md rounded-2xl p-6 animate-modal-enter"
            style={{ background: "var(--popover)", border: "2px solid var(--warning)", borderTop: "4px solid var(--warning)", boxShadow: "0 0 40px var(--glow-cta)" }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: "var(--warning-bg)" }}>
                <AlertTriangle className="h-5 w-5" style={{ color: "var(--warning)" }} />
              </div>
              <div>
                <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-heading)", color: "var(--foreground)" }}>Conflict Detected</h3>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>This order was modified by another user</p>
              </div>
            </div>
            <div className="rounded-lg p-3 mb-4" style={{ background: "var(--warning-bg)", border: "1px solid var(--warning)" }}>
              <p className="text-xs font-semibold" style={{ color: "var(--warning-foreground)" }}>
                Vikram Singh modified this order 2 minutes ago. Your changes may overwrite their updates.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => { setConflictDialog(false); showToast("Order reloaded with latest data", "info"); }}
                className="w-full rounded-lg px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}>
                <RefreshCw className="h-3.5 w-3.5" /> Reload Latest Version
              </button>
              <button onClick={() => { setConflictDialog(false); setSimulateConflict(false); doSave(false); }}
                className="w-full rounded-lg px-4 py-2.5 text-xs font-bold flex items-center justify-center gap-2"
                style={{ background: "var(--warning)", color: "#000" }}>
                <Save className="h-3.5 w-3.5" /> Save Anyway (Overwrite)
              </button>
              <button onClick={() => setConflictDialog(false)}
                className="w-full rounded-lg px-4 py-2.5 text-xs font-semibold"
                style={{ color: "var(--muted-foreground)" }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
