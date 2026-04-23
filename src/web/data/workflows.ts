export interface WorkflowStep {
  type: "step" | "verify" | "synthesize";
  label: string;
  detail: string;
}

export interface Workflow {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  subtitle: string;
  steps: WorkflowStep[];
  output: string;
  note?: string;
  exampleLabel?: string;
  exampleUrl?: string;
  lastVerified?: string;       // "YYYY-MM" — when tool references were last checked against live products
  toolsReferenced?: string[];  // explicit list of tool names mentioned — flag for re-verification on updates
}

export const workflows: Workflow[] = [
  {
    id: "market-research",
    tag: "Original Framework",
    tagColor: "#8B1A1A",
    title: "AI-Assisted Market Research",
    subtitle: "Human-first. AI-expanded. Always verified.",
    steps: [
      {
        type: "step",
        label: "1 — Source",
        detail: "Start with human research: search, academic databases (EBSCO, JSTOR), stakeholder conversations. No AI yet. Build the base of real knowledge first.",
      },
      {
        type: "step",
        label: "2 — Explore",
        detail: "Run multiple LLMs (Claude, Perplexity, ChatLLM) to surface patterns, challenge hypotheses, and stress-test assumptions across models. Triangulate — not just one answer.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "Cross-check every significant AI output against primary sources, sector data, and professional judgment. AI output is a hypothesis, not a fact.",
      },
      {
        type: "synthesize",
        label: "4 — Synthesize",
        detail: "Consolidate into a structured brief or NotebookLM knowledge base. This becomes the 'source of truth' for strategy — not a raw chat log.",
      },
    ],
    output: "Short positioning brief or structured NotebookLM notebook — shareable, citable, actionable.",
    note: "Applied directly to graduate program research: each program gets its own notebook loaded with market data, competitor analysis, and labor demand signals.",
    lastVerified: "2026-04",
    toolsReferenced: ["Claude", "Perplexity", "ChatLLM", "NotebookLM"],
  },
  {
    id: "journey-mapping",
    tag: "Applied Framework",
    tagColor: "#2E6DA4",
    title: "AI-First Journey Mapping",
    subtitle: "AI drafts the map. Real data validates it.",
    steps: [
      {
        type: "step",
        label: "1 — Feed AI the raw inputs",
        detail: "Gather everything first: interview transcripts, survey data, enrollment analytics, lost-applicant notes, competitor reviews, Reddit threads. Feed this into Claude or Perplexity as a data dump. AI synthesizes draft personas and proposes journey stages — work that would take days manually now takes hours.",
      },
      {
        type: "step",
        label: "2 — Generate the touchpoint map",
        detail: "Prompt AI with a persona and goal: 'Map the discovery journey for a working professional considering a graduate marketing degree.' AI proposes each stage and — critically — names which AI platforms appear at each one: ChatGPT for initial research, Google AIO for comparison, Perplexity for fact-checking, LinkedIn for social proof. AI surfaces the invisible touchpoints that traditional journey mapping misses entirely.",
      },
      {
        type: "step",
        label: "3 — Gap analysis via prompting",
        detail: "Ask AI: 'What questions would this persona ask that would NOT return our institution in an AI answer?' This surfaces the citation gaps — where the institution is absent in AI-mediated discovery before any prospective student makes contact.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "AI proposes the journey. Real behavior data confirms or refutes it. Check the AI-generated map against enrollment analytics, inquiry sources, qualitative interviews, and stealth shopper research. No stage goes final without evidence.",
      },
      {
        type: "synthesize",
        label: "5 — Synthesize",
        detail: "Produce a visual journey map or interactive site that teams can use, present, and build strategy from. The deliverable is stakeholder-ready — not a diagram in a Notion doc.",
      },
    ],
    output: "Visual journey map or interactive site showing every AI touchpoint, citation gap, and strategy implication — built from real data.",
    note: "80% of graduate prospects are stealth shoppers before any form fill (EAB, 2025). This workflow maps the invisible 80% — and shows specifically where an institution is absent in the AI-mediated research phase.",
    exampleLabel: "See the 12-stage grad enrollment funnel",
    exampleUrl: "https://blanchedalmond-chimpanzee-221073.hostingersite.com/",
    lastVerified: "2026-04",
    toolsReferenced: ["Claude", "Perplexity", "Google AIO", "ChatGPT"],
  },
  {
    id: "brand-voice",
    tag: "Repeatable System",
    tagColor: "#2D7A4F",
    title: "AI-Enabled Brand Voice",
    subtitle: "Build a structured workspace. Draft with AI. Improve through deliberate curation.",
    steps: [
      {
        type: "step",
        label: "1 — Build the voice architecture",
        detail: "Create a dedicated Claude Project (or BoodleBox workspace) per brand or program with two layers: Layer 1 is the static voice guide loaded as Project Instructions — personality dimensions, vocabulary rules, do/don't pairs, tone scales. Layer 2 is uploaded reference files — approved writing samples, audience personas, a style evolution log. These persist across every session.",
      },
      {
        type: "step",
        label: "2 — Generate",
        detail: "AI drafts against the loaded voice architecture. Because the rules and examples are in the Project, the model isn't guessing — it has structured instructions. Layer 1 loads into every session automatically.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "Human editing plus performance data: open rates, engagement metrics, stakeholder and client feedback. Not trusting the model's 'feel' for voice — measuring what actually lands.",
      },
      {
        type: "step",
        label: "4 — Curate the feedback",
        detail: "When a client approves an exemplary draft or flags a rule ('we never say X'), manually update Layer 1 (Project Instructions) or add the approved sample to Layer 2 (uploaded files). Note: Claude now has an automatic memory feature that stores user preferences across sessions — but this is separate from your voice architecture. User Memory might remember that you prefer a formal tone, but it does not rewrite your Project Instructions or update your uploaded style files. The loop that matters — the one that makes the voice system shareable, team-accessible, and brand-specific — closes through deliberate human curation.",
      },
      {
        type: "synthesize",
        label: "5 — Synthesize",
        detail: "Updated Project Instructions and uploaded samples become the standing system. Any team member opens the Project and gets the current, curated voice — not a generic model output.",
      },
    ],
    output: "A structured Claude Project (or BoodleBox workspace) per brand that any team member can use — with voice rules that improve through deliberate curation over time.",
    note: "Claude now has an automatic memory feature (free for all users as of 2026) that captures preferences and patterns from your conversations. It's worth knowing what it does and doesn't do: User Memory auto-updates across sessions. Project Instructions (Layer 1) do not auto-update — you write and edit them. The Knowledge Base (Layer 2, uploaded files) does not auto-update — you add and replace files manually. The voice system on this card lives in Layers 1 and 2. Those improve because you decide what's worth keeping. That's what separates a working voice system from one that drifts.",
    lastVerified: "2026-04",
    toolsReferenced: ["Claude Projects", "Claude Memory", "BoodleBox"],
  },
  {
    id: "monitoring",
    tag: "Agentic Workflow",
    tagColor: "#6B3FA0",
    title: "Always-On Monitoring",
    subtitle: "Agents scan on cadence. Humans decide what it means.",
    steps: [
      {
        type: "step",
        label: "1 — Configure",
        detail: "Use Perplexity Tasks (a named Pro/Max feature) to schedule recurring searches on cadence: competitor program changes, AI surface shifts, trend signals, industry news. For more complex multi-step monitoring runs — 'check these 5 competitor sites and summarize what changed' — use ChatGPT Agent or Perplexity Computer. These agents browse, synthesize, and deliver a result without manual query-by-query execution.",
      },
      {
        type: "step",
        label: "2 — Run",
        detail: "Tasks execute automatically — Monday market brief, Friday competitive check, monthly AI citation audit. The monitoring is autonomous.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "Spot-check important findings before acting on them. Agents hallucinate institutional changes that didn't happen. The big claims get confirmed against primary sources.",
      },
      {
        type: "synthesize",
        label: "4 — Synthesize",
        detail: "Distill into a short, actionable snapshot: 'What changed this week and what we should test.' Feeds directly into page updates, campaign pivots, and strategic conversations.",
      },
    ],
    output: "Weekly competitive brief + monthly GEO scorecard — delivered to the team, not buried in an AI chat window.",
    note: "The monitoring is autonomous. The judgment is human. These are not the same thing.",
    lastVerified: "2026-04",
    toolsReferenced: ["Perplexity Tasks", "ChatGPT Agent", "Perplexity Computer", "Google AIO"],
  },
  {
    id: "positioning-audit",
    tag: "Program Portfolio",
    tagColor: "#B5560A",
    title: "Program Positioning Audit",
    subtitle: "Systematic AI citation tracking across a graduate program portfolio.",
    steps: [
      {
        type: "step",
        label: "1 — Build the query set",
        detail: "Write 15–25 high-intent queries that mirror how a real prospect searches — not SEO keywords, but natural language questions: 'best online MBA Connecticut 2026,' 'Fairfield University graduate programs,' 'MS in Data Analytics Northeast programs.' One query set per program cluster.",
      },
      {
        type: "step",
        label: "2 — Run and log",
        detail: "Run the full query set using an agentic browser — Comet, Dia, or ChatGPT Agent. Give it the list of queries and the three platforms (ChatGPT with browsing, Perplexity, Google AIO), and let it execute. Log results in a Google Sheet: query, date, platform, cited Y/N, citation position (primary paragraph vs. supporting vs. absent), competitors cited, exact language used. If you're running this without an agentic tool, run each query manually — slower, same logging structure. Either way, this Google Sheet is the baseline.",
      },
      {
        type: "step",
        label: "3 — Competitor pull",
        detail: "For each program, identify 3–5 direct competitors. Note which appear in AI answers you don't. Pull their program page language — AI often echoes the exact phrasing from a well-structured page.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "Check AI-generated program descriptions against actual outcomes, faculty credentials, rankings, and accreditation. AI flattens and sometimes misrepresents differentiators — every significant claim in an AI response gets checked against the source.",
      },
      {
        type: "synthesize",
        label: "5 — Synthesize and re-run",
        detail: "Produce a one-page brief per program: current AI representation vs. ideal, specific gaps, recommended actions. Re-run the same query set every 3–4 weeks. Track citation share over time — that's the scorecard. Without paid tools, this gives directional data; for statistical-grade tracking, tools like OtterlyAI or Promptmonitor (~$29/mo) automate query volume.",
      },
    ],
    output: "Google Sheet citation log + per-program positioning brief, re-run every 3–4 weeks. Citation share over time is the metric. One-time audit tells you the current state; the log tells you if changes are working.",
    note: "Paid tools (OtterlyAI, Promptmonitor) run hundreds of query variations automatically and give statistically reliable citation rates. Manual tracking gives directional data — enough to know if you're moving in the right direction, not enough for exact percentages. Both are valid depending on resources.",
    lastVerified: "2026-04",
    toolsReferenced: ["Comet", "Dia", "ChatGPT Agent", "Perplexity", "Google AIO", "OtterlyAI", "Promptmonitor"],
  },
  {
    id: "geo-optimization",
    tag: "GEO / AEO",
    tagColor: "#1A6B6B",
    title: "GEO / AEO Optimization",
    subtitle: "Get cited in AI answers — not just ranked in search results.",
    steps: [
      {
        type: "step",
        label: "1 — Schema Audit",
        detail: "Review program pages for structured data: EducationalOccupationalProgram, Course, and FAQPage JSON-LD. Schema directly improves how Google Search indexes your pages — which flows into Google AIO citations. Its effect on ChatGPT and Perplexity citation decisions is less direct; those models respond more to semantic structure and Q&A formatting (Step 2). Both layers matter. Neither is sufficient alone.",
      },
      {
        type: "step",
        label: "2 — Answer Engineering",
        detail: "Rewrite program page intros to directly answer what AI models get asked: 'What do you learn?' 'What jobs does this prepare you for?' 'How long is it?' Direct Q&A format gets cited more.",
      },
      {
        type: "step",
        label: "3 — Authority Signals",
        detail: "Audit authority gaps: faculty publications, Wikipedia mentions, news coverage, .edu domain references. AI cites sources it trusts — build the citation trail.",
      },
      {
        type: "verify",
        label: "Verify Gate",
        detail: "Re-run the query audit 30 days after changes. Track citation rate change. Don't assume changes worked — measure.",
      },
      {
        type: "synthesize",
        label: "5 — Synthesize",
        detail: "Monthly GEO scorecard per program: citation rate, which AI surfaces cite it, what's being said, delta from last month.",
      },
    ],
    output: "Monthly GEO scorecard — citation rate per program, tracked over time, with specific improvement actions.",
    note: "SEO targets the blue link. GEO targets the paragraph the AI writes about you. Different inputs, different outputs, different metrics.",
    lastVerified: "2026-04",
    toolsReferenced: ["Google AIO", "ChatGPT", "Perplexity", "EducationalOccupationalProgram schema"],
  },
];
