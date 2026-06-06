# Run Metrics

## Summary

| Metric | Value |
|---|---|
| Workflow name | `ai-coding-productivity-research` |
| Run ID | `wf_51aaa74c-357` |
| Total agents spawned | 27 |
| Total subagent tokens | 807,242 |
| Total tool uses | 463 |
| Wall-clock duration | ~25 minutes (1,502,453 ms) |
| Model | Claude Sonnet 4.6 |

## Phase Breakdown

### Phase 1 — Search
**Goal:** Fan out across 7 independent search angles simultaneously to maximize source coverage.

| Agent label | Search angle |
|---|---|
| `search:github-copilot-rct` | GitHub Copilot RCTs (2023–2025) |
| `search:ai-pair-programming-meta` | Meta-analyses and systematic reviews |
| `search:copilot-field-study` | Field studies with code quality metrics |
| `search:llm-coding-negative` | Null and negative results |
| `search:metr-uplift` | METR benchmarks and AI task performance |
| `search:economic-ai-productivity` | Economic and wage-based output studies |
| `search:code-quality-ai` | Code quality, bugs, and technical debt studies |

**Output:** 66 raw sources found → deduplicated to 41 unique sources

All 7 agents ran in parallel (`parallel()`).

---

### Phase 2 — Fetch
**Goal:** Deep-read each unique source to enrich raw metadata with actual quantitative findings, sample sizes, and funding disclosures.

- **Pattern:** `pipeline()` over 18 sources (top unique sources after dedup)
- **Agents:** 1 per source, running as pipeline stages — each agent fetched and extracted the primary source content
- **Output:** 18 enriched source records with methodology, effect sizes, limitations, and funding source

---

### Phase 3 — Verify
**Goal:** Cross-check all findings across studies to identify agreements, disagreements, and unresolved questions. Flag vendor-funded studies and lab-vs-field divergences.

- **Pattern:** Single structured-output agent (`schema: CROSSCHECK_SCHEMA`)
- **Agent label:** `crosscheck:all-findings`
- **Output:** Structured JSON with 6 agreement clusters, 7 disagreement pairs, 10 unresolved questions

---

### Phase 4 — Synthesize
**Goal:** Produce the final written report in markdown, integrating all sources and cross-check analysis.

- **Pattern:** Single free-text agent
- **Agent label:** `synthesize:final-report`
- **Output:** Full research report (`run-report.md`)

## Source Funnel

```
66 raw sources found across 7 searches
        │
        ▼
41 unique sources after title-based deduplication
        │
        ▼
18 sources deep-read via pipeline
        │
        ▼
1 cross-check agent synthesizing all findings
        │
        ▼
1 synthesis agent writing the final report
```

## Concurrency Pattern

```
Phase 1:  parallel()   ──── 7 agents run simultaneously
Phase 2:  pipeline()   ──── 18 agents, item A can be fetching while item B is still queued
Phase 3:  agent()      ──── 1 structured-output agent (cross-check)
Phase 4:  agent()      ──── 1 free-text agent (synthesis)
```

The `pipeline()` pattern in Phase 2 means there is no barrier — each source is fetched as soon as a concurrency slot is free, rather than waiting for all Phase 1 results to be processed first.
