interface SectionLabelProps {
  index: string;
  label: string;
  accent?: "signal" | "volt";
}

export function SectionLabel({ index, label, accent = "signal" }: SectionLabelProps) {
  const accentColor = accent === "volt" ? "var(--color-volt)" : "var(--color-signal)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontFamily: "var(--font-mono-custom)",
        fontSize: "0.6rem",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
      }}
    >
      <span style={{ color: accentColor, fontWeight: 500 }}>{index}</span>
      <span style={{ color: "var(--color-dust)" }}>—</span>
      <span style={{ color: "var(--color-dust)" }}>{label}</span>
    </div>
  );
}
