"use client";

import { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GrainOverlay } from "@/app/components/GrainOverlay";
import { SectionLabel } from "@/app/components/SectionLabel";
import { useLenis } from "@/app/components/SmoothScroll";
import { MEMBERS, COMMUNITY_STATS } from "@/lib/data/members";

gsap.registerPlugin(ScrollTrigger);

// Dynamic import for Three.js — SSR disabled
const ParticleScene = dynamic(
  () => import("@/app/components/ParticleScene"),
  { ssr: false }
);

// ─── ABOUT HERO ───────────────────────────────────────────────────────────────

function AboutHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        marginTop: "-64px",
        background: "var(--color-void)",
      }}
    >
      <GrainOverlay opacity={0.05} />

      {/* Background gradient */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,71,87,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        style={{ y, opacity, position: "relative", zIndex: 2, textAlign: "center", padding: "0 2.5rem" }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--color-dust)",
            marginBottom: "2rem",
          }}
        >
          03 — About
        </div>

        <h1
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            letterSpacing: "0.02em",
            color: "var(--color-chalk)",
            lineHeight: 0.9,
            margin: 0,
          }}
        >
          WE DON&apos;T{" "}
          <span style={{ color: "var(--color-signal)" }}>JOG.</span>
          <br />
          WE RUN.
        </h1>

        {/* GPS coordinates */}
        <div
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            color: "var(--color-dust)",
            marginTop: "2.5rem",
          }}
        >
          46°12&apos;N 6°09&apos;E · Geneva, Switzerland
        </div>
      </motion.div>

      {/* Scroll hint */}
      <div
        className="scroll-indicator"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.5rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-dust)",
        }}
      >
        Scroll ↓
      </div>
    </section>
  );
}

// ─── MANIFESTO BLOCK ──────────────────────────────────────────────────────────

const MANIFESTO_LINES = [
  "01 — No spectators. Only runners.",
  "02 — Every pace is the right pace.",
  "03 — We finish together. Always.",
  "04 — The road doesn't care about your excuses.",
  "05 — Pain is temporary. The run is permanent.",
  "06 — Geneva is our track.",
];

const PULL_QUOTE =
  "We didn't build a running club. We built a reason to get out of bed at 06:30 on a Tuesday.";

function ManifestoBlock() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLDivElement | null)[]>([]);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    // Sync Lenis with GSAP ScrollTrigger
    const handleScroll = ScrollTrigger.update.bind(ScrollTrigger);
    lenis.on("scroll", handleScroll);
    gsap.ticker.lagSmoothing(0);

    // Animate each line
    const tweens = linesRef.current.map((line) => {
      if (!line) return null;
      return gsap.fromTo(
        line,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      lenis.off("scroll", handleScroll);
      tweens.forEach((t) => t?.scrollTrigger?.kill());
    };
  }, [lenis]);

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: "8rem 2.5rem",
        background: "var(--color-void)",
        borderTop: "1px solid var(--color-hairline)",
        overflow: "hidden",
      }}
    >
      {/* Particle scene behind */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.4 }}>
        <ParticleScene />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1440px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "6rem",
          alignItems: "start",
        }}
      >
        {/* Left: manifesto lines */}
        <div>
          <SectionLabel index="01" label="The manifesto" />
          <div style={{ marginTop: "3rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {MANIFESTO_LINES.map((line, i) => (
              <div
                key={i}
                ref={(el) => { linesRef.current[i] = el; }}
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "clamp(1rem, 1.5vw, 1.25rem)",
                  fontWeight: 500,
                  color: "var(--color-chalk)",
                  lineHeight: 1.4,
                  clipPath: "inset(0 100% 0 0)",
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Right: pull quote */}
        <div style={{ paddingTop: "4rem" }}>
          <blockquote
            style={{
              fontFamily: "var(--font-editorial)",
              fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              letterSpacing: "0.02em",
              color: "var(--color-chalk)",
              lineHeight: 1.2,
              margin: 0,
              borderLeft: "3px solid var(--color-signal)",
              paddingLeft: "2rem",
            }}
          >
            &ldquo;{PULL_QUOTE}&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}

// ─── VALUES GRID ──────────────────────────────────────────────────────────────

const VALUES = [
  {
    num: "01",
    name: "Consistency",
    desc: "We show up. Same time, same place, every week. No cancellations. No excuses. The run happens regardless.",
  },
  {
    num: "02",
    name: "Inclusivity",
    desc: "Six-minute pace or twelve — if you're running, you belong here. PACE isn't about speed. It's about commitment.",
  },
  {
    num: "03",
    name: "Community",
    desc: "The best conversations happen after kilometre 12. We train together, suffer together, and celebrate every finish together.",
  },
];

function ValuesGrid() {
  return (
    <section
      style={{
        padding: "6rem 2.5rem",
        background: "var(--color-onyx)",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        <SectionLabel index="02" label="What we stand for" />
        <div
          style={{
            marginTop: "3rem",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "var(--color-hairline)",
          }}
        >
          {VALUES.map((val) => (
            <ValueCard key={val.num} {...val} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueCard({ num, name, desc }: { num: string; name: string; desc: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{
        background: hovered ? "#1E1C19" : "#141210",
      }}
      transition={{ duration: 0.2 }}
      style={{
        padding: "3rem 2.5rem",
        borderLeft: hovered ? "4px solid var(--color-volt)" : "4px solid transparent",
        transition: "border-color 0.2s",
        cursor: "default",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "4rem",
          letterSpacing: "0.04em",
          color: "var(--color-track)",
          lineHeight: 1,
          marginBottom: "1rem",
        }}
      >
        {num}
      </div>
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "1.5rem",
          letterSpacing: "0.06em",
          color: "var(--color-chalk)",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        {name}
      </div>
      <p
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "0.85rem",
          lineHeight: 1.7,
          color: "var(--color-dust)",
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}

// ─── FOUNDERS SECTION ─────────────────────────────────────────────────────────

function FoundersSection() {
  const founders = MEMBERS.filter((m) => m.role === "founder");

  return (
    <section
      style={{
        padding: "6rem 2.5rem",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        <SectionLabel index="03" label="The founders" />
        <div
          style={{
            marginTop: "3rem",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2rem",
          }}
        >
          {founders.map((founder) => (
            <FounderCard key={founder.id} founder={founder} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FounderCard({ founder }: { founder: (typeof MEMBERS)[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div style={{ position: "relative" }}>
      {/* Portrait container */}
      <div
        ref={ref}
        style={{
          position: "relative",
          aspectRatio: "3/4",
          overflow: "hidden",
          background: "var(--color-soot)",
          marginBottom: "1.5rem",
        }}
      >
        <motion.div
          style={{ y, height: "130%", width: "100%", position: "absolute", top: "-15%" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, var(--color-asphalt) 0%, var(--color-soot) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-editorial)",
                fontSize: "6rem",
                letterSpacing: "0.04em",
                color: "var(--color-track)",
              }}
            >
              {founder.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
        </motion.div>
        <GrainOverlay opacity={0.06} />
      </div>

      {/* Info */}
      <div
        style={{
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.5rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-volt)",
          marginBottom: "0.35rem",
        }}
      >
        Founder
      </div>
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "1.75rem",
          letterSpacing: "0.04em",
          color: "var(--color-chalk)",
          marginBottom: "0.75rem",
        }}
      >
        {founder.name}
      </div>
      {founder.bio && (
        <p
          style={{
            fontFamily: "var(--font-grotesk)",
            fontSize: "0.8rem",
            lineHeight: 1.7,
            color: "var(--color-dust)",
          }}
        >
          {founder.bio}
        </p>
      )}
    </div>
  );
}

// ─── STATS BAR ────────────────────────────────────────────────────────────────

function useCountUp(target: number, inView: boolean, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return count;
}

function StatCounter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useCountUp(target, inView);

  return (
    <div ref={ref} style={{ textAlign: "center", padding: "3rem 2rem" }}>
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "clamp(2.5rem, 5vw, 4rem)",
          letterSpacing: "0.04em",
          color: "var(--color-chalk)",
          lineHeight: 1,
          marginBottom: "0.5rem",
        }}
      >
        {count.toLocaleString()}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.6rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-dust)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function StatsBar() {
  return (
    <section
      style={{
        background: "var(--color-soot)",
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1px",
          background: "var(--color-hairline)",
        }}
      >
        <StatCounter target={COMMUNITY_STATS.totalMembers} suffix="+" label="Members" />
        <StatCounter target={COMMUNITY_STATS.totalKmLogged} suffix="+" label="KM Logged" />
        <StatCounter target={COMMUNITY_STATS.weeklyRuns} suffix="×" label="Weekly Runs" />
        <StatCounter target={parseInt(COMMUNITY_STATS.activeSince)} suffix="" label="Founded" />
      </div>
    </section>
  );
}

// ─── TIMELINE ─────────────────────────────────────────────────────────────────

const TIMELINE = [
  {
    date: "Jan 2024",
    title: "The Idea",
    desc: "Sophie and Marc run the lake loop together for the hundredth time. They decide Geneva needs a proper running community.",
  },
  {
    date: "Mar 2024",
    title: "First Run",
    desc: "Seven people show up at Jet d'Eau at 08:00. Three are friends of friends. Two are strangers from Instagram. All seven come back the following Saturday.",
  },
  {
    date: "Jun 2024",
    title: "50 Members",
    desc: "Luca joins as head of interval sessions. The Tuesday tempo becomes the most feared — and most anticipated — morning of the week.",
  },
  {
    date: "Oct 2024",
    title: "First Race",
    desc: "PACE enters a relay team at the Geneva Half-Marathon. We finish 4th in our category. The medal lives in the Bains des Pâquis café.",
  },
  {
    date: "Jan 2025",
    title: "100 Members",
    desc: "The waitlist opens. The kit launches. The Strava club crosses 5 000 km logged. The run continues.",
  },
];

function TimelineItem({ item }: { item: { date: string; title: string; desc: string } }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(itemRef, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Dot */}
      <div
        style={{
          position: "absolute",
          left: "-4px",
          width: "9px",
          height: "9px",
          borderRadius: "50%",
          background: "var(--color-signal)",
          border: "2px solid var(--color-void)",
        }}
      />
      <div
        style={{
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.55rem",
          letterSpacing: "0.15em",
          color: "var(--color-signal)",
          marginBottom: "0.4rem",
        }}
      >
        {item.date}
      </div>
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "1.5rem",
          letterSpacing: "0.04em",
          color: "var(--color-chalk)",
          marginBottom: "0.5rem",
        }}
      >
        {item.title}
      </div>
      <p
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "0.85rem",
          lineHeight: 1.7,
          color: "var(--color-dust)",
        }}
      >
        {item.desc}
      </p>
    </motion.div>
  );
}

function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 30%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "6rem 2.5rem",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <SectionLabel index="04" label="The story" />

        <div style={{ marginTop: "3rem", position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "0",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "var(--color-hairline)",
            }}
          >
            <motion.div
              style={{
                width: "1px",
                height: "100%",
                background: "var(--color-signal)",
                scaleY,
                transformOrigin: "top",
              }}
            />
          </div>

          {/* Items */}
          <div
            style={{
              paddingLeft: "2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "3rem",
            }}
          >
            {TIMELINE.map((item, i) => (
              <TimelineItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div style={{ marginTop: "-64px" }}>
      <AboutHero />
      <ManifestoBlock />
      <ValuesGrid />
      <FoundersSection />
      <StatsBar />
      <Timeline />
    </div>
  );
}
