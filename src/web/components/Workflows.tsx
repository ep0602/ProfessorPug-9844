import { useState } from "react";
import { workflows } from "../data/workflows";
import type { WorkflowStep } from "../data/workflows";

function Step({ step }: { step: WorkflowStep }) {
  if (step.type === "verify") {
    return (
      <div
        role="note"
        aria-label="Verification checkpoint"
        style={{
          display: "flex",
          gap: 12,
          padding: "12px 16px",
          background: "#FFF8E8",
          border: "1px solid #D4A017",
          borderLeft: "3px solid #D4A017",
          borderRadius: 6,
          margin: "4px 0 4px 20px",
        }}
      >
        <span style={{ fontSize: "1rem", flexShrink: 0, marginTop: 1 }} aria-hidden="true">✓</span>
        <div>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.55rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#8A6800",
            marginBottom: 4,
          }}>
            {step.label}
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--il)", lineHeight: 1.65, margin: 0 }}>
            {step.detail}
          </p>
        </div>
      </div>
    );
  }

  if (step.type === "synthesize") {
    return (
      <div
        style={{
          display: "flex",
          gap: 12,
          padding: "12px 16px",
          background: "rgba(139,26,26,0.04)",
          border: "1px solid rgba(139,26,26,0.15)",
          borderLeft: "3px solid var(--cr)",
          borderRadius: 6,
        }}
      >
        <span style={{ fontSize: "1rem", flexShrink: 0, marginTop: 1 }} aria-hidden="true">◆</span>
        <div>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.55rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--cr)",
            marginBottom: 4,
          }}>
            {step.label}
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--il)", lineHeight: 1.65, margin: 0 }}>
            {step.detail}
          </p>
        </div>
      </div>
    );
  }

  // Normal step
  return (
    <div style={{ display: "flex", gap: 12, padding: "4px 0" }}>
      <div style={{
        width: 24,
        height: 24,
        borderRadius: "50%",
        background: "var(--bg2)",
        border: "1px solid var(--sand)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginTop: 2,
      }}>
        <span style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.5rem",
          fontWeight: 700,
          color: "var(--im)",
        }}>
          {step.label.split(" — ")[0]}
        </span>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--ink)",
          marginBottom: 4,
        }}>
          {step.label.split(" — ")[1] ?? step.label}
        </div>
        <p style={{ fontSize: "0.82rem", color: "var(--il)", lineHeight: 1.65, margin: 0 }}>
          {step.detail}
        </p>
      </div>
    </div>
  );
}

function WorkflowCard({ workflow, index }: { workflow: typeof workflows[0]; index: number }) {
  const [open, setOpen] = useState(index < 2);

  return (
    <article
      style={{
        background: "white",
        border: "1px solid var(--sand)",
        borderTop: `3px solid ${workflow.tagColor}`,
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {/* Card header — always visible */}
      <button
        aria-expanded={open}
        aria-controls={`workflow-body-${workflow.id}`}
        onClick={() => setOpen(v => !v)}
        style={{
          width: "100%",
          padding: "24px 28px 20px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        <div>
          {/* Tag */}
          <div style={{
            display: "inline-block",
            padding: "3px 10px",
            background: workflow.tagColor + "18",
            border: `1px solid ${workflow.tagColor}50`,
            borderRadius: 3,
            fontFamily: "var(--font-mono)",
            fontSize: "0.52rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: workflow.tagColor,
            marginBottom: 10,
          }}>
            {workflow.tag}
          </div>

          <h3 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
            fontWeight: 400,
            color: "var(--ink)",
            lineHeight: 1.2,
            marginBottom: 6,
          }}>
            {workflow.title}
          </h3>

          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.84rem",
            color: "var(--il)",
            margin: 0,
            fontStyle: "italic",
          }}>
            {workflow.subtitle}
          </p>
        </div>

        <span
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--im)",
            flexShrink: 0,
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            marginTop: 4,
          }}
        >
          ↓
        </span>
      </button>

      {/* Expandable body */}
      <div
        id={`workflow-body-${workflow.id}`}
        style={{
          display: open ? "block" : "none",
          padding: "0 28px 28px",
        }}
      >
        {/* Divider */}
        <div style={{ height: 1, background: "var(--sand)", marginBottom: 24 }} />

        {/* Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {workflow.steps.map((step, i) => (
            <Step key={i} step={step} />
          ))}
        </div>

        {/* Output callout */}
        <div style={{
          marginTop: 20,
          padding: "14px 18px",
          background: "var(--bg2)",
          border: "1px solid var(--sand)",
          borderRadius: 6,
        }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.52rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--im)",
            marginBottom: 6,
          }}>
            Synthesis Output
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--ink)", lineHeight: 1.65, margin: 0, fontWeight: 500 }}>
            {workflow.output}
          </p>
        </div>

        {/* Note */}
        {workflow.note && (
          <p style={{
            marginTop: 14,
            fontSize: "0.8rem",
            color: "var(--il)",
            lineHeight: 1.7,
            fontStyle: "italic",
            borderLeft: "2px solid var(--sand)",
            paddingLeft: 12,
            margin: "14px 0 0",
          }}>
            {workflow.note}
          </p>
        )}

        {/* Example link */}
        {workflow.exampleUrl && (
          <div style={{ marginTop: 16 }}>
            <a
              href={workflow.exampleUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "7px 14px",
                border: `1px solid ${workflow.tagColor}`,
                borderRadius: 4,
                fontFamily: "var(--font-mono)",
                fontSize: "0.58rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: workflow.tagColor,
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = workflow.tagColor + "10";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              }}
            >
              {workflow.exampleLabel} ↗
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export function Workflows() {
  return (
    <section
      id="workflows"
      aria-labelledby="workflows-heading"
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--sand)",
        paddingTop: "clamp(48px, 7vw, 80px)",
        paddingBottom: "clamp(48px, 7vw, 80px)",
        paddingLeft: "clamp(20px, 5vw, 40px)",
        paddingRight: "clamp(20px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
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
            Section 02
          </div>
          <h2
            id="workflows-heading"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
              fontWeight: 400,
              color: "var(--ink)",
              lineHeight: 1.15,
              marginBottom: 10,
            }}
          >
            The Workflows
          </h2>
          <p style={{ fontSize: "0.94rem", color: "var(--il)", lineHeight: 1.7, maxWidth: 560 }}>
            Six repeatable processes — each with an explicit verify gate
            and a defined synthesis output. Tools are the inputs.
            These are the systems.
          </p>
        </div>

        {/* Legend */}
        <div style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 28,
          padding: "12px 16px",
          background: "var(--bg2)",
          border: "1px solid var(--sand)",
          borderRadius: 6,
        }}>
          {[
            { color: "#D4A017", bg: "#FFF8E8", label: "Verify Gate — human check required" },
            { color: "var(--cr)", bg: "rgba(139,26,26,0.04)", label: "Synthesis — what gets delivered" },
          ].map(({ color, bg, label }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 14,
                height: 14,
                background: bg,
                border: `1px solid ${color}`,
                borderLeft: `3px solid ${color}`,
                borderRadius: 2,
                flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.55rem",
                color: "var(--il)",
                letterSpacing: "0.04em",
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Workflow cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {workflows.map((w, i) => (
            <WorkflowCard key={w.id} workflow={w} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
