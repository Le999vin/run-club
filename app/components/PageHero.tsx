"use client";

import { GrainOverlay } from "@/app/components/GrainOverlay";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accentWord?: string;
  accentColor?: "signal" | "volt";
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  accentWord,
  accentColor = "signal",
}: PageHeroProps) {
  const accent = accentColor === "volt" ? "var(--color-volt)" : "var(--color-signal)";

  // Render title with optional accented word
  const renderTitle = () => {
    if (!accentWord) {
      return (
        <span style={{ color: "var(--color-chalk)" }}>{title}</span>
      );
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span style={{ color: accent }}>{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      style={{
        position: "relative",
        minHeight: "55vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        marginTop: "-64px",
        paddingTop: "120px",
        paddingBottom: "4rem",
        paddingLeft: "2.5rem",
        paddingRight: "2.5rem",
        background: "var(--color-void)",
        overflow: "hidden",
      }}
    >
      {/* Background gradient */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,71,87,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <GrainOverlay opacity={0.045} />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1440px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <div
          className="fade-up"
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--color-dust)",
            marginBottom: "1.25rem",
          }}
        >
          {eyebrow}
        </div>

        {/* Title */}
        <h1
          className="fade-up fade-up-delay-1"
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "clamp(4rem, 10vw, 9rem)",
            lineHeight: 0.92,
            letterSpacing: "0.02em",
            color: "var(--color-chalk)",
            margin: 0,
          }}
        >
          {renderTitle()}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            className="fade-up fade-up-delay-2"
            style={{
              fontFamily: "var(--font-grotesk)",
              fontSize: "0.95rem",
              lineHeight: 1.6,
              color: "var(--color-dust)",
              maxWidth: "480px",
              marginTop: "1.5rem",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom border */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: "var(--color-hairline)",
        }}
      />
    </section>
  );
}
