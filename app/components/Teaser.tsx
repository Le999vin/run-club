"use client";

export function Teaser() {
  return (
    <section
      style={{
        background: "#0A0A0A",
        padding: "8rem 2.5rem",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      {/* Section label */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "4rem",
        }}
      >
        <div style={{ width: "28px", height: "1px", background: "#3A3733" }} />
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#4A4844",
          }}
        >
          01 — What we are
        </span>
      </div>

      {/* Pull quote */}
      <h2
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "clamp(3rem, 7vw, 6.5rem)",
          lineHeight: 0.92,
          letterSpacing: "0.02em",
          color: "#F5F0E8",
          textTransform: "uppercase",
          maxWidth: "900px",
          marginBottom: "3rem",
        }}
      >
        Not a fitness app.
        <br />
        <span style={{ color: "#3A3733" }}>Not a brand.</span>
        <br />A movement.
      </h2>

      <p
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "1.05rem",
          lineHeight: 1.75,
          color: "#7A7269",
          maxWidth: "480px",
          marginLeft: "auto",
        }}
      >
        PACE brings together runners of every level in Geneva. Early mornings,
        honest pace groups, zero posturing. We believe the road has no room for
        ego — only breath, cadence, and community.
      </p>

      {/* Horizontal rule */}
      <div
        style={{
          marginTop: "6rem",
          height: "1px",
          background: "#2C2A27",
        }}
      />

      {/* Placeholder cards row */}
      <div
        style={{
          marginTop: "4rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1px",
          background: "#2C2A27",
        }}
      >
        {[
          {
            index: "01",
            title: "Weekly Runs",
            body: "Tuesday · Thursday · Saturday · Sunday. Rain or shine.",
          },
          {
            index: "02",
            title: "All Paces",
            body: "5 to 12 min/km. Everyone finishes. Everyone belongs.",
          },
          {
            index: "03",
            title: "Strava Club",
            body: "Track progress, challenge each other, celebrate PRs.",
          },
        ].map((card) => (
          <div
            key={card.index}
            style={{
              background: "#0A0A0A",
              padding: "2.5rem 2rem",
              cursor: "pointer",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "#141210")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "#0A0A0A")
            }
          >
            <span
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.55rem",
                letterSpacing: "0.2em",
                color: "#FF4757",
                textTransform: "uppercase",
                display: "block",
                marginBottom: "1.25rem",
              }}
            >
              {card.index}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-editorial)",
                fontSize: "2rem",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "#F5F0E8",
                marginBottom: "0.75rem",
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "0.85rem",
                lineHeight: 1.65,
                color: "#4A4844",
              }}
            >
              {card.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
