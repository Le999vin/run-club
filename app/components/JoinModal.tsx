"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { GrainOverlay } from "@/app/components/GrainOverlay";
import type { JoinFormData } from "@/lib/types";

// ─── CONTEXT ──────────────────────────────────────────────────────────────────

interface JoinModalContextValue {
  openModal: () => void;
  closeModal: () => void;
}

const JoinModalContext = createContext<JoinModalContextValue>({
  openModal: () => {},
  closeModal: () => {},
});

export function useJoinModal() {
  return useContext(JoinModalContext);
}

// ─── PROVIDER ─────────────────────────────────────────────────────────────────

export function JoinModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  return (
    <JoinModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <JoinModal open={open} onClose={closeModal} />
    </JoinModalContext.Provider>
  );
}

// ─── FORM STATE ───────────────────────────────────────────────────────────────

const DAYS = ["Tue", "Thu", "Sat", "Sun"];
const PACE_OPTIONS = [
  { value: "easy" as const, label: "Easy", sub: "< 6:30/km" },
  { value: "moderate" as const, label: "Moderate", sub: "5:30–6:30/km" },
  { value: "fast" as const, label: "Fast", sub: "< 5:30/km" },
  { value: "varies" as const, label: "It varies", sub: "depends on the day" },
];
const EXP_OPTIONS = [
  { value: "beginner" as const, label: "Just starting" },
  { value: "1-2y" as const, label: "1–2 yrs" },
  { value: "3-5y" as const, label: "3–5 yrs" },
  { value: "5y+" as const, label: "5+ yrs" },
];

const defaultForm: JoinFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  stravaUrl: "",
  pacePreference: "moderate",
  preferredDays: [],
  experienceLevel: "1-2y",
  message: "",
  consentMarketing: false,
};

// ─── MODAL ────────────────────────────────────────────────────────────────────

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
}

function JoinModal({ open, onClose }: JoinModalProps) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState<JoinFormData>(defaultForm);

  const set = (key: keyof JoinFormData, value: unknown) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleDay = (day: string) => {
    const days = form.preferredDays.includes(day)
      ? form.preferredDays.filter((d) => d !== day)
      : [...form.preferredDays, day];
    set("preferredDays", days);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setDone(false);
      setForm(defaultForm);
    }, 300);
  };

  const handleSubmit = () => {
    console.log("PACE Join Form:", form);
    setDone(true);
  };

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && handleClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            {/* Overlay */}
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: "fixed",
                  inset: 0,
                  background: "rgba(10,10,10,0.92)",
                  backdropFilter: "blur(8px)",
                  zIndex: 100,
                }}
              />
            </Dialog.Overlay>

            {/* Panel */}
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 101,
                  width: "540px",
                  maxWidth: "95vw",
                  maxHeight: "90vh",
                  overflowY: "auto",
                  background: "#141210",
                  border: "1px solid #2C2A27",
                  borderRadius: 0,
                  outline: "none",
                }}
              >
                <div style={{ position: "relative" }}>
                  <GrainOverlay opacity={0.03} />

                  <div style={{ position: "relative", zIndex: 2, padding: "2.5rem" }}>
                    {/* Header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "2rem",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono-custom)",
                            fontSize: "0.55rem",
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            color: "var(--color-dust)",
                            marginBottom: "0.5rem",
                          }}
                        >
                          Join PACE
                        </div>
                        <Dialog.Title
                          style={{
                            fontFamily: "var(--font-editorial)",
                            fontSize: "2rem",
                            letterSpacing: "0.04em",
                            color: "var(--color-chalk)",
                            margin: 0,
                          }}
                        >
                          {done ? "YOU'RE IN." : step === 1 ? "WHO ARE YOU?" : "HOW DO YOU RUN?"}
                        </Dialog.Title>
                      </div>

                      {/* Close */}
                      <button
                        onClick={handleClose}
                        style={{
                          background: "none",
                          border: "1px solid var(--color-hairline)",
                          cursor: "pointer",
                          padding: "0.35rem 0.6rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          color: "var(--color-dust)",
                          transition: "border-color 0.2s, color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget.style.borderColor = "var(--color-track)");
                          (e.currentTarget.style.color = "var(--color-lane)");
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget.style.borderColor = "var(--color-hairline)");
                          (e.currentTarget.style.color = "var(--color-dust)");
                        }}
                      >
                        <span style={{ fontFamily: "var(--font-mono-custom)", fontSize: "0.9rem", lineHeight: 1 }}>×</span>
                        <span style={{ fontFamily: "var(--font-mono-custom)", fontSize: "0.5rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>ESC</span>
                      </button>
                    </div>

                    {/* Step indicator */}
                    {!done && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
                          marginBottom: "2rem",
                        }}
                      >
                        {[1, 2].map((s) => (
                          <div
                            key={s}
                            style={{
                              width: "6px",
                              height: "6px",
                              borderRadius: "50%",
                              background: step >= s ? "var(--color-chalk)" : "var(--color-hairline)",
                              transition: "background 0.3s",
                            }}
                          />
                        ))}
                        <span
                          style={{
                            fontFamily: "var(--font-mono-custom)",
                            fontSize: "0.55rem",
                            letterSpacing: "0.15em",
                            color: "var(--color-dust)",
                            marginLeft: "0.25rem",
                          }}
                        >
                          0{step} / 02
                        </span>
                      </div>
                    )}

                    {/* Form steps */}
                    <AnimatePresence mode="wait">
                      {done ? (
                        <SuccessState key="success" onClose={handleClose} />
                      ) : step === 1 ? (
                        <Step1
                          key="step1"
                          form={form}
                          set={set}
                          onNext={() => setStep(2)}
                        />
                      ) : (
                        <Step2
                          key="step2"
                          form={form}
                          set={set}
                          toggleDay={toggleDay}
                          onBack={() => setStep(1)}
                          onSubmit={handleSubmit}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

// ─── STEP 1 ───────────────────────────────────────────────────────────────────

function Step1({
  form,
  set,
  onNext,
}: {
  form: JoinFormData;
  set: (k: keyof JoinFormData, v: unknown) => void;
  onNext: () => void;
}) {
  const canProceed = form.firstName.trim() && form.lastName.trim() && form.email.trim();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <FieldGroup label="First name" required>
          <Input
            value={form.firstName}
            onChange={(v) => set("firstName", v)}
            placeholder="Marc"
          />
        </FieldGroup>
        <FieldGroup label="Last name" required>
          <Input
            value={form.lastName}
            onChange={(v) => set("lastName", v)}
            placeholder="Dubois"
          />
        </FieldGroup>
      </div>
      <FieldGroup label="Email" required style={{ marginBottom: "1rem" }}>
        <Input
          type="email"
          value={form.email}
          onChange={(v) => set("email", v)}
          placeholder="marc@example.com"
        />
      </FieldGroup>
      <FieldGroup label="Phone" style={{ marginBottom: "1rem" }}>
        <Input
          type="tel"
          value={form.phone ?? ""}
          onChange={(v) => set("phone", v)}
          placeholder="+41 79 000 00 00"
        />
      </FieldGroup>
      <FieldGroup label="Strava profile URL" style={{ marginBottom: "2rem" }}>
        <Input
          value={form.stravaUrl ?? ""}
          onChange={(v) => set("stravaUrl", v)}
          placeholder="https://www.strava.com/athletes/…"
        />
      </FieldGroup>

      <button
        className="btn-signal"
        onClick={onNext}
        disabled={!canProceed}
        style={{
          width: "100%",
          opacity: canProceed ? 1 : 0.4,
          cursor: canProceed ? "pointer" : "not-allowed",
        }}
      >
        Continue →
      </button>
    </motion.div>
  );
}

// ─── STEP 2 ───────────────────────────────────────────────────────────────────

function Step2({
  form,
  set,
  toggleDay,
  onBack,
  onSubmit,
}: {
  form: JoinFormData;
  set: (k: keyof JoinFormData, v: unknown) => void;
  toggleDay: (d: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {/* Pace preference */}
      <FieldGroup label="Pace preference" required style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.5rem" }}>
          {PACE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => set("pacePreference", opt.value)}
              style={{
                background: form.pacePreference === opt.value ? "var(--color-signal)" : "transparent",
                border: `1px solid ${form.pacePreference === opt.value ? "var(--color-signal)" : "var(--color-hairline)"}`,
                cursor: "pointer",
                padding: "0.75rem 1rem",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              <div style={{ fontFamily: "var(--font-grotesk)", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-chalk)", letterSpacing: "0.05em" }}>{opt.label}</div>
              <div style={{ fontFamily: "var(--font-mono-custom)", fontSize: "0.5rem", letterSpacing: "0.12em", color: form.pacePreference === opt.value ? "rgba(245,240,232,0.7)" : "var(--color-dust)", marginTop: "0.15rem" }}>{opt.sub}</div>
            </button>
          ))}
        </div>
      </FieldGroup>

      {/* Preferred days */}
      <FieldGroup label="Preferred days" style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
          {DAYS.map((day) => {
            const active = form.preferredDays.includes(day);
            return (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                style={{
                  flex: 1,
                  background: active ? "var(--color-chalk)" : "transparent",
                  border: `1px solid ${active ? "var(--color-chalk)" : "var(--color-hairline)"}`,
                  cursor: "pointer",
                  padding: "0.6rem 0.25rem",
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: active ? "var(--color-void)" : "var(--color-dust)",
                  transition: "all 0.15s",
                }}
              >
                {day}
              </button>
            );
          })}
        </div>
      </FieldGroup>

      {/* Experience */}
      <FieldGroup label="Running experience" required style={{ marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", gap: 0, marginTop: "0.5rem", border: "1px solid var(--color-hairline)" }}>
          {EXP_OPTIONS.map((opt) => {
            const active = form.experienceLevel === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => set("experienceLevel", opt.value)}
                style={{
                  flex: 1,
                  background: active ? "var(--color-chalk)" : "transparent",
                  border: "none",
                  borderRight: "1px solid var(--color-hairline)",
                  cursor: "pointer",
                  padding: "0.6rem 0.25rem",
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.5rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: active ? "var(--color-void)" : "var(--color-dust)",
                  transition: "all 0.15s",
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </FieldGroup>

      {/* Message */}
      <FieldGroup label="Anything else?" style={{ marginBottom: "1.5rem" }}>
        <textarea
          value={form.message ?? ""}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Tell us how you found PACE or what you're looking forward to…"
          rows={3}
          style={{
            width: "100%",
            background: "var(--color-asphalt)",
            border: "1px solid var(--color-hairline)",
            color: "var(--color-chalk)",
            fontFamily: "var(--font-grotesk)",
            fontSize: "0.8rem",
            padding: "0.75rem 1rem",
            resize: "vertical",
            outline: "none",
            boxSizing: "border-box",
            marginTop: "0.5rem",
          }}
        />
      </FieldGroup>

      {/* Consent */}
      <label
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "0.75rem",
          cursor: "pointer",
          marginBottom: "2rem",
        }}
      >
        <input
          type="checkbox"
          checked={form.consentMarketing}
          onChange={(e) => set("consentMarketing", e.target.checked)}
          style={{ marginTop: "2px", accentColor: "var(--color-signal)", flexShrink: 0 }}
        />
        <span
          style={{
            fontFamily: "var(--font-grotesk)",
            fontSize: "0.7rem",
            color: "var(--color-dust)",
            lineHeight: 1.5,
          }}
        >
          I agree to receive updates from PACE Running Club. No spam, just run schedules and events.
        </span>
      </label>

      {/* Actions */}
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button
          className="btn-ghost"
          onClick={onBack}
          style={{ flex: "0 0 auto" }}
        >
          ← Back
        </button>
        <button
          className="btn-signal"
          onClick={onSubmit}
          disabled={!form.consentMarketing}
          style={{
            flex: 1,
            opacity: form.consentMarketing ? 1 : 0.4,
            cursor: form.consentMarketing ? "pointer" : "not-allowed",
          }}
        >
          Join the Club
        </button>
      </div>
    </motion.div>
  );
}

// ─── SUCCESS STATE ────────────────────────────────────────────────────────────

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{ textAlign: "center", padding: "1rem 0 0.5rem" }}
    >
      {/* Animated checkmark */}
      <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "center" }}>
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <circle
            cx="28"
            cy="28"
            r="26"
            stroke="var(--color-volt)"
            strokeWidth="1.5"
            opacity={0.3}
          />
          <motion.path
            d="M16 28 L24 36 L40 20"
            stroke="var(--color-volt)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          />
        </svg>
      </div>

      <h2
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "2rem",
          letterSpacing: "0.04em",
          color: "var(--color-chalk)",
          marginBottom: "0.75rem",
        }}
      >
        WE&apos;LL BE IN TOUCH.
      </h2>
      <p
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "0.85rem",
          color: "var(--color-dust)",
          lineHeight: 1.6,
          marginBottom: "2rem",
        }}
      >
        See you on the road.
        <br />
        In the meantime, follow along on Strava.
      </p>

      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
        <a
          href="https://www.strava.com/clubs"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
          style={{ fontSize: "0.65rem" }}
        >
          Join on Strava ↗
        </a>
        <button className="btn-signal" onClick={onClose} style={{ fontSize: "0.65rem" }}>
          Done
        </button>
      </div>
    </motion.div>
  );
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function FieldGroup({
  label,
  required,
  children,
  style,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ flex: 1, ...style }}>
      <label
        style={{
          display: "block",
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.55rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--color-dust)",
          marginBottom: "0.4rem",
        }}
      >
        {label}
        {required && <span style={{ color: "var(--color-signal)", marginLeft: "0.2rem" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%",
        background: "var(--color-asphalt)",
        border: "1px solid var(--color-hairline)",
        color: "var(--color-chalk)",
        fontFamily: "var(--font-grotesk)",
        fontSize: "0.8rem",
        padding: "0.65rem 0.875rem",
        outline: "none",
        boxSizing: "border-box",
        transition: "border-color 0.2s",
      }}
      onFocus={(e) => (e.target.style.borderColor = "var(--color-track)")}
      onBlur={(e) => (e.target.style.borderColor = "var(--color-hairline)")}
    />
  );
}
