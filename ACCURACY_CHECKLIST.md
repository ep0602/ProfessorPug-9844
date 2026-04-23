# Content Accuracy Checklist

Run this before publishing any workflow update.

## Why this exists

This site references specific AI tools by name and describes what they do and don't do. The AI tooling landscape moves fast. Claims that were accurate at time of writing go stale — sometimes within months.

AI assistants (including the one that built this site) have training data cutoffs. As of April 2026, the model used has a cutoff of **early 2025**. Any tool behavior described on this site was verified manually against live research in April 2026. Re-verify before the next update.

---

## Before publishing any content change

### 1. Check every tool in `toolsReferenced` for the card you're updating

Each workflow in `workflows.ts` has a `toolsReferenced` array. For each tool listed:

- [ ] Search "[tool name] latest features [current year]"
- [ ] Check the tool's own help docs or changelog
- [ ] Confirm any "does not do X" claim is still accurate
- [ ] Confirm any pricing mentioned is current

Update `lastVerified` to the current month after checking.

---

### 2. Claim types that go stale fastest — always verify these

| Claim type | Example | Why it goes stale |
|---|---|---|
| "X does not do Y automatically" | "Project Instructions do not auto-update" | Features ship constantly |
| Pricing | "~$29/mo" | Changes without notice |
| AI behavior defaults | "Claude remembers X across sessions" | Memory/context features evolve rapidly |
| Named features | "Perplexity Tasks" | Products get renamed, merged, or deprecated |
| Platform availability | "Pro/Max only" | Access tiers change |

---

### 3. Tool-specific watch items

**Claude / Claude Projects**
- Memory architecture has three layers: User Memory (auto), Project Instructions (manual), Knowledge Base (manual). Verify this is still accurate — Anthropic ships fast.
- Check: does anything in Claude Projects auto-update now that didn't before?

**Perplexity**
- Tasks feature: still Pro/Max only? Still works as described?
- Perplexity Computer: still available? Feature set changed?
- Comet browser: still free? Features still accurate?

**ChatGPT / OpenAI**
- ChatGPT Agent: still the right product name? (Previously "Operator" — merged July 2025)
- Verify agent can still batch-run queries across platforms as described

**Dia browser**
- Still active? The Browser Company has pivoted before (Arc → Dia)

**OtterlyAI / Promptmonitor**
- Verify pricing still ~$29/mo
- Verify both still exist and serve the use case described

**Google AIO**
- Schema relationship to AIO citations: still indirect (crawler → AIO)?
- Any direct schema-to-AIO path opened up?

---

### 4. Stats and citations

| Stat | Source | Verified |
|---|---|---|
| "80% of graduate prospects are stealth shoppers before any form fill" | EAB, 2025 | ✅ Verified by Erin Puglisi |
| "79% of prospects read Google AIO" | UPCEA/Search Influence 2025 | Confirm on next update |
| "56% more likely to trust schools cited by AI" | UPCEA/Search Influence 2025 | Confirm on next update |

---

### 5. After verifying

- Update `lastVerified` field in `workflows.ts` for any card you touched
- Rebuild: `bun run build`
- Screenshot and confirm visually
- Note what you checked and what changed in a git commit message
