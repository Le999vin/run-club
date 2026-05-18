"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { PageHero } from "@/app/components/PageHero";
import { SectionLabel } from "@/app/components/SectionLabel";
import { GrainOverlay } from "@/app/components/GrainOverlay";
import { useJoinModal } from "@/app/components/JoinModal";
import { MEMBERS, COMMUNITY_STATS } from "@/lib/data/members";
import type { MemberRole } from "@/lib/types";

// ─── COMMUNITY STATS ──────────────────────────────────────────────────────────

function CommunityStatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const stats = [
    { value: `${COMMUNITY_STATS.totalMembers}+`, label: "Members" },
    { value: `${COMMUNITY_STATS.totalKmLogged.toLocaleString()}+`, label: "KM Logged" },
    { value: `${COMMUNITY_STATS.weeklyRuns}×`, label: "Weekly Runs" },
    { value: COMMUNITY_STATS.activeSince, label: "Est." },
  ];

  return (
    <section
      style={{
        padding: "4rem 2.5rem",
        borderBottom: "1px solid var(--color-hairline)",
      }}
    >
      <div
        ref={ref}
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "1px",
          background: "var(--color-hairline)",
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "var(--color-void)",
              padding: "3rem 2rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-editorial)",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                letterSpacing: "0.04em",
                color: "var(--color-volt)",
                lineHeight: 1,
                marginBottom: "0.5rem",
              }}
            >
              {stat.value}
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
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── FEATURED MEMBERS ─────────────────────────────────────────────────────────

const ROLE_LABEL: Record<MemberRole, string> = {
  founder: "Founder",
  pacer: "Pacer",
  member: "Member",
  volunteer: "Volunteer",
};

function FeaturedMembers() {
  const featured = MEMBERS.filter((m) => m.featured);

  return (
    <section
      style={{
        padding: "4rem 2.5rem",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      <SectionLabel index="01" label="The founders & pacers" />
      <div
        style={{
          marginTop: "2.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
        }}
      >
        {featured.map((member) => (
          <FeaturedCard key={member.id} member={typeof member === "object" ? member : member} />
        ))}
      </div>
    </section>
  );
}

function FeaturedCard({ member }: { member: (typeof MEMBERS)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        aspectRatio: "3/4",
        overflow: "hidden",
        background: "var(--color-soot)",
        cursor: "default",
      }}
    >
      {/* Avatar placeholder (gradient fill when no image) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, var(--color-asphalt) 0%, var(--color-soot) 100%)`,
        }}
      />

      {/* Initials */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-editorial)",
          fontSize: "5rem",
          letterSpacing: "0.04em",
          color: "var(--color-track)",
          zIndex: 1,
        }}
      >
        {member.name.split(" ").map((n) => n[0]).join("")}
      </div>

      <GrainOverlay opacity={0.06} />

      {/* Gradient overlay */}
      <motion.div
        animate={{ opacity: hovered ? 0.85 : 0.65 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0.5) 50%, transparent 100%)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "1.5rem",
          zIndex: 3,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.5rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--color-volt)",
            marginBottom: "0.4rem",
          }}
        >
          {ROLE_LABEL[member.role]}
        </div>
        <div
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "1.75rem",
            letterSpacing: "0.04em",
            color: "var(--color-chalk)",
            lineHeight: 1.05,
            marginBottom: "0.5rem",
          }}
        >
          {member.name}
        </div>
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.25 }}
        >
          {member.stravaUrl && (
            <a
              href={member.stravaUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.5rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#FC4C02",
                textDecoration: "none",
              }}
            >
              Strava ↗
            </a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── FILTER BAR + MEMBERS GRID ────────────────────────────────────────────────

const FILTER_OPTIONS: { value: MemberRole | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "founder", label: "Founders" },
  { value: "pacer", label: "Pacers" },
  { value: "member", label: "Members" },
  { value: "volunteer", label: "Volunteers" },
];

function MembersGrid() {
  const [filter, setFilter] = useState<MemberRole | "all">("all");

  const filtered =
    filter === "all" ? MEMBERS : MEMBERS.filter((m) => m.role === filter);

  return (
    <section
      style={{
        padding: "0 2.5rem 4rem",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      <SectionLabel index="02" label="The full pack" />

      {/* Filter bar */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          marginTop: "1.5rem",
          marginBottom: "2.5rem",
          flexWrap: "wrap",
        }}
      >
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={filter === opt.value ? "filter-tab active" : "filter-tab"}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1px",
          background: "var(--color-hairline)",
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((member) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              style={{
                background: "var(--color-void)",
                padding: "1.75rem 1.5rem",
              }}
            >
              {/* Avatar circle */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: "var(--color-soot)",
                  border: "1px solid var(--color-track)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-editorial)",
                  fontSize: "1rem",
                  color: "var(--color-dust)",
                  marginBottom: "1rem",
                  letterSpacing: "0.04em",
                }}
              >
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>

              <div
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: "var(--color-chalk)",
                  marginBottom: "0.25rem",
                }}
              >
                {member.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.5rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color:
                    member.role === "founder"
                      ? "var(--color-volt)"
                      : member.role === "pacer"
                      ? "var(--color-signal)"
                      : "var(--color-dust)",
                  marginBottom: "0.75rem",
                }}
              >
                {ROLE_LABEL[member.role]}
              </div>

              {member.stats && (
                <div
                  style={{
                    display: "flex",
                    gap: "1.5rem",
                    fontFamily: "var(--font-mono-custom)",
                    fontSize: "0.5rem",
                    letterSpacing: "0.1em",
                    color: "var(--color-muted)",
                  }}
                >
                  <span>{member.stats.totalKm}km</span>
                  <span>{member.stats.runsCompleted} runs</span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

// ─── STRAVA CLUB BANNER ───────────────────────────────────────────────────────

function StravaClubBanner() {
  return (
    <section
      style={{
        padding: "3rem 2.5rem",
        background: "var(--color-onyx)",
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1.5rem",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "1rem",
          color: "var(--color-lane)",
        }}
      >
        Join{" "}
        <span style={{ color: "var(--color-chalk)", fontWeight: 600 }}>
          {COMMUNITY_STATS.totalMembers}+ runners
        </span>{" "}
        on Strava
      </div>
      <a
        href={COMMUNITY_STATS.stravaClubUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: "#FC4C02",
          color: "#fff",
          border: "none",
          padding: "0.625rem 1.5rem",
          fontSize: "0.7rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          textDecoration: "none",
          cursor: "pointer",
          display: "inline-block",
          fontFamily: "var(--font-grotesk)",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#e04302")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#FC4C02")}
      >
        View Club on Strava ↗
      </a>
    </section>
  );
}

// ─── JOIN CTA ─────────────────────────────────────────────────────────────────

function JoinCTA() {
  const { openModal } = useJoinModal();
  return (
    <section
      style={{
        padding: "5rem 2.5rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-editorial)",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          letterSpacing: "0.04em",
          color: "var(--color-chalk)",
          marginBottom: "1.5rem",
          lineHeight: 1,
        }}
      >
        BECOME{" "}
        <span style={{ color: "var(--color-volt)" }}>PACK.</span>
      </div>
      <button
        className="btn-signal"
        onClick={openModal}
        style={{ fontSize: "0.75rem", padding: "0.875rem 2.5rem" }}
      >
        Join the Club
      </button>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function MembersPage() {
  return (
    <>
      <PageHero
        eyebrow="04 — The Pack"
        title="OUR PEOPLE"
        accentWord="PEOPLE"
        accentColor="volt"
      />
      <CommunityStatsSection />
      <FeaturedMembers />
      <MembersGrid />
      <StravaClubBanner />
      <JoinCTA />
    </>
  );
}
