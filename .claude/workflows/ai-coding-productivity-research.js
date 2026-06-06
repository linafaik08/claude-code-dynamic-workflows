
export const meta = {
  name: 'ai-coding-productivity-research',
  description: 'Research empirical studies on AI coding assistants and developer productivity',
  phases: [
    { title: 'Search', detail: 'Fan-out searches across multiple angles and sources' },
    { title: 'Fetch', detail: 'Deep-read primary sources and extract findings' },
    { title: 'Verify', detail: 'Cross-check claims across studies' },
    { title: 'Synthesize', detail: 'Produce final report with agreements and disagreements' },
  ],
}

const SEARCH_QUERIES = [
  { key: 'github-copilot-rct', q: 'GitHub Copilot developer productivity randomized controlled trial empirical study 2023 2024 2025' },
  { key: 'ai-pair-programming-meta', q: 'AI pair programming productivity meta-analysis systematic review empirical evidence' },
  { key: 'copilot-field-study', q: 'Copilot field study software engineers productivity measurement code quality' },
  { key: 'llm-coding-negative', q: 'AI coding assistant developer productivity null result negative finding study 2024 2025' },
  { key: 'metr-uplift', q: 'METR AI software engineering task performance benchmark study 2024 2025' },
  { key: 'economic-ai-productivity', q: 'AI tools software developer productivity economic study output measurement 2024 2025' },
  { key: 'code-quality-ai', q: 'AI code assistant code quality bugs technical debt empirical study 2023 2024 2025' },
]

const FINDINGS_SCHEMA = {
  type: 'object',
  required: ['sources'],
  properties: {
    sources: {
      type: 'array',
      items: {
        type: 'object',
        required: ['title', 'authors', 'year', 'methodology', 'key_findings', 'limitations', 'url_or_doi'],
        properties: {
          title: { type: 'string' },
          authors: { type: 'string' },
          year: { type: 'string' },
          methodology: { type: 'string' },
          key_findings: { type: 'array', items: { type: 'string' } },
          productivity_effect: { type: 'string' },
          effect_size: { type: 'string' },
          funding_source: { type: 'string' },
          limitations: { type: 'array', items: { type: 'string' } },
          url_or_doi: { type: 'string' },
        },
      },
    },
  },
}

const CROSSCHECK_SCHEMA = {
  type: 'object',
  required: ['agreements', 'disagreements', 'unresolved'],
  properties: {
    agreements: {
      type: 'array',
      items: {
        type: 'object',
        required: ['claim', 'supporting_studies', 'confidence'],
        properties: {
          claim: { type: 'string' },
          supporting_studies: { type: 'array', items: { type: 'string' } },
          confidence: { type: 'string' },
        },
      },
    },
    disagreements: {
      type: 'array',
      items: {
        type: 'object',
        required: ['claim', 'study_a', 'study_b', 'nature_of_conflict'],
        properties: {
          claim: { type: 'string' },
          study_a: { type: 'string' },
          study_b: { type: 'string' },
          nature_of_conflict: { type: 'string' },
          possible_explanation: { type: 'string' },
        },
      },
    },
    unresolved: { type: 'array', items: { type: 'string' } },
  },
}

log('Phase 1: Fanning out across 7 search angles in parallel...')

const searchResults = await parallel(SEARCH_QUERIES.map(sq => () =>
  agent(
    `Search the web for empirical research on: "${sq.q}".
    Focus on peer-reviewed papers, preprints (arXiv, SSRN), and rigorous industry studies — not blog posts or opinion pieces.
    For each study found, extract: full title, authors, year, methodology, key quantitative findings, funding source, and URL/DOI.
    Return results as a JSON object with a "sources" array.`,
    { label: `search:${sq.key}`, phase: 'Search', schema: FINDINGS_SCHEMA }
  )
))

const allSources = searchResults.filter(Boolean).flatMap(r => r.sources || [])
log(`Found ${allSources.length} raw sources. Deduplicating...`)

const seen = new Set()
const uniqueSources = allSources.filter(s => {
  const key = s.title.toLowerCase().replace(/\s+/g, '-').slice(0, 60)
  if (seen.has(key)) return false
  seen.add(key)
  return true
})

log(`${uniqueSources.length} unique sources. Deep-reading top sources...`)

phase('Fetch')

const enriched = await pipeline(
  uniqueSources.slice(0, 18),
  async (source) => {
    if (!source.url_or_doi || source.url_or_doi === 'unknown') return source
    const result = await agent(
      `Fetch and read this source carefully:
      Title: "${source.title}"
      Authors: ${source.authors}
      URL/DOI: ${source.url_or_doi}

      Extract from the actual content:
      1. Exact methodology (RCT, observational, survey, lab experiment, field study)
      2. Sample size and who participated
      3. Specific quantitative findings with numbers, percentages, effect sizes
      4. What tasks and contexts were studied
      5. Limitations acknowledged by authors
      6. Who funded the study
      
      Return as JSON with one entry in the "sources" array with enriched details.`,
      { label: `fetch:${source.title.slice(0, 35)}`, phase: 'Fetch', schema: FINDINGS_SCHEMA }
    )
    return (result && result.sources && result.sources[0]) ? result.sources[0] : source
  }
)

const validSources = enriched.filter(Boolean)
log(`Deep-read ${validSources.length} sources. Running cross-check...`)

phase('Verify')

const crosscheck = await agent(
  `Rigorously cross-check findings from these empirical studies on AI coding assistant productivity:

  ${JSON.stringify(validSources, null, 2)}

  For each major claim (speed improvements, code quality, satisfaction, experienced vs novice, lab vs field divergence):
  - Which studies agree and with what confidence?
  - Which studies disagree, and WHY (methodology? population? tasks? funding bias?)
  - What remains unresolved?
  
  Be skeptical of vendor-funded studies. Flag lab studies that may not generalize to production work.
  Return structured JSON.`,
  { label: 'crosscheck:all-findings', phase: 'Verify', schema: CROSSCHECK_SCHEMA }
)

phase('Synthesize')

const report = await agent(
  `Write a rigorous, balanced research report on whether AI coding assistants make developers more productive.
  
  SOURCES (${validSources.length} studies):
  ${JSON.stringify(validSources, null, 2)}
  
  CROSS-CHECK RESULTS:
  ${JSON.stringify(crosscheck, null, 2)}
  
  Structure:
  
  ## Executive Summary
  3-4 sentences on what the evidence shows, with calibrated uncertainty.
  
  ## Key Studies
  For each major study: what was measured, how, findings, who funded it, credibility notes.
  
  ## Where Studies Agree
  Claims supported by multiple independent studies, with confidence levels and citations.
  
  ## Where Studies Disagree
  Genuine conflicts, with analysis of why findings diverge (methodology, population, task type, funding).
  
  ## Methodological Concerns
  Vendor funding, lab vs field gaps, sample sizes, selection bias, measurement validity issues.
  
  ## Open Questions
  Gaps in the literature, long-term effects, underrepresented developer populations.
  
  ## Bottom Line
  What a careful reader should conclude from the current evidence base.
  
  Be precise — cite studies by name with specific numbers. Flag uncertainty. Do not overstate confidence. Markdown format.`,
  { label: 'synthesize:final-report', phase: 'Synthesize' }
)

return { report, source_count: validSources.length, crosscheck }
