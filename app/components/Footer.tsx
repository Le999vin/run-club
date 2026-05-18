"use client";

import Link from "next/link";

const NAV_LINKS = [
  { label: "Runs", href: "/runs" },
  { label: "About", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Shop", href: "/shop" },
];

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-void)",
        borderTop: "1px solid var(--color-hairline)",
        position: "relative",
      }}
    >
      {/* Main footer content */}
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "3rem 2.5rem 2rem",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Wordmark */}
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-editorial)",
              fontSize: "2.5rem",
              letterSpacing: "0.08em",
              color: "var(--color-hairline)",
              textDecoration: "none",
              lineHeight: 1,
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "var(--color-track)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "var(--color-hairline)")
            }
          >
            PACE
          </Link>

          {/* Nav links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--color-dust)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--color-lane)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--color-dust)")
                }
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.strava.com/clubs"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.6rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--color-dust)",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#FC4C02")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--color-dust)")
              }
            >
              Strava ↗
            </a>
          </nav>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--color-hairline)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono-custom)",
              fontSize: "0.55rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-muted)",
            }}
          >
            © 2024 PACE Running Club
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono-custom)",
              fontSize: "0.55rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-muted)",
            }}
          >
            Geneva · Est. 2024
          </span>
        </div>
      </div>

      {/* Volt accent bar */}
      <div
        style={{
          height: "2px",
          width: "100%",
          background: "var(--color-volt)",
        }}
      />
    </footer>
  );
}
