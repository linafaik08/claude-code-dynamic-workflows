# AI Coding Productivity — Multi-Agent Research Workflow

- Author: [Lina Faik](https://www.linkedin.com/in/lina-faik/)
- Creation date: June 2025
- Last update: June 2025

## Objective

This repository documents a live test of **Claude Code's multi-agent workflow system** applied to a real research question: *Do AI coding assistants actually make developers more productive?*

The goal was to use the workflow harness — not a human researcher — to fan out across the empirical literature, retrieve and cross-check primary sources, and synthesize a calibrated report. This repository preserves every artifact from that run: the prompt, the orchestration script, the metrics, and the final report.

For a deeper dive, check out the blog post on [The AI Practitioner](https://aipractitioner.substack.com/).

---

## What Is a Claude Code Workflow?

Claude Code's workflow system lets you write a JavaScript orchestration script that spawns and coordinates multiple AI sub-agents in parallel or in sequence. Each agent runs independently, can search the web, read documents, and return structured data. The orchestrator script routes results between agents, handles deduplication, and controls the overall research pipeline.

This makes it possible to do in minutes what would otherwise require hours of manual literature review — across many sources simultaneously, with structured cross-checking built in.

---

## This Run

**Prompt (from `prompt.md`):**
> Use a workflow to research whether AI coding assistants actually make developers more productive. Find the recent empirical studies, cross-check their findings against each other, and report where they agree and disagree.

**One sentence, no configuration.** The model designed the workflow, wrote the orchestration script, and executed it autonomously.

### What the workflow did

The script (`workflow-script.js`) ran in four sequential phases:

```
Phase 1 — Search    7 agents in parallel, each searching a different angle
Phase 2 — Fetch     18 agents in a pipeline, deep-reading each unique source
Phase 3 — Verify    1 agent cross-checking all findings for agreements and conflicts
Phase 4 — Synthesize  1 agent writing the final report
```

**Source funnel:**
```
66 raw sources found across 7 searches
        │
41 unique sources after deduplication
        │
18 sources deep-read via pipeline
        │
1 cross-check agent synthesizing all findings
        │
1 synthesis agent → final report
```

**Run stats (from `run-metrics.md`):**

| Metric | Value |
|---|---|
| Total agents spawned | 27 |
| Total tokens (subagents) | 807,242 |
| Total tool uses | 463 |
| Wall-clock duration | ~25 minutes |
| Estimated cost | ~$5 (Sonnet 4.6, 70/30 input/output split assumed) |

---

## Repository Structure

```
claude-code-dynamic-workflows/
├── prompt.md            # The exact prompt submitted — single sentence, no config
├── workflow-script.js   # The orchestration script generated and executed by Claude Code
├── run-metrics.md       # Phase breakdown, agent count, token totals, concurrency patterns
├── run-report.md        # Final synthesized research report
└── README.md            # This file
```

---

## How to Read the Output

### Start with `run-report.md`

This is the main output — a structured research report covering:

- **Executive Summary** — 4 sentences calibrated to what the evidence actually shows
- **Key Studies** — Per-study breakdown: methodology, findings, funding source, credibility notes
- **Where Studies Agree** — Claims replicated across multiple independent studies, with confidence levels
- **Where Studies Disagree** — Genuine sign reversals and conflicts, with analysis of why they diverge
- **Methodological Concerns** — Vendor funding patterns, lab-vs-field gaps, measurement validity
- **Open Questions** — What the literature has not yet resolved
- **Bottom Line** — A calibrated conclusion for a careful reader

The report is written to be adversarially skeptical: it distinguishes vendor-funded from independent research, flags when positive findings come from lab tasks vs. real production work, and quantifies the perception-reality gap in developer self-reports.

### Then look at `run-metrics.md` for the orchestration picture

This explains what each phase did, which agents ran in parallel vs. in sequence, and how the source funnel narrowed from 66 raw sources to the 18 that were deep-read.

### Finally, `workflow-script.js` shows the actual code

The script is ~200 lines of plain JavaScript. Key patterns to notice:

- **`parallel()`** in Phase 1 — all 7 search agents fire simultaneously, not one after another
- **`pipeline()`** in Phase 2 — source A can be fetching while source B is still queued; no barrier
- **`schema:`** option on agents — forces structured JSON output, validated at the tool-call layer
- **Deduplication in plain JS** — title-based dedup between phases, no agent needed
- **`phase()`** calls — group agents into named progress buckets for `/workflows` live monitoring

---

## Key Findings at a Glance

The report covers 18 empirical studies (2022–2025). The short version:

**Where studies agree (HIGH confidence):**
- Less-experienced developers benefit significantly; experienced developers benefit much less or not at all
- Developer satisfaction improves reliably, even when objective output does not
- Self-reported productivity diverges substantially from measured productivity — sometimes in direction, not just magnitude

**Where studies disagree (genuine conflicts):**
- Peng et al. 2023 (GitHub-funded, lab RCT): **+55.8% faster** task completion
- Becker et al. 2025 (METR-funded, field RCT, experienced developers): **-19% slower**
- The confidence intervals do not overlap. The divergence is explained by task type, developer experience, and funding source

**The methodological red flag:**
The five studies finding the largest positive effects are all vendor-affiliated. The three studies finding null or negative results for experienced developers were funded independently. This pattern is not sufficient to dismiss the positive findings, but it should calibrate confidence significantly.

---

## How to Reproduce This

You need Claude Code (the CLI). Run:

```bash
claude
```

Then paste the prompt from `prompt.md` with the keyword `workflow` included, which triggers the workflow harness:

> Use a **workflow** to research whether AI coding assistants actually make developers more productive...

The model will design and execute a new workflow. Results will differ (different sources, different studies surfaced) but the structure should be similar.

To re-run the exact same script:

```bash
# In Claude Code, reference the saved script path
# The model can resume with: Workflow({scriptPath: "workflow-script.js"})
```

---

## Notes on Interpreting Workflow Output

A few things worth keeping in mind when reading AI-generated research like this:

1. **Sources are retrieved, not hallucinated.** Each source was fetched by a sub-agent via web search and document retrieval. The agent can only cite what it found; it cannot verify publication dates or guarantee DOI accuracy.

2. **The cross-check is adversarial by design.** The Verify phase agent was explicitly prompted to be skeptical of vendor-funded studies and to flag lab-vs-field divergences.

3. **Structured output schemas enforce consistency.** The `FINDINGS_SCHEMA` and `CROSSCHECK_SCHEMA` force each agent to return data in a validated format, reducing hallucination in structured fields.

4. **The synthesis agent had full context.** The final report agent received all 18 enriched source records plus the full cross-check JSON before writing — not a summary.

5. **This is a point-in-time snapshot.** The literature on AI coding tools is moving fast. Studies published after June 2025 are not included.
