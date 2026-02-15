"use client";

import { useState, useMemo } from "react";
import {
  User,
  Lock,
  Bell,
  Shield,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  Mail,
  Phone,
  Building2,
  MapPin,
  Calendar,
  Clock,
  MessageCircle,
  Globe,
  Download,
  LogOut,
  Package,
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
    <div className="fixed bottom-4 md:bottom-6 right-4 md:right-6 left-4 md:left-auto z-[100] flex flex-col gap-2">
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

/* ── Tabs ── */
function SettingsTabs({
  tabs,
  activeTab,
  onTabChange,
}: {
  tabs: { id: string; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[];
  activeTab: string;
  onTabChange: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 border-b -mx-6 px-6 mb-6" style={{ borderColor: "var(--border)" }}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 relative"
            style={{
              color: activeTab === tab.id ? "var(--accent)" : "var(--muted-foreground)",
              borderBottom: activeTab === tab.id ? "2px solid var(--accent)" : "none",
            }}
          >
            <Icon className="h-4 w-4" />
            {tab.label}
            {tab.count && <span style={{ color: "var(--muted-foreground)" }} className="ml-1">({tab.count})</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ── Section Card wrapper ── */
function SettingsSection({
  icon: Icon,
  title,
  description,
  color,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "var(--card)",
        border: "1px solid var(--card-border)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      }}
    >
      <div className="h-1" style={{ background: color }} />
      <div className="p-4 md:p-6">
        <div className="flex items-start gap-3 mb-4">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg flex-shrink-0"
            style={{ background: `${color}20`, color }}
          >
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ color: "var(--foreground)" }}>
              {title}
            </h3>
            {description && (
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                {description}
              </p>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── Floating Input ── */
function FloatInput({
  label,
  value,
  onChange,
  readOnly,
  icon: Icon,
  error,
  type = "text",
  tooltip,
  rows,
}: {
  label: string;
  value: string;
  onChange?: (v: string) => void;
  readOnly?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  error?: string;
  type?: string;
  tooltip?: string;
  rows?: number;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const isActive = focused || hasValue;

  const baseStyle: React.CSSProperties = {
    background: readOnly ? "var(--secondary)" : "var(--input)",
    border: `1.5px solid ${error ? "var(--error)" : focused ? "var(--accent)" : "var(--input-border)"}`,
    boxShadow: focused && !readOnly ? "0 0 0 3px var(--glow-accent)" : "none",
    color: "var(--foreground)",
    opacity: readOnly ? 0.7 : 1,
  };

  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" style={{ color: "var(--muted-foreground)" }}>
          <Icon className="h-4 w-4" />
        </div>
      )}
      {rows ? (
        <textarea
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          readOnly={readOnly}
          rows={rows}
          className="w-full rounded-xl px-4 pt-5 pb-2 text-sm font-medium transition-all duration-200 resize-none"
          style={{ ...baseStyle, paddingLeft: Icon ? 40 : 16 }}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          readOnly={readOnly}
          className="w-full rounded-xl px-4 pt-5 pb-2 text-sm font-medium transition-all duration-200"
          style={{ ...baseStyle, paddingLeft: Icon ? 40 : 16 }}
        />
      )}
      <label
        className="pointer-events-none absolute left-0 transition-all duration-200"
        style={{
          top: isActive ? 6 : "50%",
          transform: isActive ? "none" : "translateY(-50%)",
          fontSize: isActive ? 10 : 13,
          fontWeight: isActive ? 600 : 400,
          color: error ? "var(--error)" : focused ? "var(--accent)" : "var(--muted-foreground)",
          paddingLeft: Icon ? 40 : 16,
          letterSpacing: isActive ? "0.05em" : "normal",
          textTransform: isActive ? "uppercase" : "none",
        }}
      >
        {label}
      </label>
      {readOnly && tooltip && (
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 group">
          <Lock className="h-3.5 w-3.5" style={{ color: "var(--muted-foreground)" }} />
          <div
            className="absolute bottom-full right-0 mb-2 hidden group-hover:block rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            style={{ background: "var(--popover)", color: "var(--foreground)", border: "1px solid var(--border)" }}
          >
            {tooltip}
          </div>
        </div>
      )}
      {error && <p className="mt-1 text-xs font-medium" style={{ color: "var(--error)" }}>{error}</p>}
    </div>
  );
}

/* ── Password Strength Meter ── */
function PasswordStrengthMeter({ password }: { password: string }) {
  const checks = useMemo(() => {
    return [
      { label: "8+ characters", met: password.length >= 8 },
      { label: "Uppercase letter", met: /[A-Z]/.test(password) },
      { label: "Lowercase letter", met: /[a-z]/.test(password) },
      { label: "Number", met: /\d/.test(password) },
      { label: "Special character", met: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
    ];
  }, [password]);

  const score = checks.filter((c) => c.met).length;
  const percent = (score / 5) * 100;
  const level = score <= 1 ? "Weak" : score <= 3 ? "Fair" : score <= 4 ? "Strong" : "Excellent";
  const color = score <= 1 ? "var(--error)" : score <= 3 ? "var(--warning)" : score <= 4 ? "var(--accent)" : "var(--success)";

  if (!password) return null;

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--secondary)" }}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percent}%`, background: color }}
          />
        </div>
        <span className="text-xs font-bold whitespace-nowrap" style={{ color }}>
          {level}
        </span>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {checks.map((c) => (
          <span key={c.label} className="flex items-center gap-1 text-[11px]" style={{ color: c.met ? "var(--success)" : "var(--muted-foreground)" }}>
            <CheckCircle2 className="h-3 w-3" style={{ opacity: c.met ? 1 : 0.3 }} />
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Toggle Switch ── */
function ToggleSwitch({
  label,
  description,
  icon: Icon,
  enabled,
  onToggle,
}: {
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        {Icon && (
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg"
            style={{ background: enabled ? "var(--success-bg)" : "var(--secondary)", color: enabled ? "var(--success)" : "var(--muted-foreground)" }}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
        <div>
          <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            {label}
          </p>
          {description && (
            <p className="text-[11px]" style={{ color: "var(--muted-foreground)" }}>
              {description}
            </p>
          )}
        </div>
      </div>
      <button
        onClick={onToggle}
        className="relative h-7 w-12 rounded-full transition-all duration-300"
        style={{
          background: enabled ? "var(--success)" : "var(--muted)",
          boxShadow: enabled ? "0 0 12px var(--glow-accent)" : "none",
        }}
        aria-label={`Toggle ${label}`}
      >
        <span
          className="absolute top-0.5 h-6 w-6 rounded-full transition-all duration-300"
          style={{
            left: enabled ? 22 : 2,
            background: "var(--background)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
          }}
        />
      </button>
    </div>
  );
}

export type AccountSettingsDefaultUser = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
};

/* ── Main Component ── */
export function AccountSettings({ defaultUser }: { defaultUser?: AccountSettingsDefaultUser } = {}) {
  const { toasts, addToast } = useToast();
  const [activeTab, setActiveTab] = useState<"general" | "security" | "notifications" | "preferences">("general");

  /* Personal Details */
  const [name, setName] = useState(defaultUser?.name ?? "John Doe");
  const [email] = useState(defaultUser?.email ?? "sasi@voltuswave.com");
  const [phone, setPhone] = useState(defaultUser?.phone ?? "9876543210");
  const [company, setCompany] = useState(defaultUser?.company ?? "Mehta Trading Co.");
  const [address, setAddress] = useState(defaultUser?.address ?? "204 Trade Center, Andheri East, Mumbai 400069");
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});

  const saveProfile = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = "Full name is required";
    if (!phone.trim() || phone.length < 10) errors.phone = "Phone must be at least 10 digits";
    setProfileErrors(errors);
    if (Object.keys(errors).length === 0) {
      addToast("Profile updated successfully", "success");
    }
  };

  /* Password */
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passErrors, setPassErrors] = useState<Record<string, string>>({});

  const passScore = useMemo(() => {
    const checks = [newPass.length >= 8, /[A-Z]/.test(newPass), /[a-z]/.test(newPass), /\d/.test(newPass), /[!@#$%^&*(),.?":{}|<>]/.test(newPass)];
    return checks.filter(Boolean).length;
  }, [newPass]);

  const updatePassword = () => {
    const errors: Record<string, string> = {};
    if (!currentPass) errors.current = "Current password is required";
    if (passScore < 3) errors.new = "Password is too weak";
    if (newPass !== confirmPass) errors.confirm = "Passwords do not match";
    if (newPass && currentPass && newPass === currentPass) errors.new = "New password must be different";
    setPassErrors(errors);
    if (Object.keys(errors).length === 0) {
      addToast("Password updated successfully", "success");
      setCurrentPass("");
      setNewPass("");
      setConfirmPass("");
    }
  };

  /* Notifications */
  const [whatsapp, setWhatsapp] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [sms, setSms] = useState(false);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promos, setPromos] = useState(false);

  /* Preferences */
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("IST");
  const [dataCollection, setDataCollection] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell, count: 2 },
    { id: "preferences", label: "Preferences", icon: Globe },
  ];

  return (
    <div>
      <ToastContainer toasts={toasts} />

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-dark))", boxShadow: "0 0 16px var(--glow-accent)" }}
          >
            <Shield className="h-6 w-6" style={{ color: "var(--accent-foreground)" }} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--foreground)" }}>
              Account Settings
            </h1>
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              Manage your account, security, and preferences
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <SettingsTabs tabs={tabs} activeTab={activeTab} onTabChange={(id) => setActiveTab(id as typeof activeTab)} />
      </div>

      {/* General Tab */}
      {activeTab === "general" && (
        <div className="space-y-6">
          <SettingsSection icon={User} title="Personal Information" description="Update your profile details" color="var(--accent)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FloatInput label="Full Name" value={name} onChange={setName} icon={User} error={profileErrors.name} />
              <FloatInput label="Email Address" value={email} readOnly icon={Mail} tooltip="Email cannot be changed" />
              <div className="flex gap-2">
                <div
                  className="flex h-[52px] items-center justify-center rounded-xl px-3 text-sm font-semibold"
                  style={{ background: "var(--secondary)", border: "1.5px solid var(--input-border)", color: "var(--foreground)" }}
                >
                  +91
                </div>
                <div className="flex-1">
                  <FloatInput label="Phone Number" value={phone} onChange={(v) => setPhone(v.replace(/\D/g, ""))} icon={Phone} error={profileErrors.phone} />
                </div>
              </div>
              <FloatInput label="Company Name" value={company} onChange={setCompany} icon={Building2} />
            </div>
            <div className="mt-4">
              <FloatInput label="Company Address" value={address} onChange={setAddress} icon={MapPin} rows={2} />
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={saveProfile}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, var(--accent), var(--accent-dark))",
                  color: "var(--accent-foreground)",
                  boxShadow: "0 4px 16px var(--glow-accent)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                }}
              >
                <Save className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </SettingsSection>

          <SettingsSection icon={Calendar} title="Account Status" description="Your account information and history" color="var(--info)">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg" style={{ background: "var(--surface-card)" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--muted-foreground)" }}>
                  Account Created
                </p>
                <p className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                  <Calendar className="h-4 w-4" />
                  January 15, 2024
                </p>
              </div>
              <div className="p-3 rounded-lg" style={{ background: "var(--surface-card)" }}>
                <p className="text-xs font-semibold mb-1" style={{ color: "var(--muted-foreground)" }}>
                  Last Login
                </p>
                <p className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--foreground)" }}>
                  <Clock className="h-4 w-4" />
                  Today at 10:30 AM
                </p>
              </div>
            </div>
          </SettingsSection>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <div className="space-y-6">
          <SettingsSection icon={Lock} title="Change Password" description="Update your password regularly for security" color="var(--warning)">
            <div className="space-y-4">
              <div className="relative">
                <FloatInput
                  label="Current Password"
                  value={currentPass}
                  onChange={setCurrentPass}
                  type={showCurrent ? "text" : "password"}
                  icon={Lock}
                  error={passErrors.current}
                />
                <button
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3.5 top-4"
                  style={{ color: "var(--muted-foreground)" }}
                  type="button"
                >
                  {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div>
                <div className="relative">
                  <FloatInput
                    label="New Password"
                    value={newPass}
                    onChange={setNewPass}
                    type={showNew ? "text" : "password"}
                    icon={Shield}
                    error={passErrors.new}
                  />
                  <button
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3.5 top-4"
                    style={{ color: "var(--muted-foreground)" }}
                    type="button"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <PasswordStrengthMeter password={newPass} />
              </div>
              <div className="relative">
                <FloatInput
                  label="Confirm New Password"
                  value={confirmPass}
                  onChange={setConfirmPass}
                  type={showConfirm ? "text" : "password"}
                  icon={Shield}
                  error={passErrors.confirm}
                />
                <button
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-4"
                  style={{ color: "var(--muted-foreground)" }}
                  type="button"
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={updatePassword}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, var(--warning), var(--cta-dark))",
                  color: "#FFFFFF",
                  boxShadow: "0 4px 16px var(--glow-cta)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                }}
              >
                <Lock className="h-4 w-4" />
                Update Password
              </button>
            </div>
          </SettingsSection>

          <SettingsSection icon={Shield} title="Two-Factor Authentication" description="Add an extra layer of security to your account" color="var(--success)">
            <div className="flex items-center justify-between p-4 rounded-lg" style={{ background: "var(--surface-card)" }}>
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                  Two-Factor Authentication
                </p>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  Not enabled
                </p>
              </div>
              <button
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--glass-border)",
                  color: "var(--foreground)",
                }}
              >
                Enable 2FA
              </button>
            </div>
          </SettingsSection>

          <SettingsSection icon={Download} title="Download Your Data" description="Export all your account data" color="var(--info)">
            <p className="text-sm mb-4" style={{ color: "var(--muted-foreground)" }}>
              Download a copy of all your personal data in a portable format. This includes your profile, orders, and documents.
            </p>
            <button
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                color: "var(--foreground)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--surface-card)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "var(--glass-bg)";
              }}
            >
              <Download className="h-4 w-4" />
              Export Data
            </button>
          </SettingsSection>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <div className="space-y-6">
          <SettingsSection icon={Bell} title="Notification Channels" description="Choose how you want to receive updates" color="var(--success)">
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              <ToggleSwitch label="WhatsApp Notifications" icon={MessageCircle} enabled={whatsapp} onToggle={() => setWhatsapp(!whatsapp)} />
              <ToggleSwitch label="Email Notifications" icon={Mail} enabled={emailNotif} onToggle={() => setEmailNotif(!emailNotif)} />
              <ToggleSwitch label="SMS Notifications" icon={Phone} enabled={sms} onToggle={() => setSms(!sms)} />
            </div>
          </SettingsSection>

          <SettingsSection icon={Package} title="Notification Types" description="Select which updates you want to receive" color="var(--accent)">
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              <ToggleSwitch label="Order Updates" description="Get notified when your orders change status" enabled={orderUpdates} onToggle={() => setOrderUpdates(!orderUpdates)} />
              <ToggleSwitch label="Promotional Offers" description="Receive exclusive deals and special offers" enabled={promos} onToggle={() => setPromos(!promos)} />
            </div>
          </SettingsSection>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === "preferences" && (
        <div className="space-y-6">
          <SettingsSection icon={Globe} title="Language & Region" description="Customize your language and timezone" color="var(--accent)">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold mb-2 block" style={{ color: "var(--foreground)" }}>
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg text-sm"
                  style={{
                    background: "var(--input)",
                    border: "1.5px solid var(--input-border)",
                    color: "var(--foreground)",
                  }}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="es">Spanish</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold mb-2 block" style={{ color: "var(--foreground)" }}>
                  Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg text-sm"
                  style={{
                    background: "var(--input)",
                    border: "1.5px solid var(--input-border)",
                    color: "var(--foreground)",
                  }}
                >
                  <option value="IST">IST (India Standard Time)</option>
                  <option value="UTC">UTC</option>
                  <option value="EST">EST (Eastern Standard Time)</option>
                </select>
              </div>
            </div>
          </SettingsSection>

          <SettingsSection icon={User} title="Display Preferences" description="Customize your interface appearance" color="var(--warning)">
            <ToggleSwitch label="Dark Mode" description="Use dark theme for reduced eye strain" enabled={darkMode} onToggle={() => setDarkMode(!darkMode)} />
          </SettingsSection>

          <SettingsSection icon={Shield} title="Privacy & Data" description="Control how your data is used" color="var(--info)">
            <ToggleSwitch
              label="Allow Analytics"
              description="Help us improve by sharing anonymous usage data"
              enabled={dataCollection}
              onToggle={() => setDataCollection(!dataCollection)}
            />
            <div className="mt-4 p-4 rounded-lg" style={{ background: "var(--surface-card)" }}>
              <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Your privacy is important to us. We never sell your data or share it with third parties without your consent.
              </p>
            </div>
          </SettingsSection>

          <SettingsSection icon={LogOut} title="Danger Zone" description="Irreversible actions" color="var(--error)">
            <button
              className="w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition-all text-center"
              style={{
                background: "rgba(220,38,38,0.1)",
                border: "1px solid var(--error)",
                color: "var(--error)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--error)";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(220,38,38,0.1)";
                e.currentTarget.style.color = "var(--error)";
              }}
            >
              <LogOut className="h-4 w-4 inline mr-2" />
              Delete Account
            </button>
            <p className="text-xs mt-2" style={{ color: "var(--muted-foreground)" }}>
              This action cannot be undone. Please be certain before proceeding.
            </p>
          </SettingsSection>
        </div>
      )}
    </div>
  );
}
