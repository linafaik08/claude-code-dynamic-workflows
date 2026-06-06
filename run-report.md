# AI Coding Assistants and Developer Productivity: A Research Synthesis

---

## Executive Summary

The empirical evidence on whether AI coding assistants make developers more productive is genuinely mixed, and the direction of the effect depends critically on who is using the tools, what tasks they are performing, and what outcome is measured. Across 18 studies reviewed, a consistent finding emerges: less-experienced developers measurably benefit, with productivity gains of 26–67% on volume metrics in controlled and quasi-experimental settings. For experienced developers working in large, mature codebases, the evidence is far more contested — one rigorous field RCT (Becker et al. 2025) found a statistically significant 19% slowdown, while the largest multi-firm RCT (Cui et al. 2025) found a 26% increase in completed tasks. Quality metrics, when examined by independently-funded researchers, consistently show degradation: elevated code complexity, more static analysis warnings, and higher security vulnerability rates in AI-generated code. Developer satisfaction improves robustly across almost all studies, but this reliably diverges from objective output measures, sometimes dramatically.

---

## Key Studies

### Peng et al. 2023 — "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot"
**What was measured:** Time to complete an isolated HTTP server implementation task in JavaScript.
**How:** Randomized controlled trial. 95 developers recruited, 70 completed both task and survey; 35 in each condition. Treatment group received Copilot access plus a 1-minute introductory video. Automated test suite scored correctness.
**Key finding:** The Copilot group completed the task in 71 minutes versus 161 minutes for controls — a 55.8% faster completion time (p=0.0017, 95% CI [21%, 89%]). Task success rates were 7 percentage points higher for Copilot users but not statistically significant. Both groups estimated their own speedup at approximately 35%, substantially underestimating the measured 55.8%.
**Funding:** Two of four authors are GitHub employees; study was conducted by Microsoft Research and MIT Sloan. No external grant disclosed.
**Credibility notes:** The RCT design is sound, but the task was deliberately simple and isolated — a greenfield implementation in JavaScript with no existing codebase to navigate. The sample skewed toward less-experienced developers (primarily aged 25–34 from India and Pakistan) and attrition from 95 to 70 participants introduces selection concerns. The conflict of interest from GitHub-affiliated co-authors is not formally disclosed. This study likely represents a ceiling estimate for AI assistance in favorable conditions.

---

### Cui et al. 2025 — "The Effects of Generative AI on High-Skilled Work: Evidence from Three Field Experiments with Software Developers"
**What was measured:** Weekly completed pull requests, commits, and builds in real workplace settings.
**How:** Three large-scale RCTs at Microsoft (n=1,746), Accenture (n=320), and an anonymous Fortune 500 electronics manufacturer. Treatment was GitHub Copilot access. Two-stage least squares IV regression, instrumenting Copilot adoption with treatment assignment, with developer and week fixed effects.
**Key findings:** Pooled across 4,867 developers, Copilot usage increased completed pull requests by 26.08% (SE 10.3%), commits by 13.55% (SE 10.0%), and weekly builds by 38.38% (SE 12.55%). Short-tenure developers gained 27–39% on output metrics versus 8–13% for long-tenure developers. Junior developers gained 21–40% versus 7–16% for seniors. Adoption plateaued below 100%, with roughly 30–40% of engineers never trying the product.
**Funding:** MIT GenAI initiative; data and operational support from Microsoft, GitHub, and Accenture, who also funded and ran the experiments as part of their ordinary business operations.
**Credibility notes:** This is the largest real-world RCT of AI coding tools by sample size. The IV design appropriately addresses non-compliance. However, all three organizations had commercial interests in a positive result, the study was registered after the experiments were underway (post-registration only), and productivity is measured entirely through GitHub activity metrics that may not capture full developer output.

---

### Becker et al. 2025 — "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity"
**What was measured:** Time to complete real open-source repository tasks (bug fixes, features, refactors) nominated by the developers themselves.
**How:** Within-subjects RCT. 16 experienced open-source developers, 246 tasks drawn from their own mature repositories (averaging 22,000+ GitHub stars, 1+ million lines of code). Tasks randomly assigned to AI-allowed (Cursor Pro with Claude 3.5/3.7 Sonnet) or AI-disallowed conditions. Developers recorded screens and self-reported time. Log-linear statistical model; 20 robustness checks.
**Key findings:** AI tools increased task completion time by 19% on average (developers were slower with AI than without). The 95% confidence interval for the slowdown was approximately -40% to -2%, confirming the direction. Developers predicted 24% speedup pre-study and believed they were 20% faster post-study despite the measured slowdown. Three quarters of participants experienced reduced performance. Code quality was rated identical in both conditions.
**Funding:** METR (Model Evaluation and Threat Research), a nonprofit that explicitly does not accept funding from AI companies.
**Credibility notes:** This is the only study in this corpus funded entirely independently of AI vendors that uses a clean RCT design on software development tasks. The sample is small (n=16), and the setting may be "unusually hard for AI": mature, large codebases with strict standards. The results were robust across 20 contextual specifications and multiple statistical approaches. The perception-reality gap documented here is among the most striking findings in the entire literature.

---

### Gambacorta et al. 2024 — "Generative AI and Labour Productivity: A Field Experiment on Coding"
**What was measured:** Lines of code produced over 12 weeks at Ant Group.
**How:** Quasi-experimental difference-in-differences with propensity score matching (nearest-neighbor, caliper 0.0001). Treatment group: 335 programmers in two departments given access to CodeFuse (Ant Group's LLM coding assistant). Control group: 884 programmers in other departments. Seven two-week observation periods (three pre-treatment, four post-treatment).
**Key findings:** Overall 55% productivity increase (log lines of code) for treated versus matched controls. Junior programmers (1 year or less experience) showed 67% gains; senior programmers' effect was positive but not statistically significant. Senior programmers used the LLM approximately 70% less frequently. Each additional year of experience reduced AI code requests by 13%.
**Funding:** Bank for International Settlements (BIS). One co-author discloses an employment relationship with Ant Group.
**Credibility notes:** The BIS affiliation provides some independence from AI vendors. Lines of code is an acknowledged imperfect metric. The single-firm, single-country (China) setting limits generalizability.

---

### Xu et al. 2024 — "AI-Assisted Programming Decreases the Productivity of Experienced Developers by Increasing the Technical Debt and Maintenance Burden"
**What was measured:** Commits, pull requests, PR rework rates, and code volume across Microsoft-owned open-source repositories before and after GitHub Copilot's June 2021 technical preview launch.
**How:** Quasi-experimental DiD exploiting Copilot's language endorsement as an instrument. 12 months pre- and 12 months post-launch. Fixed-effects regression. Robustness via Coarsened Exact Matching and Oster delta sensitivity analysis (delta=7.82).
**Key findings:** Core contributors (top 25% by pre-treatment commits) experienced -19% in commit productivity and +6.5% more code reviewed. Peripheral contributors (bottom 75%) increased commits by 43.5% and PRs by 17.7%. Project-level PR rework (technical debt proxy) increased 2.4%.
**Funding:** Tilburg University, Netherlands. No external funding disclosed.
**Credibility notes:** One of the few independently-funded studies examining experienced developer outcomes specifically. The Oster delta analysis provides strong evidence against unobserved confounders. Key limitation: Copilot usage could not be measured at the individual level — exposure was inferred from repository programming language.

---

### He et al. 2025 — "Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects"
**What was measured:** Commits, lines added, static analysis warnings, cognitive code complexity, duplicated lines density — before and after Cursor AI adoption.
**How:** Staggered DiD with propensity score matching (1:3 nearest-neighbor). Primary estimator: Borusyak et al. (2024) imputation estimator. Secondary: Arellano-Bond dynamic panel GMM. Treatment: 806 repositories that committed .cursorrules configuration files. Control: 1,380 matched repositories. 20 months of observation (January 2024–August 2025).
**Key findings:** Cursor adoption caused a transient velocity surge — Month 1 commits +55.4%, lines added +281.3% — that largely dissipated by months 3–6. Persistent quality degradation: static analysis warnings +30.26%, cognitive complexity +41.64%, duplicated lines +7.03%, all p<0.001. A 100% increase in code complexity predicts a 64.5% fall in future lines added.
**Funding:** Carnegie Mellon University. No external funding disclosed.
**Credibility notes:** Multiple causal estimators and a 20-month observation window make this methodologically mature. The adoption signal (.cursorrules file) is an imperfect proxy for actual usage intensity. The temporal dynamic — early velocity, late quality-driven decay — provides a plausible mechanism for reconciling short-term positive results with longer-term concerns.

---

### Brynjolfsson, Li, and Raymond 2023/2025 — "Generative AI at Work"
**What was measured:** Customer support resolutions per hour, average handle time, customer sentiment, agent attrition.
**How:** Staggered DiD exploiting phased rollout of a GPT-3-based AI assistant to customer support agents. Two-way fixed effects validated with Sun-Abraham estimator and three alternative DiD estimators.
**Key findings:** AI assistance increased resolutions per hour by 15.2% overall. The lowest-skill quintile improved approximately 36%; the top skill quintile showed no significant effect. Agents with less than one month of tenure improved by approximately 0.7 resolutions/hour; those with more than one year of tenure showed no effect. Attrition for new agents declined by approximately 40%.
**Funding:** Stanford Digital Economy Lab. Published in the Quarterly Journal of Economics (2025).
**Credibility notes:** Not a coding study but the most rigorously analyzed field experiment in the corpus. The result — AI benefits novices, not experts — is the clearest and best-identified instance of this pattern in the literature.

---

### Pearce et al. 2022 — "Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions"
**What was measured:** Security vulnerability rates in Copilot-generated code across 18 CWE types.
**How:** Systematic automated evaluation using handcrafted CWE-targeted prompts fed to GitHub Copilot. CodeQL static analysis plus manual inspection. 1,689 programs generated and evaluated.
**Key findings:** 40.73% of all generated programs were vulnerable; 39.33% of top-scoring programs were vulnerable. C language programs had 50.29% vulnerability rates. Vulnerability rates ranged from 19% (cross-site scripting) to over 60% (path traversal, command injection).
**Funding:** NSF and ONR; all authors affiliated with NYU.
**Credibility notes:** The adversarial, handcrafted prompt design means the 40% figure represents vulnerability rates under targeted conditions, not base rates in naturalistic use. The model studied (August 2021 Copilot) has been substantially updated. No study measures real-world vulnerability rates in AI-assisted production code.

---

### Vaccaro, Almaatouq, and Malone 2024 — "When Combinations of Humans and AI Are Useful"
**What was measured:** Performance of human-AI combinations versus humans alone and AI alone across 74 studies, 106 experiments, and 370 effect sizes.
**How:** Pre-registered systematic review and three-level random-effects meta-analysis. Effect sizes computed as Hedges' g with robust variance estimation and Knapp-Hartung adjustment.
**Key findings:** Overall human-AI synergy was significantly negative (Hedges' g = -0.23, 95% CI [-0.39, -0.07], p=0.005). Human augmentation was positive (g=0.64). Task type was a significant moderator: decision tasks (85% of the corpus) showed negative synergy (g=-0.27); creation tasks showed positive synergy. When AI outperforms humans, combining them hurts (g=-0.54); when humans outperform AI, combining helps (g=+0.46).
**Funding:** Accenture Technology Convergence Fellowship; Toyota Research Institute; MIT; National Research Foundation Singapore.
**Credibility notes:** The most methodologically comprehensive evidence synthesis in this corpus. Key limitation: 85% of included studies involved decision tasks, not open-ended creation tasks like coding.

---

### Noy and Zhang 2023 — "Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence"
**What was measured:** Time on task and output quality for professional writing tasks among college-educated professionals.
**How:** Preregistered RCT. 444 participants; 50% randomly received ChatGPT access. Output quality rated by blinded professional evaluators on a 1–7 scale.
**Key findings:** ChatGPT reduced task time by 37% (0.83 SDs, p=0.000). Output quality increased by 0.45 SDs (p=0.000). Productivity inequality decreased. 68% of treated participants submitted ChatGPT's initial output without editing.
**Funding:** Emergent Ventures; NSF Graduate Research Fellowship.
**Credibility notes:** The preregistration and blinded quality evaluation make this one of the most credible quality-focused studies. The task domain (professional writing, not coding) limits direct applicability, but the results are frequently cited alongside coding studies.

---

## Where Studies Agree

### 1. Less-experienced developers benefit more than experienced ones
**Confidence: HIGH**

This is the most robustly replicated finding across the corpus. Peng et al. 2023, Cui et al. 2025, Gambacorta et al. 2024, Ziegler et al. 2024, Xu et al. 2024, and Brynjolfsson et al. 2023/2025 all find the same directional result across different outcome metrics (task completion time, pull requests, commits, lines of code, resolutions per hour), different industries, and funding sources ranging from vendor-affiliated to fully independent.

The important caveat from Xu et al. 2024 is that novice gains may be partially financed by increased maintenance burdens on expert reviewers — raising questions about whether the aggregate organizational effect is as positive as individual-level novice gains suggest.

### 2. Developer satisfaction improves robustly, even when objective output does not
**Confidence: HIGH**

Across almost every study that measured both subjective and objective outcomes, developer satisfaction increased. Butler et al. 2024 found large subjective improvements alongside null results on all six objective telemetry metrics — the clearest demonstration of the dissociation. Satisfaction is not a reliable proxy for output.

### 3. Self-reported productivity gains substantially diverge from objectively measured ones
**Confidence: HIGH**

Becker et al. 2025 found developers predicted a 24% speedup and believed they were 20% faster post-study, despite experiencing an actual 19% slowdown — a gap of approximately 40 percentage points. Butler et al. 2024 and Martinez-Fernandez et al. 2025 show similar dissociations. Survey-only studies should be interpreted with caution because of this documented divergence.

### 4. Volume metrics increase in most real-world deployments
**Confidence: MEDIUM**

Volume gains (commits, pull requests, lines of code) are reasonably consistent: Cui et al. 2025 (+26% PRs), Gambacorta et al. 2024 (+55% LOC), He et al. 2025 (+28% lines added), Xu et al. 2024 (+17% LOC), Kumar et al. 2025 (+28% code shipped). The confidence is not higher because volume metrics are imperfect proxies for useful work, and He et al. 2025 shows that volume gains can coexist with simultaneous quality degradation that suppresses future velocity.

### 5. AI-generated code carries measurable security risk
**Confidence: MEDIUM-HIGH**

Pearce et al. 2022 found ~40% of Copilot-generated programs in targeted security scenarios were vulnerable. He et al. 2025 found +30.26% static analysis warnings after Cursor adoption. No study in this corpus shows AI assistance improves security posture or reduces bug density.

---

## Where Studies Disagree

### Disagreement 1: Does AI make developers faster at completing software tasks?

**Peng et al. 2023** (lab RCT, n=70, GitHub/Microsoft-affiliated): +55.8% faster (p=0.0017, 95% CI [21%, 89%]) on an isolated greenfield task.

**Becker et al. 2025** (field RCT, n=16, METR-funded, no AI company funding): -19% slower (95% CI approximately -40% to -2%) on real tasks in mature open-source repositories averaging 1+ million lines of code.

**Analysis:** The 95% confidence intervals do not overlap — this is a genuine sign reversal, not statistical noise. Most likely explained by: (1) task complexity — fresh isolated task vs. mature codebase requiring heavy context, (2) developer experience level, (3) funding source, and (4) the fact that LLMs excel at generating code from scratch but struggle with navigating large existing systems.

### Disagreement 2: Does AI increase productivity in real workplace field settings?

**Cui et al. 2025** (three field RCTs, n=4,867): +26.08% completed pull requests, statistically significant, over 2–8 months.

**Butler et al. 2024** (field RCT at Microsoft, n=228): No statistically significant effect on any of six objective telemetry metrics over three weeks.

**Analysis:** Both are RCTs at Microsoft with GitHub Copilot. The most plausible explanation is study duration: Butler et al. ran for only 3 weeks, and the authors cite prior research suggesting an 11-week threshold before measurable output changes emerge. This disagreement is probably more apparent than real — resolved by the temporal dimension rather than reflecting genuinely contradictory equilibria.

### Disagreement 3: Does AI assistance improve code quality?

**Noy and Zhang 2023** (preregistered online RCT, n=444, ChatGPT on professional writing): Output quality +0.45 SDs as assessed by blinded professional evaluators.

**Pearce et al. 2022** (lab security audit, NYU, GitHub Copilot): ~40% of generated code programs contained security vulnerabilities.

**Analysis:** The conflict is primarily one of domain and quality dimension — AI may improve subjective writing quality while degrading code security posture. Both results can be simultaneously true.

### Disagreement 4: What is the net productivity effect at the project level?

**Gambacorta et al. 2024** (BIS-funded, n=1,219): +55% lines of code produced overall; statistically significant.

**Martinez-Fernandez et al. 2025** (Norwegian Research Council, n=39): No statistically significant change in commit-based activity; Spearman rho=0.17 (p=0.40).

**Analysis:** The most parsimonious explanation is that Martinez-Fernandez was severely underpowered (n=39) and studied a complex public-sector IT context where AI assistance provides less marginal benefit than standardized coding at scale. Severe self-selection bias (Copilot adopters were already twice as active before adoption) further complicates interpretation.

### Disagreement 5: Do AI tools produce a net organizational benefit given quality costs?

**Xu et al. 2024** (Tilburg University): Core experts lost 19% in commit productivity; peripheral novices gained 43.5%; project-level PR rework increased 2.4%.

**He et al. 2025** (Carnegie Mellon): Short-term velocity surged but persistent quality degradation (+30–41% in complexity and warnings) suppressed future velocity.

**Analysis:** These two independently-funded studies are not in conflict with each other — they are in conflict with the majority of vendor-funded positive findings that use short-term output volume as the primary metric. The selection of outcome metric is not neutral: studies measuring short-term individual output volume find gains; studies measuring code quality over longer horizons find costs.

---

## Methodological Concerns

**Vendor funding dominates the positive results.** The five studies finding the largest positive effects are either produced by GitHub/Microsoft employees or run with substantial firm data and operational support from the companies whose products are under study. The three studies finding null or negative results for experienced developers were funded by a nonprofit explicitly excluding AI company funding, a European university with no disclosed commercial interests, and Microsoft Research studying its own product with a null result. This pattern warrants skepticism about positive point estimates from vendor-funded sources.

**Lab versus field gap is steep.** Peng (lab): +55.8%. Cui (field, mixed population): +26%. Becker (field, experienced developers, mature codebases): -19%. Lab studies select AI-favorable tasks and AI-favorable populations.

**Volume metrics are the wrong yardstick.** Lines of code, commits, and pull requests can be inflated by AI-generated boilerplate. He et al. 2025 shows +281% lines added in Month 1 alongside persistent quality degradation — volume and value come apart.

**Study durations are often too short.** Butler et al. ran 3 weeks. He et al. found velocity decay only emerging at months 3–6 of a 20-month study. Short studies capture adoption friction or honeymoon effects, not equilibria.

**Self-selection in observational studies.** Martinez-Fernandez et al. found Copilot adopters were already twice as active as non-users before adoption (p<0.00555), making the counterfactual impossible to recover without experimental assignment.

---

## Open Questions

1. **Experienced developers in large production codebases** — the most economically significant population, with the fewest rigorous independent studies
2. **Whether accumulated technical debt consistently erodes early velocity gains** — He et al. 2025 suggests yes, but needs replication
3. **Real-world CVE rates** in AI-assisted vs. non-AI-assisted production code — no study has measured this
4. **Whether sufficient tool experience reverses the expert slowdown** — the one 50+ hour Cursor user in Becker et al. showed a speedup; unexplored at scale
5. **Team-level and collaborative effects** — virtually every study measures individual developer output; effects on knowledge transfer, institutional knowledge, and team coordination are empirically unexplored
6. **Long-run labor market and wage effects** in software development — flagged by Brynjolfsson et al., not yet measured

---

## Bottom Line

**What the evidence supports with reasonable confidence:**

AI coding assistants measurably increase productivity for less-experienced developers on well-defined tasks in controlled or quasi-experimental settings. Effect sizes are large (26–67% by volume metrics across multiple studies), directionally consistent, and replicated across diverse funding sources, geographies, and methodologies. This is the most robust finding in the literature.

AI tools reliably improve developer satisfaction and reduce perceived cognitive load, even when objective output does not increase.

Short-term code volume increases in real-world deployments.

**What the evidence does not support:**

The claim that AI coding assistants make experienced developers working in complex real-world codebases more productive is not yet supported by independent evidence at adequate scale. Becker et al. 2025 — the only fully independently-funded RCT of software development productivity — found a 19% slowdown for this population.

**The honest calibrated conclusion:** AI coding assistants appear to function as significant productivity accelerators for developers learning their craft, and as tools of uncertain net benefit — with a credible possibility of net harm — for expert developers in complex production environments. The appropriate degree of organizational enthusiasm should be calibrated accordingly. The most important open question — whether long-run quality costs erode volume gains — has one study suggesting yes (He et al. 2025) and has not been independently replicated.
