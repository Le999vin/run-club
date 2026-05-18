"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useJoinModal } from "@/app/components/JoinModal";

const NAV_LINKS = [
  { label: "Runs", href: "/runs" },
  { label: "About", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Shop", href: "/shop" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openModal } = useJoinModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`nav-glass fixed top-0 left-0 right-0 z-50 ${scrolled ? "scrolled" : ""}`}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "0 2rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Wordmark */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.75rem",
            letterSpacing: "0.08em",
            color: "#F5F0E8",
            textDecoration: "none",
            lineHeight: 1,
          }}
        >
          PACE
        </Link>

        {/* Desktop links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  position: "relative",
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: isActive ? "#F5F0E8" : "#7A7269",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  paddingBottom: "4px",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.currentTarget.style.color = "#F5F0E8");
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.currentTarget.style.color = "#7A7269");
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "4px",
                      height: "2px",
                      background: "#FF4757",
                      display: "block",
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            className="btn-signal"
            style={{ fontSize: "0.65rem" }}
            onClick={openModal}
          >
            Join the Club
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px",
              display: "none",
            }}
            className="show-mobile"
            aria-label="Toggle menu"
          >
            <div
              style={{
                width: "22px",
                height: "1px",
                background: "#F5F0E8",
                marginBottom: "6px",
                transition: "transform 0.3s ease",
                transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <div
              style={{
                width: "22px",
                height: "1px",
                background: "#F5F0E8",
                transition: "opacity 0.3s ease",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <div
              style={{
                width: "22px",
                height: "1px",
                background: "#F5F0E8",
                marginTop: "6px",
                transition: "transform 0.3s ease",
                transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(10,10,10,0.97)",
            borderTop: "1px solid #2C2A27",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-grotesk)",
                fontSize: "0.85rem",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: pathname === link.href ? "#F5F0E8" : "#D4CFC7",
                textDecoration: "none",
              }}
            >
              {link.label}
            </Link>
          ))}
          <button
            className="btn-signal"
            style={{ fontSize: "0.7rem", marginTop: "0.5rem" }}
            onClick={() => { setMenuOpen(false); openModal(); }}
          >
            Join the Club
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
