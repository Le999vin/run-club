"use client";

import { useEffect, useRef, useState } from "react";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onCanPlay = () => setLoaded(true);
    video.addEventListener("canplaythrough", onCanPlay);

    // Attempt autoplay
    video.play().catch(() => {
      // Autoplay blocked — still show
      setLoaded(true);
    });

    return () => video.removeEventListener("canplaythrough", onCanPlay);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        minHeight: "600px",
        overflow: "hidden",
        background: "#0A0A0A",
      }}
    >
      {/* ── VIDEO ─────────────────────────────────────────────── */}
      <video
        ref={videoRef}
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          opacity: loaded ? 1 : 0,
          transition: "opacity 1.2s ease",
        }}
      />

      {/* ── CINEMATIC OVERLAY ─────────────────────────────────── */}
      <div
        className="hero-video-overlay"
        style={{ position: "absolute", inset: 0, zIndex: 1 }}
      />

      {/* ── SIDE VIGNETTE ─────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to right, rgba(10,10,10,0.5) 0%, transparent 30%, transparent 70%, rgba(10,10,10,0.5) 100%)",
        }}
      />

      {/* ── GRAIN TEXTURE ─────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
          pointerEvents: "none",
        }}
      />

      {/* ── CONTENT ───────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 2.5rem 5rem",
          maxWidth: "1440px",
          margin: "0 auto",
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
        }}
      >
        {/* Eyebrow */}
        <div
          className="fade-up"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "1.25rem",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "1px",
              background: "#FF4757",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono-custom)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#FF4757",
            }}
          >
            Geneva, Switzerland · Est. 2024
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="fade-up fade-up-delay-1"
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "clamp(5rem, 14vw, 13rem)",
            lineHeight: 0.88,
            letterSpacing: "0.02em",
            color: "#F5F0E8",
            textTransform: "uppercase",
            marginBottom: "0",
          }}
        >
          WE
          <br />
          <span style={{ color: "#FF4757" }}>RUN</span>
          <br />
          TOGETHER
        </h1>

        {/* Bottom row */}
        <div
          className="fade-up fade-up-delay-2"
          style={{
            marginTop: "2.5rem",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          {/* Tagline */}
          <p
            style={{
              fontFamily: "var(--font-grotesk)",
              fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
              color: "#7A7269",
              maxWidth: "340px",
              lineHeight: 1.6,
              letterSpacing: "0.01em",
            }}
          >
            A club for those who move before the city wakes.
            <br />
            No ego. No excuses. Just kilometres.
          </p>

          {/* CTA cluster */}
          <div
            className="fade-up fade-up-delay-3"
            style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}
          >
            <button className="btn-signal">Join the Club</button>
            <button className="btn-ghost">Next Run →</button>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="fade-up fade-up-delay-4"
          style={{
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(58, 55, 51, 0.5)",
            display: "flex",
            gap: "3rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "4×", label: "Weekly runs" },
            { value: "120+", label: "Members" },
            { value: "5 000+", label: "km logged" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "var(--font-editorial)",
                  fontSize: "2rem",
                  color: "#C8FF3E",
                  lineHeight: 1,
                  letterSpacing: "0.04em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#4A4844",
                  marginTop: "0.3rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── SCROLL INDICATOR ──────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "2.5rem",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.55rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#4A4844",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          className="scroll-indicator"
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, #4A4844, transparent)",
          }}
        />
      </div>
    </section>
  );
}
