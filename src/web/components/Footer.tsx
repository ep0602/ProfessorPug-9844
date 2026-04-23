export function Footer() {
  const links = [
    { label: "professorpuglisi.com", href: "https://professorpuglisi.com", note: "Teaching + AI curriculum" },
    { label: "Graduate Enrollment Funnel", href: "https://blanchedalmond-chimpanzee-221073.hostingersite.com/", note: "12-stage AI-era journey map" },
    { label: "Ecobrew Case Study", href: "https://maiden-soundtrack528.runable.site/", note: "AI-first journey mapping example" },
    { label: "puglisie2@sacredheart.edu", href: "mailto:puglisie2@sacredheart.edu", note: "Email" },
  ];

  return (
    <footer
      style={{
        background: "var(--ink)",
        color: "rgba(255,255,255,0.7)",
        paddingTop: "clamp(40px, 6vw, 60px)",
        paddingBottom: "clamp(40px, 6vw, 60px)",
        paddingLeft: "clamp(20px, 5vw, 40px)",
        paddingRight: "clamp(20px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        <div style={{ marginBottom: 28 }}>
          <p style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.4rem",
            color: "rgba(255,255,255,0.9)",
            marginBottom: 6,
          }}>
            Erin Puglisi
          </p>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.58rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
          }}>
            Marketing Instructor · Consultant · IgniteMoxie
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 16,
          marginBottom: 32,
        }}>
          {links.map(({ label, href, note }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              style={{
                display: "block",
                padding: "14px 16px",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 6,
                textDecoration: "none",
                transition: "border-color 0.15s, background 0.15s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.3)";
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.04)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              }}
            >
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "rgba(255,255,255,0.85)",
                marginBottom: 4,
                fontWeight: 600,
              }}>
                {label} ↗
              </div>
              <div style={{
                fontSize: "0.72rem",
                color: "rgba(255,255,255,0.4)",
              }}>
                {note}
              </div>
            </a>
          ))}
        </div>

        <div style={{
          paddingTop: 20,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.52rem",
          letterSpacing: "0.06em",
          color: "rgba(255,255,255,0.25)",
        }}>
          ERIN PUGLISI · AI STACK & WORKFLOWS · 2026
        </div>
      </div>
    </footer>
  );
}
