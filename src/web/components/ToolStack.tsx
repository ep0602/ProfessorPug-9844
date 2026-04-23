import { useState } from "react";
import { aiTools, CATEGORY_COLORS, CATEGORY_ORDER } from "../data/tools";

const ALL = "All";

export function ToolStack() {
  const categories = [ALL, ...CATEGORY_ORDER.filter(c => aiTools.some(t => t.category === c))];
  const [active, setActive] = useState(ALL);

  const filtered = active === ALL ? aiTools : aiTools.filter(t => t.category === active);

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      style={{
        background: "var(--bg2)",
        borderTop: "1px solid var(--sand)",
        paddingTop: "clamp(48px, 7vw, 80px)",
        paddingBottom: "clamp(48px, 7vw, 80px)",
        paddingLeft: "clamp(20px, 5vw, 40px)",
        paddingRight: "clamp(20px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Heading */}
        <div style={{ marginBottom: 36 }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.58rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--cr)",
            marginBottom: 10,
          }}>
            Section 01
          </div>
          <h2
            id="tools-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.15,
              marginBottom: 10,
            }}
          >
            The AI Tool Stack
          </h2>
          <p style={{ fontSize: "0.94rem", color: "var(--il)", lineHeight: 1.7, maxWidth: 560 }}>
            40+ tools — organized by function. Each chosen for a specific job,
            not because it showed up on a list.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter tools by category"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 28,
          }}
        >
          {categories.map(cat => {
            const isActive = active === cat;
            const color = cat === ALL ? "var(--cr)" : (CATEGORY_COLORS[cat] ?? "var(--sand)");
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(cat)}
                style={{
                  padding: "5px 12px",
                  border: `1px solid ${isActive ? color : "var(--sand)"}`,
                  background: isActive ? color : "transparent",
                  color: isActive ? (cat === ALL ? "white" : "var(--ink)") : "var(--il)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.55rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  borderRadius: 3,
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Tool grid */}
        <div
          role="tabpanel"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 12,
          }}
        >
          {filtered.map((tool) => {
            const color = CATEGORY_COLORS[tool.category] ?? "#E8E0D4";
            return (
              <article
                key={tool.name}
                style={{
                  background: "white",
                  border: "1px solid var(--sand)",
                  borderRadius: 8,
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  transition: "box-shadow 0.15s, border-color 0.15s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
                  (e.currentTarget as HTMLElement).style.borderColor = color;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--sand)";
                }}
              >
                {/* Category tag */}
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "3px 8px",
                  background: color + "30",
                  borderRadius: 3,
                  width: "fit-content",
                }}>
                  <span style={{ fontSize: "0.85rem" }}>{tool.icon}</span>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.5rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--ink)",
                  }}>
                    {tool.category}
                  </span>
                </div>

                {/* Tool name */}
                <h3 style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1rem",
                  fontWeight: 400,
                  color: "var(--ink)",
                  lineHeight: 1.2,
                }}>
                  {tool.link ? (
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--cr)", textDecoration: "none" }}
                    >
                      {tool.name} ↗
                    </a>
                  ) : tool.name}
                </h3>

                {/* Description */}
                <p style={{
                  fontSize: "0.8rem",
                  color: "var(--il)",
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                  {tool.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Count */}
        <p style={{
          marginTop: 20,
          fontFamily: "var(--font-mono)",
          fontSize: "0.58rem",
          color: "var(--im)",
          letterSpacing: "0.06em",
        }}>
          {filtered.length} tool{filtered.length !== 1 ? "s" : ""}{active !== ALL ? ` in ${active}` : " total"}
        </p>
      </div>
    </section>
  );
}
