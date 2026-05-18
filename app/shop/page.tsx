"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { PageHero } from "@/app/components/PageHero";
import { SectionLabel } from "@/app/components/SectionLabel";
import { GrainOverlay } from "@/app/components/GrainOverlay";
import { SHOP_ITEMS } from "@/lib/data/shop";
import type { ProductCategory } from "@/lib/types";

// ─── FEATURED PRODUCT ─────────────────────────────────────────────────────────

function FeaturedProduct() {
  const featured = SHOP_ITEMS.find((item) => item.isFeatured);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  if (!featured) return null;

  return (
    <section
      style={{
        borderBottom: "1px solid var(--color-hairline)",
        display: "grid",
        gridTemplateColumns: "60fr 40fr",
      }}
    >
      {/* Left: image */}
      <div
        ref={ref}
        style={{
          position: "relative",
          aspectRatio: "4/5",
          overflow: "hidden",
          background: "var(--color-soot)",
        }}
      >
        <motion.div style={{ y, height: "110%", width: "100%", position: "absolute", top: "-5%" }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, var(--color-asphalt) 0%, var(--color-soot) 60%, var(--color-hairline) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-editorial)",
                fontSize: "8rem",
                letterSpacing: "0.04em",
                color: "var(--color-track)",
                lineHeight: 1,
              }}
            >
              PACE
            </span>
          </div>
        </motion.div>
        <GrainOverlay opacity={0.05} />
        <div
          style={{
            position: "absolute",
            top: "1.5rem",
            left: "1.5rem",
            zIndex: 2,
            background: "var(--color-volt)",
            color: "var(--color-void)",
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.5rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "0.3rem 0.6rem",
          }}
        >
          Featured
        </div>
      </div>

      {/* Right: details */}
      <div
        style={{
          padding: "3rem 2.5rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderLeft: "1px solid var(--color-hairline)",
        }}
      >
        <SectionLabel index="01" label="Featured kit" />

        <div
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            letterSpacing: "0.04em",
            color: "var(--color-chalk)",
            lineHeight: 1.05,
            margin: "1.5rem 0 0.5rem",
          }}
        >
          {featured.name}
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "1.2rem",
            letterSpacing: "0.06em",
            color: "var(--color-volt)",
            marginBottom: "1.5rem",
          }}
        >
          CHF {featured.priceChf}
        </div>

        <p
          style={{
            fontFamily: "var(--font-grotesk)",
            fontSize: "0.85rem",
            lineHeight: 1.7,
            color: "var(--color-dust)",
            marginBottom: "2rem",
          }}
        >
          {featured.description}
        </p>

        {/* Sizes */}
        {featured.sizes && (
          <div style={{ marginBottom: "1.5rem" }}>
            <div
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.5rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--color-dust)",
                marginBottom: "0.5rem",
              }}
            >
              Size
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {featured.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: "0.4rem 0.8rem",
                    background: selectedSize === size ? "var(--color-chalk)" : "transparent",
                    border: `1px solid ${selectedSize === size ? "var(--color-chalk)" : "var(--color-hairline)"}`,
                    color: selectedSize === size ? "var(--color-void)" : "var(--color-dust)",
                    fontFamily: "var(--font-mono-custom)",
                    fontSize: "0.55rem",
                    letterSpacing: "0.1em",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Colors */}
        {featured.colors && (
          <div style={{ marginBottom: "2rem" }}>
            <div
              style={{
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.5rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--color-dust)",
                marginBottom: "0.5rem",
              }}
            >
              Color
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {featured.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.name}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: color.hex,
                    border: `2px solid ${selectedColor === color.name ? "var(--color-chalk)" : "transparent"}`,
                    outline: `1px solid ${color.hex === "#F5F0E8" ? "var(--color-track)" : "transparent"}`,
                    cursor: "pointer",
                    transition: "border-color 0.15s",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <button
          className="btn-signal"
          style={{ fontSize: "0.7rem", padding: "0.875rem 2rem" }}
        >
          Add to Waitlist
        </button>
      </div>
    </section>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────

function ProductCard({ item }: { item: (typeof SHOP_ITEMS)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer" }}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          aspectRatio: "1",
          overflow: "hidden",
          background: "var(--color-soot)",
          marginBottom: "1rem",
        }}
      >
        {/* Placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.span
            animate={{ opacity: hovered ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            style={{
              fontFamily: "var(--font-editorial)",
              fontSize: "3rem",
              color: "var(--color-track)",
              letterSpacing: "0.04em",
            }}
          >
            PACE
          </motion.span>
          <motion.span
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "absolute",
              fontFamily: "var(--font-editorial)",
              fontSize: "3rem",
              color: "var(--color-curb)",
              letterSpacing: "0.04em",
            }}
          >
            KIT
          </motion.span>
        </div>

        {/* Badges */}
        <div style={{ position: "absolute", top: "0.75rem", left: "0.75rem", zIndex: 2, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {item.isLimited && (
            <span
              style={{
                background: "var(--color-signal)",
                color: "var(--color-chalk)",
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.45rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.2rem 0.4rem",
              }}
            >
              Limited
            </span>
          )}
          {!item.inStock && (
            <span
              style={{
                background: "var(--color-soot)",
                color: "var(--color-dust)",
                fontFamily: "var(--font-mono-custom)",
                fontSize: "0.45rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.2rem 0.4rem",
                border: "1px solid var(--color-hairline)",
              }}
            >
              Sold Out
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div
        style={{
          fontFamily: "var(--font-grotesk)",
          fontSize: "0.85rem",
          fontWeight: 500,
          color: "var(--color-chalk)",
          marginBottom: "0.25rem",
        }}
      >
        {item.name}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono-custom)",
          fontSize: "0.65rem",
          letterSpacing: "0.1em",
          color: "var(--color-dust)",
        }}
      >
        CHF {item.priceChf}
      </div>
    </motion.div>
  );
}

// ─── PRODUCT GRID ─────────────────────────────────────────────────────────────

const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "apparel", label: "Apparel" },
  { value: "accessories", label: "Accessories" },
  { value: "gear", label: "Gear" },
  { value: "limited", label: "Limited" },
];

function ProductGrid() {
  const [filter, setFilter] = useState<ProductCategory | "all">("all");
  const nonFeatured = SHOP_ITEMS.filter((item) => !item.isFeatured);
  const filtered =
    filter === "all" ? nonFeatured : nonFeatured.filter((item) => item.category === filter);

  return (
    <section style={{ padding: "4rem 2.5rem", maxWidth: "1440px", margin: "0 auto" }}>
      <SectionLabel index="02" label="Full collection" />

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginTop: "1.5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={filter === cat.value ? "filter-tab active" : "filter-tab"}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2rem 1.5rem",
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

// ─── LIMITED DROP BANNER (GSAP MARQUEE) ───────────────────────────────────────

function LimitedDropBanner() {
  const hasLimited = SHOP_ITEMS.some((item) => item.isLimited && item.inStock);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasLimited || !trackRef.current) return;
    const tween = gsap.to(trackRef.current, {
      x: "-50%",
      repeat: -1,
      duration: 20,
      ease: "none",
    });
    return () => { tween.kill(); };
  }, [hasLimited]);

  if (!hasLimited) return null;

  const text = "LIMITED DROP · PACE GENEVA · ";
  const repeated = Array.from({ length: 8 }, () => text).join("");

  return (
    <section
      style={{
        borderTop: "1px solid var(--color-hairline)",
        borderBottom: "1px solid var(--color-hairline)",
        overflow: "hidden",
        background: "var(--color-void)",
        padding: "2rem 0",
      }}
    >
      <div ref={trackRef} style={{ display: "flex", whiteSpace: "nowrap", width: "fit-content" }}>
        <span
          style={{
            fontFamily: "var(--font-editorial)",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            letterSpacing: "0.04em",
            color: "var(--color-volt)",
            lineHeight: 1,
          }}
        >
          {repeated}
        </span>
      </div>
    </section>
  );
}

// ─── SIZE GUIDE ───────────────────────────────────────────────────────────────

function SizeGuide() {
  const [open, setOpen] = useState(false);

  return (
    <section
      style={{
        padding: "0 2.5rem",
        maxWidth: "1440px",
        margin: "0 auto",
        borderTop: "1px solid var(--color-hairline)",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "1.5rem 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "var(--color-chalk)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-grotesk)",
            fontSize: "0.85rem",
            fontWeight: 500,
            letterSpacing: "0.05em",
          }}
        >
          Size Guide
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono-custom)",
            fontSize: "0.75rem",
            color: "var(--color-dust)",
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
            display: "inline-block",
          }}
        >
          ↓
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ paddingBottom: "2rem" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: "var(--font-mono-custom)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.1em",
                }}
              >
                <thead>
                  <tr>
                    {["Size", "Chest (cm)", "Waist (cm)", "Hip (cm)", "EU"].map((h) => (
                      <th
                        key={h}
                        style={{
                          padding: "0.75rem 1rem",
                          background: "var(--color-soot)",
                          color: "var(--color-dust)",
                          textAlign: "left",
                          fontWeight: 400,
                          textTransform: "uppercase",
                          borderBottom: "1px solid var(--color-hairline)",
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["XS", "82–87", "68–73", "88–93", "34–36"],
                    ["S", "88–93", "74–79", "94–99", "36–38"],
                    ["M", "94–99", "80–85", "100–105", "38–40"],
                    ["L", "100–105", "86–91", "106–111", "40–42"],
                    ["XL", "106–111", "92–97", "112–117", "42–44"],
                  ].map((row, i) => (
                    <tr key={row[0]}>
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          style={{
                            padding: "0.75rem 1rem",
                            color: j === 0 ? "var(--color-chalk)" : "var(--color-dust)",
                            borderBottom: "1px solid var(--color-hairline)",
                            background: i % 2 === 0 ? "transparent" : "var(--color-soot)",
                          }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── SHIPPING NOTE ────────────────────────────────────────────────────────────

function ShippingNote() {
  return (
    <div
      style={{
        padding: "1.5rem 2.5rem",
        borderTop: "1px solid var(--color-hairline)",
        textAlign: "center",
        fontFamily: "var(--font-mono-custom)",
        fontSize: "0.55rem",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        color: "var(--color-dust)",
      }}
    >
      Free delivery in Geneva · CHF 8 Switzerland · From CHF 15 internationally
    </div>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function ShopPage() {
  return (
    <>
      <PageHero
        eyebrow="05 — Kit"
        title="PACE KIT"
        subtitle="Run in something worth running in."
        accentWord="KIT"
        accentColor="signal"
      />
      <FeaturedProduct />
      <ProductGrid />
      <LimitedDropBanner />
      <SizeGuide />
      <ShippingNote />
    </>
  );
}
