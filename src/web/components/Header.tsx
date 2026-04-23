export function Header() {
  return (
    <header
      id="top"
      style={{
        background: "var(--bg)",
        borderBottom: "1px solid var(--sand)",
        paddingTop: "clamp(64px, 10vw, 100px)",
        paddingBottom: "clamp(40px, 6vw, 64px)",
        paddingLeft: "clamp(20px, 5vw, 40px)",
        paddingRight: "clamp(20px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        {/* Eyebrow */}
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--cr)",
          marginBottom: 16,
        }}>
          AI Stack + Workflows
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(2rem, 6vw, 3.4rem)",
          fontWeight: 400,
          color: "var(--ink)",
          lineHeight: 1.1,
          marginBottom: 16,
        }}>
          Erin Puglisi
        </h1>

        {/* Title */}
        <p style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.72rem",
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--il)",
          marginBottom: 28,
        }}>
          Marketing Instructor, Sacred Heart University &nbsp;·&nbsp; Consultant, IgniteMoxie
        </p>

        {/* Tagline */}
        <p style={{
          fontSize: "clamp(1rem, 2.5vw, 1.18rem)",
          color: "var(--il)",
          lineHeight: 1.75,
          maxWidth: 640,
          marginBottom: 36,
        }}>
          Here's how I actually work with AI — not just which tools I use,
          but the process, the judgment gates, and where human thinking
          still runs the show.
        </p>

        {/* Jump links */}
        <nav aria-label="Page sections" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { href: "#tools", label: "Tool Stack" },
            { href: "#workflows", label: "Workflows" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              style={{
                display: "inline-block",
                padding: "8px 18px",
                border: "1px solid var(--sand)",
                background: "var(--bg2)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--il)",
                textDecoration: "none",
                borderRadius: 3,
                transition: "border-color 0.15s, color 0.15s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--cr)";
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--cr)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--sand)";
                (e.currentTarget as HTMLAnchorElement).style.color = "var(--il)";
              }}
            >
              {label} ↓
            </a>
          ))}
          <a
            href="https://professorpuglisi.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "8px 18px",
              background: "var(--cr)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "white",
              textDecoration: "none",
              borderRadius: 3,
            }}
          >
            professorpuglisi.com →
          </a>
        </nav>
      </div>
    </header>
  );
}
