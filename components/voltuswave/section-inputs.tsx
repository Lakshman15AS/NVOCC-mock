"use client";

import { useState, useRef, useEffect } from "react";
import { X, ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";

/* ===== Floating Label Input ===== */
function FloatingInput({ label, type = "text", error }: { label: string; type?: string; error?: string }) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className={`flex flex-col gap-1 ${error ? "animate-shake" : ""}`}>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="peer h-12 w-full rounded-xl px-4 pt-4 pb-1 text-sm outline-none transition-all"
          style={{
            background: "var(--input)",
            border: `1.5px solid ${error ? "var(--error)" : focused ? "var(--accent)" : "var(--input-border)"}`,
            color: "var(--foreground)",
            boxShadow: focused && !error ? `0 0 0 3px var(--glow-accent)` : error ? `0 0 0 3px var(--glow-danger)` : "none",
          }}
        />
        <label
          className="pointer-events-none absolute left-4 transition-all duration-200"
          style={{
            top: active ? "6px" : "50%",
            transform: active ? "none" : "translateY(-50%)",
            fontSize: active ? "10px" : "14px",
            fontWeight: active ? 500 : 400,
            color: error ? "var(--error)" : focused ? "var(--accent)" : "var(--muted-foreground)",
          }}
        >
          {label}
        </label>
      </div>
      {error && <span className="text-xs" style={{ color: "var(--error)" }}>{error}</span>}
    </div>
  );
}

/* ===== Number Stepper ===== */
function NumberStepper({ label, min = 0, max = 100 }: { label: string; min?: number; max?: number }) {
  const [val, setVal] = useState(1);
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>{label}</label>
      <div className="inline-flex h-10 items-center rounded-full" style={{ background: "var(--input)", border: "1.5px solid var(--input-border)" }}>
        <button
          className="flex h-full w-10 items-center justify-center rounded-l-full text-lg font-medium transition-colors hover:opacity-80 active:scale-95"
          style={{ color: "var(--accent)" }}
          onClick={() => setVal((v) => Math.max(min, v - 1))}
        >
          -
        </button>
        <span className="w-12 text-center text-sm font-mono font-medium" style={{ color: "var(--foreground)" }}>{val}</span>
        <button
          className="flex h-full w-10 items-center justify-center rounded-r-full text-lg font-medium transition-colors hover:opacity-80 active:scale-95"
          style={{ color: "var(--accent)" }}
          onClick={() => setVal((v) => Math.min(max, v + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}

/* ===== Custom Select ===== */
function CustomSelect({ label, options }: { label: string; options: string[] }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>{label}</label>
      <div className="relative">
        <button
          className="flex h-12 w-full items-center justify-between rounded-xl px-4 text-sm transition-all"
          style={{ background: "var(--input)", border: `1.5px solid ${open ? "var(--accent)" : "var(--input-border)"}`, color: selected ? "var(--foreground)" : "var(--muted-foreground)", boxShadow: open ? `0 0 0 3px var(--glow-accent)` : "none" }}
          onClick={() => setOpen(!open)}
        >
          {selected || "Select..."}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} style={{ color: "var(--muted-foreground)" }} />
        </button>
        {open && (
          <div className="absolute top-full left-0 z-30 mt-1 w-full overflow-hidden rounded-xl py-1 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}>
            {options.map((opt) => (
              <button
                key={opt}
                className="flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors"
                style={{ color: "var(--popover-foreground)", background: selected === opt ? "var(--surface-selected)" : "transparent" }}
                onMouseEnter={(e) => { if (selected !== opt) e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                onMouseLeave={(e) => { if (selected !== opt) e.currentTarget.style.background = "transparent"; }}
                onClick={() => { setSelected(opt); setOpen(false); }}
              >
                {opt}
                {selected === opt && <span style={{ color: "var(--accent)" }}>&#10003;</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Port Autocomplete ===== */
const PORTS = [
  "Nhava Sheva (INNSA) — Mumbai, India",
  "Jebel Ali (AEJEA) — Dubai, UAE",
  "Shanghai (CNSHA) — Shanghai, China",
  "Rotterdam (NLRTM) — Rotterdam, Netherlands",
  "Singapore (SGSIN) — Singapore",
  "Felixstowe (GBFXT) — Suffolk, UK",
  "Busan (KRPUS) — Busan, South Korea",
  "Los Angeles (USLAX) — California, USA",
  "Hamburg (DEHAM) — Hamburg, Germany",
  "Colombo (LKCMB) — Colombo, Sri Lanka",
];

function PortAutocomplete() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const filtered = query.length >= 2 ? PORTS.filter((p) => p.toLowerCase().includes(query.toLowerCase())) : [];

  useEffect(() => {
    function close(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  if (selected) {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Port of Loading</label>
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm" style={{ background: "var(--surface-selected)", color: "var(--accent)" }}>
          {selected.split(" (")[0]}
          <button onClick={() => { setSelected(null); setQuery(""); }} className="flex h-4 w-4 items-center justify-center rounded-full transition-colors" style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}>
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Port of Loading</label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: "var(--muted-foreground)" }} />
        <input
          placeholder="Type 2+ chars to search ports..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          className="h-12 w-full rounded-xl pl-10 pr-4 text-sm outline-none transition-all"
          style={{ background: "var(--input)", border: `1.5px solid ${open && filtered.length ? "var(--accent)" : "var(--input-border)"}`, color: "var(--foreground)" }}
        />
        {open && filtered.length > 0 && (
          <div className="absolute top-full left-0 z-30 mt-1 w-full overflow-hidden rounded-xl py-1 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}>
            {filtered.map((p) => (
              <button
                key={p}
                className="flex w-full px-4 py-2.5 text-left text-sm transition-colors"
                style={{ color: "var(--popover-foreground)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                onClick={() => { setSelected(p); setOpen(false); setQuery(""); }}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Simple Date Picker ===== */
function SimpleDatePicker() {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selected, setSelected] = useState<Date | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const today = new Date();

  useEffect(() => {
    function close(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };

  const isToday = (d: number) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const isSelected = (d: number) => selected && d === selected.getDate() && month === selected.getMonth() && year === selected.getFullYear();

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Sailing Date</label>
      <button
        className="flex h-12 w-full items-center rounded-xl px-4 text-sm transition-all"
        style={{ background: "var(--input)", border: `1.5px solid ${open ? "var(--accent)" : "var(--input-border)"}`, color: selected ? "var(--foreground)" : "var(--muted-foreground)" }}
        onClick={() => setOpen(!open)}
      >
        {selected ? selected.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Select date..."}
      </button>
      {open && (
        <div className="absolute z-30 mt-14 w-72 rounded-2xl p-4 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}>
          <div className="mb-3 flex items-center justify-between">
            <button onClick={prevMonth} className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors" style={{ color: "var(--foreground)" }} onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold" style={{ color: "var(--foreground)", fontFamily: "var(--font-heading)" }}>{monthNames[month]} {year}</span>
            <button onClick={nextMonth} className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors" style={{ color: "var(--foreground)" }} onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <span key={d} className="text-[10px] font-medium py-1" style={{ color: "var(--muted-foreground)" }}>{d}</span>
            ))}
            {blanks.map((b) => <span key={`b${b}`} />)}
            {days.map((d) => (
              <button
                key={d}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-all"
                style={{
                  background: isSelected(d) ? "var(--accent)" : isToday(d) ? "var(--surface-selected)" : "transparent",
                  color: isSelected(d) ? "var(--accent-foreground)" : "var(--foreground)",
                  fontWeight: isToday(d) || isSelected(d) ? 600 : 400,
                }}
                onMouseEnter={(e) => { if (!isSelected(d)) e.currentTarget.style.background = "var(--surface-table-hover)"; }}
                onMouseLeave={(e) => { if (!isSelected(d)) e.currentTarget.style.background = isToday(d) ? "var(--surface-selected)" : "transparent"; }}
                onClick={() => { setSelected(new Date(year, month, d)); setOpen(false); }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== Toggle Switch ===== */
function ToggleSwitch({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <button
        className="relative h-7 w-12 rounded-full transition-all duration-300"
        style={{ background: on ? "var(--accent)" : "var(--input-border)" }}
        onClick={() => setOn(!on)}
        role="switch"
        aria-checked={on}
        aria-label={label}
      >
        <span
          className="absolute top-0.5 h-6 w-6 rounded-full shadow-md transition-all duration-300"
          style={{ left: on ? "calc(100% - 26px)" : "2px", background: on ? "var(--accent-foreground)" : "var(--foreground)" }}
        />
      </button>
      <span className="text-sm font-medium" style={{ color: "var(--foreground)" }}>{on ? "ON" : "OFF"}</span>
      <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{label}</span>
    </div>
  );
}

/* ===== Textarea ===== */
function GrowingTextarea() {
  const [val, setVal] = useState("");
  const max = 2000;
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (ref.current) { ref.current.style.height = "auto"; ref.current.style.height = ref.current.scrollHeight + "px"; }
  }, [val]);

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Special Instructions</label>
      <textarea
        ref={ref}
        value={val}
        onChange={(e) => { if (e.target.value.length <= max) setVal(e.target.value); }}
        className="min-h-[80px] w-full resize-none rounded-xl px-4 py-3 text-sm outline-none transition-all"
        style={{ background: "var(--input)", border: "1.5px solid var(--input-border)", color: "var(--foreground)" }}
        placeholder="Enter any special handling instructions..."
      />
      <span className="text-right text-[11px] font-mono" style={{ color: val.length > max * 0.9 ? "var(--warning)" : "var(--muted-foreground)" }}>
        {val.length} / {max}
      </span>
    </div>
  );
}

/* ===== Tag Input ===== */
function TagInput() {
  const [tags, setTags] = useState<string[]>(["FCL", "Hazmat"]);
  const [input, setInput] = useState("");

  const addTag = () => {
    const t = input.trim();
    if (t && !tags.includes(t)) { setTags([...tags, t]); setInput(""); }
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Tags</label>
      <div className="flex flex-wrap gap-2 rounded-xl p-3" style={{ background: "var(--input)", border: "1.5px solid var(--input-border)", minHeight: 48 }}>
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
            style={{ background: `linear-gradient(135deg, var(--surface-selected), var(--accent)20)`, color: "var(--accent)", border: "1px solid var(--accent)" }}
          >
            {t}
            <button onClick={() => setTags(tags.filter((x) => x !== t))} className="flex h-3.5 w-3.5 items-center justify-center rounded-full" style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}>
              <X className="h-2.5 w-2.5" />
            </button>
          </span>
        ))}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
          className="flex-1 min-w-[80px] bg-transparent text-sm outline-none"
          style={{ color: "var(--foreground)" }}
          placeholder="Type + Enter..."
        />
      </div>
    </div>
  );
}

/* ===== Phone Input ===== */
const countryCodes = [
  { flag: "\uD83C\uDDEE\uD83C\uDDF3", code: "+91", name: "IN" },
  { flag: "\uD83C\uDDFA\uD83C\uDDF8", code: "+1", name: "US" },
  { flag: "\uD83C\uDDE6\uD83C\uDDEA", code: "+971", name: "AE" },
  { flag: "\uD83C\uDDEC\uD83C\uDDE7", code: "+44", name: "GB" },
  { flag: "\uD83C\uDDE8\uD83C\uDDF3", code: "+86", name: "CN" },
  { flag: "\uD83C\uDDF8\uD83C\uDDEC", code: "+65", name: "SG" },
];

function PhoneInput() {
  const [codeOpen, setCodeOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState(countryCodes[0]);
  const [phone, setPhone] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function close(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) setCodeOpen(false); }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      <label className="text-xs font-medium" style={{ color: "var(--muted-foreground)" }}>Phone Number</label>
      <div className="relative flex h-12 items-center rounded-xl overflow-hidden" style={{ background: "var(--input)", border: "1.5px solid var(--input-border)" }}>
        <button
          className="flex h-full items-center gap-1 px-3 text-sm"
          style={{ borderRight: "1px solid var(--input-border)", color: "var(--foreground)" }}
          onClick={() => setCodeOpen(!codeOpen)}
        >
          <span>{selectedCode.flag}</span>
          <span className="text-xs font-mono">{selectedCode.code}</span>
          <ChevronDown className="h-3 w-3" style={{ color: "var(--muted-foreground)" }} />
        </button>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
          className="h-full flex-1 bg-transparent px-3 text-sm outline-none"
          style={{ color: "var(--foreground)" }}
          placeholder="98765 43210"
        />
        {codeOpen && (
          <div className="absolute top-full left-0 z-30 mt-1 w-52 overflow-hidden rounded-xl py-1 backdrop-blur-xl" style={{ background: "var(--popover)", border: "1px solid var(--glass-border)", boxShadow: "0 12px 40px rgba(0,0,0,0.18)" }}>
            {countryCodes.map((c) => (
              <button
                key={c.name}
                className="flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors"
                style={{ color: "var(--popover-foreground)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface-table-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                onClick={() => { setSelectedCode(c); setCodeOpen(false); }}
              >
                <span>{c.flag}</span>
                <span className="font-mono text-xs">{c.code}</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ===== Combined Section ===== */
export function SectionInputs() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Form Inputs</h2>

      <div className="grid gap-5 md:grid-cols-2">
        <FloatingInput label="Consignee Name" />
        <FloatingInput label="Email Address" type="email" error="Please enter a valid email" />
        <NumberStepper label="Container Quantity" />
        <CustomSelect label="Container Type" options={["20ft Standard Dry", "40ft Standard Dry", "40ft High Cube", "20ft Reefer", "40ft Reefer", "20ft Open Top"]} />
        <div className="relative">
          <SimpleDatePicker />
        </div>
        <PortAutocomplete />
        <GrowingTextarea />
        <div className="flex flex-col gap-4">
          <ToggleSwitch label="Hazardous Cargo" />
          <ToggleSwitch label="Door-to-Door Delivery" />
        </div>
        <TagInput />
        <PhoneInput />
      </div>
    </section>
  );
}
