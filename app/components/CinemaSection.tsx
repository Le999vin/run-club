"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function CinemaSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Frame edges: shrink insets → flush with viewport edges
  const insetV = useTransform(scrollYProgress, [0, 0.65], ["17%", "0%"]);
  const insetH = useTransform(scrollYProgress, [0, 0.65], ["20%", "0%"]);
  const radius  = useTransform(scrollYProgress, [0, 0.5],  ["6px", "0px"]);

  // Frame border fades as the frame expands
  const borderOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Letterbox bars: surge in mid-expansion, vanish at fullscreen
  const lbH = useTransform(
    scrollYProgress,
    [0, 0.2, 0.42, 0.65],
    ["0px", "48px", "48px", "0px"]
  );

  // Metadata label below frame
  const labelOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const labelY       = useTransform(scrollYProgress, [0, 0.18], [0, 14]);

  // Grain softens as frame goes fullscreen (matches hero grain)
  const grainOpacity = useTransform(scrollYProgress, [0, 0.65], [0.09, 0.04]);

  // Bottom cinematic gradient fades in once fullscreen
  const gradientOpacity = useTransform(scrollYProgress, [0.55, 0.9], [0, 1]);

  return (
    <div
      ref={containerRef}
      style={{ height: "280vh", background: "#0A0A0A" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100dvh",
          overflow: "hidden",
          background: "#0A0A0A",
        }}
      >

        {/* ── VIDEO FRAME ──────────────────────────────────────── */}
        <motion.div
          style={{
            position: "absolute",
            top:    insetV,
            bottom: insetV,
            left:   insetH,
            right:  insetH,
            borderRadius: radius,
            overflow: "hidden",
          }}
        >
          {/* Thin chalk border on the frame */}
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              borderRadius: radius,
              border: "1px solid rgba(245, 240, 232, 0.18)",
              opacity: borderOpacity,
              pointerEvents: "none",
            }}
          />

          {/* Letterbox — top */}
          <motion.div
            style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: lbH,
              background: "#000",
              zIndex: 6,
            }}
          />

          {/* Video */}
          <video
            src="/cinema.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />

          {/* Letterbox — bottom */}
          <motion.div
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0,
              height: lbH,
              background: "#000",
              zIndex: 6,
            }}
          />

          {/* Film grain */}
          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 7,
              opacity: grainOpacity,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "128px",
              pointerEvents: "none",
            }}
          />

          {/* REC indicator — top-left corner of frame */}
          <motion.div
            style={{
              position: "absolute",
              top: "1.25rem",
              left: "1.5rem",
              zIndex: 9,
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              opacity: borderOpacity,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#FF4757",
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.55rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#F5F0E8",
              }}
            >
              Pace Film
            </span>
          </motion.div>

          {/* Duration tag — bottom-right corner of frame */}
          <motion.div
            style={{
              position: "absolute",
              bottom: "1.25rem",
              right: "1.5rem",
              zIndex: 9,
              opacity: borderOpacity,
              pointerEvents: "none",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.55rem",
                letterSpacing: "0.15em",
                color: "#4A4844",
              }}
            >
              1080p · BM
            </span>
          </motion.div>

          {/* Bottom cinematic gradient (fades in at fullscreen) */}
          <motion.div
            style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0,
              height: "45%",
              zIndex: 8,
              opacity: gradientOpacity,
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(10,10,10,0.6) 70%, rgba(10,10,10,1) 100%)",
              pointerEvents: "none",
            }}
          />
        </motion.div>

        {/* ── LABEL BELOW FRAME ────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            bottom: "8%",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 20,
          }}
        >
          <motion.div
            style={{
              opacity: labelOpacity,
              y: labelY,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.6rem",
            }}
          >
            <div
              style={{
                width: 1,
                height: 28,
                background: "linear-gradient(to bottom, transparent, #2C2A27)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.55rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#4A4844",
              }}
            >
              Pace — Running Film · Geneva 2024
            </span>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
