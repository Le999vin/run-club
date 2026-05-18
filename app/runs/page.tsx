"use client";

import { useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";
import { PageHero } from "@/app/components/PageHero";
import { SectionLabel } from "@/app/components/SectionLabel";
import { useJoinModal } from "@/app/components/JoinModal";
import { WEEKLY_RUNS, SPECIAL_EVENTS, TYPE_COLORS } from "@/lib/data/runs";
import { STRAVA_ACTIVITIES } from "@/lib/data/strava";
import type { RunEvent } from "@/lib/types";

// ─── TYPE BADGE ───────────────────────────────────────────────────────────────

function TypeBadge({ type }: { type: string }) {
  const color = TYPE_COLORS[type] ?? "#3A3733";
  return (
    <span
      style={{
        display: "inline-block",
        padding: "0.2rem 0.5rem",
        background: `${color}22`,
        border: `1px solid ${color}44`,
        color,
        fontFamily: "var(--font-mono-custom)",
        fontSize: "0.5rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
      }}
    >
      {type}
    </span>
  );
}

// ─── RUN CARD ─────────────────────────────────────────────────────────────────

function RunCard({
  run,
  isOpen,
  onToggle,
}: {
  run: RunEvent;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div layout style={{ borderBottom: "1px solid var(--color-hairline)" }}>
      {/* Card header */}
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          background: isOpen ? "var(--color-asphalt)" : "transparent",
          border: "none",
          cursor: "pointer",
          padding: "1.5rem 1.25rem",
          display: "grid",
          gridTemplateColumns: "80px 1fr auto auto",
          alignItems: "center",
          gap: "1.25rem",
          textAlign: "left",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => {
          if (!isOpen) (e.currentTarget.style.background = "var(--color-soot)");
        }}
        onMouseLeave={(e) => {
          if (!isOpen) (e.currentTarget.style.background = "transparent");
        }}
      >
        {/* Time */}
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "1.1rem",
            letterSpacing: "0.05em",
            color: "var(--color-chalk)",
            fontWeight: 500,
          }}
        >
          {run.time}
        </span>

        {/* Title + badge */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-editorial)",
              fontSize: "1.35rem",
              letterSpacing: "0.04em",
              color: "var(--color-chalk)",
              lineHeight: 1.1,
              marginBottom: "0.35rem",
            }}
          >
            {run.title}
          </div>
          <TypeBadge type={run.type} />
        </div>

        {/* Distance */}
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.7rem",
            letterSpacing: "0.1em",
            color: "var(--color-dust)",
          }}
        >
          {run.distanceKm}km
        </span>

        {/* Arrow */}
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.75rem",
            color: "var(--color-dust)",
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
            display: "inline-block",
          }}
        >
          →
        </span>
      </button>

      {/* Drawer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "1.5rem 1.25rem 2rem",
                background: "var(--color-asphalt)",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2rem",
              }}
            >
              {/* Left: description */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-grotesk)",
                    fontSize: "0.85rem",
                    lineHeight: 1.7,
                    color: "var(--color-lane)",
                    marginBottom: "1.5rem",
                  }}
                >
                  {run.description}
                </p>
                <a
                  href={`data:text/calendar;charset=utf8,BEGIN:VCALENDAR%0AVERSION:2.0%0ABEGIN:VEVENT%0ASUMMARY:PACE - ${run.title}%0ADESCRIPTION:${run.description}%0AEND:VEVENT%0AEND:VCALENDAR`}
                  download={`pace-${run.id}.ics`}
                  className="btn-ghost"
                  style={{ fontSize: "0.6rem", display: "inline-block", textDecoration: "none" }}
                >
                  Add to Calendar ↓
                </a>
              </div>

              {/* Right: details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <DetailRow label="Meeting point" value={run.meetingPoint} />
                <DetailRow label="Pace range" value={run.paceRange} />
                <DetailRow label="Duration" value={`~${run.estimatedDurationMin} min`} />
                <DetailRow
                  label="Difficulty"
                  value={run.difficulty.charAt(0).toUpperCase() + run.difficulty.slice(1)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.5rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--color-dust)",
          marginBottom: "0.2rem",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "0.8rem",
          color: "var(--color-chalk)",
        }}
      >
        {value}
      </div>
    </div>
  );
}

// ─── WEEK GRID ────────────────────────────────────────────────────────────────

function WeekGrid() {
  const [openId, setOpenId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const days = ["Tuesday", "Thursday", "Saturday", "Sunday"];

  return (
    <section
      style={{
        padding: "4rem 2.5rem",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      <SectionLabel index="01" label="Weekly schedule" />
      <div style={{ marginTop: "2.5rem" }}>
        {days.map((day) => {
          const run = WEEKLY_RUNS.find((r) => r.day === day);
          return (
            <div key={day} ref={ref}>
              {/* Day header */}
              <div
                style={{
                  padding: "0.75rem 1.25rem",
                  background: "var(--color-soot)",
                  borderBottom: "1px solid var(--color-hairline)",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-editorial)",
                    fontSize: "1rem",
                    letterSpacing: "0.1em",
                    color: run ? "var(--color-chalk)" : "var(--color-hairline)",
                    textTransform: "uppercase",
                  }}
                >
                  {day}
                </span>
                {!run && (
                  <span
                    style={{
                      fontFamily: "var(--font-mono-custom)",
                      fontSize: "0.5rem",
                      letterSpacing: "0.15em",
                      color: "var(--color-hairline)",
                    }}
                  >
                    Rest day
                  </span>
                )}
              </div>

              {run ? (
                <RunCard
                  run={run}
                  isOpen={openId === run.id}
                  onToggle={() => setOpenId(openId === run.id ? null : run.id)}
                />
              ) : (
                <div
                  style={{
                    padding: "2rem 1.25rem",
                    borderBottom: "1px solid var(--color-hairline)",
                    opacity: 0.3,
                    fontFamily: "var(--font-mono-custom)",
                    fontSize: "0.55rem",
                    letterSpacing: "0.15em",
                    color: "var(--color-dust)",
                  }}
                >
                  No scheduled run
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── SPECIAL EVENTS ───────────────────────────────────────────────────────────

function SpecialEvents() {
  const constraintsRef = useRef<HTMLDivElement>(null);

  return (
    <section
      style={{
        padding: "0 0 4rem",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <div
        style={{
          padding: "3rem 2.5rem 2rem",
          maxWidth: "1440px",
          margin: "0 auto",
        }}
      >
        <SectionLabel index="02" label="Special events" />
      </div>

      {/* Drag-scroll container */}
      <div
        ref={constraintsRef}
        style={{ overflow: "hidden", paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
      >
        <motion.div
          drag="x"
          dragConstraints={constraintsRef}
          dragElastic={0.1}
          style={{
            display: "flex",
            gap: "1.5rem",
            cursor: "grab",
            userSelect: "none",
            width: "fit-content",
          }}
          whileDrag={{ cursor: "grabbing" }}
        >
          {SPECIAL_EVENTS.map((event) => (
            <div
              key={event.id}
              style={{
                flexShrink: 0,
                width: "320px",
                background: "var(--color-onyx)",
                border: "1px solid var(--color-hairline)",
                padding: "2rem",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.15em",
                  color: "var(--color-signal)",
                  marginBottom: "0.75rem",
                }}
              >
                {new Date(event.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-editorial)",
                  fontSize: "1.5rem",
                  letterSpacing: "0.04em",
                  color: "var(--color-chalk)",
                  lineHeight: 1.1,
                  marginBottom: "0.75rem",
                }}
              >
                {event.title}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "0.75rem",
                  lineHeight: 1.6,
                  color: "var(--color-dust)",
                  marginBottom: "1.25rem",
                }}
              >
                {event.description.substring(0, 120)}…
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "1.5rem",
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.12em",
                  color: "var(--color-dust)",
                }}
              >
                <span>{event.distanceKm}km</span>
                <span>{event.time}</span>
                <span>{event.difficulty}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── STRAVA FEED ──────────────────────────────────────────────────────────────

function StravaFeed() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      style={{
        padding: "4rem 2.5rem",
        background: "var(--color-onyx)",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <SectionLabel index="03" label="Recent on Strava" />
          <a
            href="https://www.strava.com/clubs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ fontSize: "0.6rem", textDecoration: "none" }}
          >
            Join on Strava ↗
          </a>
        </div>

        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1px",
            background: "var(--color-hairline)",
          }}
        >
          {STRAVA_ACTIVITIES.map((activity, i) => (
            <motion.a
              key={activity.id}
              href={activity.activityUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: "var(--color-onyx)",
                padding: "1.5rem",
                textDecoration: "none",
                display: "block",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "var(--color-asphalt)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "var(--color-onyx)")
              }
            >
              <div
                style={{
                  fontFamily: "var(--font-grotesk)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--color-chalk)",
                  marginBottom: "0.25rem",
                }}
              >
                {activity.activityName}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.12em",
                  color: "var(--color-signal)",
                  marginBottom: "0.75rem",
                }}
              >
                {activity.athleteName}
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "1.5rem",
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.1em",
                  color: "var(--color-dust)",
                }}
              >
                <span>{activity.distanceKm}km</span>
                <span>{activity.pacePerKm}</span>
                <span>♥ {activity.kudosCount}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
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
        background: "var(--color-void)",
        borderTop: "1px solid var(--color-hairline)",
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
        READY TO{" "}
        <span style={{ color: "var(--color-signal)" }}>RUN?</span>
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

export default function RunsPage() {
  return (
    <>
      <PageHero
        eyebrow="02 — Weekly Schedule"
        title="THE RUNS"
        accentWord="RUNS"
        accentColor="signal"
        subtitle="Geneva's most consistent running crew. Rain, fog, or shine."
      />
      <WeekGrid />
      <SpecialEvents />
      <StravaFeed />
      <JoinCTA />
    </>
  );
}
