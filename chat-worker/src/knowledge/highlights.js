// Structured project narratives for work that is NOT already written up on the
// site. Site projects (src/lib/projects.js) are pulled in automatically by
// ./index.js, so don't duplicate them here.
//
// Each entry gives the bot enough to explain the problem, her contribution,
// the technical considerations, and the outcome. Only state what is true.

/**
 * @typedef {Object} Highlight
 * @property {string} title
 * @property {string} context
 * @property {string} problem
 * @property {string[]} contribution
 * @property {string[]} [considerations]
 * @property {string[]} outcome
 * @property {string[]} [caveats]
 */

/** @type {Highlight[]} */
export const highlights = [
  {
    title: "CDLLife SEO job platform",
    context:
      "SvelteKit job platform for trucking jobs, built to be discoverable in search.",
    problem:
      "Job listings needed to be indexable at scale and show up in Google Jobs, replacing a previous Jobiak implementation.",
    contribution: [
      "Contributed to the SvelteKit platform serving approximately 38,000 SEO-indexable job pages.",
      "Implemented sitemap generation and Google Jobs integration to support search engine discovery.",
      "Helped replace the previous Jobiak implementation with the new platform.",
    ],
    considerations: [
      "Rendering and page performance at tens of thousands of pages.",
      "Structured data and sitemaps that search engines can consume reliably.",
    ],
    outcome: ["Lighthouse scores of 100 on the relevant optimized pages."],
  },
  {
    title: "Quick Hitter lead validation",
    context:
      "Quick Hitter lead intake, where legitimate driver leads were being incorrectly classified as unqualified.",
    problem:
      "A regex-based validation rule incorrectly flagged normal driver names as invalid, causing legitimate leads to be removed from the pipeline.",
    contribution: [
      "Investigated the validation behavior against real lead data and traced the issue to regex evaluation occurring before whitespace was trimmed.",
      "Corrected the validation logic so legitimate names were no longer incorrectly rejected.",
    ],
    outcome: [
      "Reduced validation false positives by roughly 75 to 80 percent.",
      "The overall unqualified-lead rate fell from 32.77% to 24.23% over the following three months.",
      "Estimated recovery of approximately 3,000 valid leads per month.",
    ],
  },
  {
    title: "Platform modernization",
    context:
      "Legacy systems that needed upgrades without breaking production dependencies.",
    problem:
      "Old runtimes and tooling limited maintainability, build reliability, and what the team could adopt.",
    contribution: [
      "Contributed to a Node.js 10 to Node.js 20 migration.",
      "Worked on a TypeScript 2.6 to TypeScript 5.9 modernization.",
      "Led a SvelteKit-to-Next.js migration touching more than 70 files.",
      "Improved CI/CD workflows and fixed build and deployment reliability issues.",
    ],
    considerations: [
      "Balancing maintainability with production dependencies that could not all move at once.",
    ],
    outcome: [
      "Moved legacy application infrastructure toward supported Node.js and TypeScript versions.",
      "Completed a SvelteKit-to-Next.js migration spanning more than 70 files.",
      "Improved build and deployment reliability as part of the modernization work.",
    ],
  },
  {
    title: "AI-powered workflows and the MCP question",
    context:
      "AI features integrated into existing applications, some on legacy Node.js environments.",
    problem:
      "Add LLM capabilities in a way that is reliable, validated, and fits existing systems.",
    contribution: [
      "Built AI-powered analysis workflows using OpenAI and Anthropic APIs.",
      "Worked on LLM output processing, validation, and structured data pipelines.",
      "Integrated AI capabilities into existing applications.",
      "Evaluated direct LLM integration versus MCP-based approaches, weighing whether the extra abstraction justified its complexity and operating cost.",
    ],
    considerations: [
      "Legacy Node.js compatibility as an architectural constraint.",
      "Keeping deterministic logic deterministic and using the model only where interpretation actually helps.",
      "Validating model output before it reaches downstream systems.",
    ],
    outcome: [
      "Working AI features with defined boundaries and validated outputs.",
    ],
  },
  {
    title: "SMS deliverability ledger",
    context:
      "A deliverability ledger designed to provide better visibility into SMS delivery outcomes.",

    problem:
      "The historical dataset contained approximately 2,772,975 lifetime messages, with 539,931 classified as errors (about 19.5%). The existing system lacked reliable visibility into how those outcomes were being recorded.",
    contribution: [
      "Built and backfilled the deliverability ledger in development, then verified its behavior against historical message data.",
      "Identified and corrected multiple issues before production enablement, including Twilio synchronization, code-tier handling, suppression windows, and strike-clearing logic.",
    ],
    outcome: [
      "Issues found and fixed in development and verification, before production enablement.",
    ],
    caveats: [
      "These were pre-production findings, not production incidents.",
      "Do not attach a financial value to them.",
    ],
  },
  {
    title: "This portfolio and its chatbot",
    context: "Her personal engineering portfolio at liamaggiorotto.com.",
    problem: "Show how she thinks and works, not only what she has used.",
    contribution: [
      "Built the site (SvelteKit, Tailwind, static hosting) and this chatbot.",
      "The chatbot runs on a small separate API, with its knowledge kept apart from its behavior prompt so facts can change without touching behavior.",
    ],
    outcome: ["A portfolio visitors can question directly."],
  },
];
