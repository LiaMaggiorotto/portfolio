export const projects = [
  {
  slug: 'cdlcp-post-apply-leadflow',
  featured: true,
  title: 'Post-Apply Lead Routing Engine',
  shortDescription:
    'Designed and built a weighted A/B routing engine with sticky lead assignment, per-client feature flags, server-side validation, a full admin UI, and a 37-case test suite, rolled out live per client with the legacy flow suppressed on a win, and a one-flag rollback if anything looked wrong.',
  longDescription: `Most routing systems are a flag and a coin flip. This one needed to be sticky, auditable, weighted, and safe to roll back across clients with different configurations running in production simultaneously.

I designed the full architecture: a flow registry plus a weighted-bucket router, where a single roll per lead assigns it to a flow using cumulative percentage buckets, with legacy filling whatever's left over. In practice that meant a 20/80 split, sending a fifth of leads to a new, optionally customizable flow while legacy held the rest as the comparison baseline. The registry was built so adding the next flow is a one-line entry, not a new system. Per-client feature flags let the business enable or disable the experiment independently for each account without a deploy. A migration script handled backfilling existing records cleanly, and the admin UI gave non-engineers visibility into routing state and performance (click-through rate, full-app applies) without needing to touch the database.

This wasn't a shadow deployment: once a lead rolled into a custom flow, a listener actively suppressed the legacy flow for that lead, so the split had a real, immediate effect on production traffic. The safety came from the engineering around that change, not from the change being inert: server-side validation rejected any client config whose enabled-flow weights exceeded 100%, sticky assignment meant a lead's flow was locked in once decided, and the per-client feature flag was a one-line, no-deploy rollback if a client's numbers looked wrong. A 37-case Mocha spec suite covered assignment math, stickiness, flag evaluation, and config validation before any of it touched real leads. This is the kind of system design work I'm drawn to: a real behavioral change, made safe by the guardrails around it rather than by avoiding the change.`,
  techStack: ['Node.js', 'Express', 'MongoDB', 'Mocha', 'SvelteKit'],
  imgSrc: '/images/lead-routing-engine.svg',
  images: [],
  liveUrl: null,
  githubUrl: null,
},
{
  slug: 'cdlconnect-pro',
  featured: true,
  title: 'CDLConnect Pro: Recruiter Analytics Dashboard',
  shortDescription:
    'Contributed across the full stack of a production recruiter analytics platform, implementing role-based access control, god view dashboards, BigQuery-backed data pipelines, and post-launch stabilization across 168 commits.',
  longDescription: `CDLConnect Pro is the analytics layer that recruiters and clients use to measure driver pipeline performance: a high-stakes dashboard where data accuracy and access control directly affect business decisions.

My work spanned the full stack across two major release cycles. On the frontend, I helped build the god view dashboard and recruiter filter system in SvelteKit, giving our team cross-account visibility with scoped permissions. I built the data visualizations throughout with D3, so recruiters and clients alike could read pipeline performance at a glance. On the backend, I implemented role-based access control across API routes and hardened data pipeline reliability with retry logic and crash guards. Precomputed nightly pipelines replaced expensive on-demand BigQuery queries, reducing load and improving dashboard response times.

Post-launch, I owned stabilization across 168 commits, the kind of sustained ownership that follows a major release when the real edge cases emerge. That included parallelizing key pipeline functions, reconfiguring CI/CD to unblock a deployment blocked by unrelated test script failures, and conducting security audits on new API routes. I also reviewed PRs exceeding 5,000 lines of changes, providing architectural guidance across frontend, backend, and data systems.`,
  techStack: ['SvelteKit', 'TypeScript', 'D3.js', 'BigQuery', 'Node.js', 'MongoDB', 'SQL', 'CSS', 'Tailwind CSS'],
  imgSrc: '/images/cdlconnect_pro.webp',
  ogImage: '/images/cdlconnect_pro-og.jpg',
  images: [],
  liveUrl: 'https://pro.cdlconnect.io',
  githubUrl: null,
},
{
  slug: 'ai-post-analysis-pipeline',
  featured: true,
  title: 'AI-Powered Post Analysis Pipeline',
  shortDescription:
    'Built a production LLM pipeline classifying ~33K mobile app posts using GPT-4o-mini, with SHA-256 caching, token optimization, strict output validation, and partial MongoDB indexes, engineered within Node v10 constraints.',
  longDescription: `The mobile app had tens of thousands of user posts with no structured classification: no way to surface quality content, flag problems, or feed downstream systems. I designed and built a fire-and-forget pipeline to fix that, using GPT-4o-mini to classify posts at scale without blocking the application layer.

The architecture prioritized cost and reliability: SHA-256 content hashing to skip reprocessing identical posts, token-optimized prompts to minimize API spend, and strict output validation to catch malformed model responses before they touched the database. Partial MongoDB indexes kept query performance tight on a growing collection, and processing ran asynchronously so classification never blocked the application layer.

Each classification carried the model's own confidence score. Posts that fell below a set threshold were surfaced in the mobile admin panel for manual review instead of flowing downstream unchecked, a human-in-the-loop safeguard against the pipeline silently trusting its weakest calls.

The entire thing was engineered within Node v10 constraints, which meant no OpenAI SDK: raw HTTPS requests only. That constraint forced a cleaner separation between transport, parsing, and business logic than the SDK would have encouraged. The pipeline processed the full backlog and new posts, feeding classification data into downstream features.`,
  techStack: ['Node.js', 'MongoDB', 'OpenAI API', 'TypeScript'],
  imgSrc: '/images/ai-post-analysis-pipeline.svg',
  images: [],
  liveUrl: null,
  githubUrl: null,
},

{
  slug: 'cdl-job-landing-pages',
  featured: true,
  title: 'High-Performance CDL Job Landing Pages',
  shortDescription:
    'Replaced a costly third-party job listing service with an in-house SvelteKit system delivering Lighthouse 100 SEO-optimized pages, structured data, automatic sitemaps, and in-memory caching at scale.',
  longDescription: `The platform was paying a third-party vendor for job listing pages it had no control over: limited SEO configuration, no ability to iterate on structure, and a recurring cost with no ceiling. I designed and built a replacement from scratch.

The system uses SvelteKit's server-side rendering to generate fully optimized pages for thousands of CDL job listings, each with JSON-LD structured data for Google Jobs, auto-generated sitemaps, and in-memory caching to reduce database pressure under production traffic. URL structure, metadata strategy, and content templates were defined in close collaboration with the SEO team.

The result: Lighthouse 100 on performance, the vendor contract eliminated, and measurably improved organic search rankings tracked through Search Console post-launch. The system has run in production without incident since launch and serves as the primary organic acquisition surface for the platform.`,
  techStack: ['SvelteKit', 'Node.js', 'MongoDB', 'SEO', 'JSON-LD'],
  imgSrc: '/images/joblist.webp',
  ogImage: '/images/joblist-og.jpg',
  images: [],
  liveUrl: 'https://cdllife.com/jobslist',
  githubUrl: null,
},
{
  slug: 'cdllife-copilot',
  featured: true,
  title: 'CDLLife Copilot: Driver Job Application Portal',
  shortDescription:
    'Took ownership of a SvelteKit 2 driver portal after more than a year in development, with two weeks to get it production ready. Hardened authentication, fixed a real verification security gap, and closed out the performance and UX work left before launch.',
  longDescription: `The portal had been in development for over a year across a multi-service system, a mobile API, a job board, an SSO provider, and lead generation infrastructure, when I took ownership with a two-week window to ship it. The work was mostly stabilization: finding what was still broken across services that had been built somewhat independently of each other.

The most important fix was a verification flaw. Phone numbers were being marked verified before the driver had actually confirmed the SMS code, so the system trusted a number nobody had proven they controlled. I re-architected the flow so verification status only updates after the code is confirmed. I also traced a race condition in the proxy layer, where a session token created mid-request wasn't available yet to the API calls that needed it, and fixed it with a cookie fallback.

One fix removed a 24-hour onboarding delay entirely: an endpoint that should have linked a new driver's account immediately had been disabled, so the system was falling back to a nightly cron job to do the same thing a day later. Re-enabling it, correctly, meant new drivers no longer waited a full day to get into their own account.

Past the backend work, I mapped how driver identity actually flows across three MongoDB collections (driver profiles, leads, and jobs) so the ownership model made sense end to end, then closed out the UX: pagination, filtering, modal transitions, empty states, and mobile navigation, the kind of polish a portal needs before real drivers depend on it.`,
  techStack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
  imgSrc: '/images/cdllife-copilot.svg',
  images: [],
  liveUrl: 'https://copilot.cdllife.com',
  githubUrl: null,
},
{
  slug: 'cosmic-flow',
  featured: true,
  title: 'Cosmic Flow: Mobile App Platform',
  status: 'In development',
  shortDescription:
    'An astrology and cycle-tracking mobile app I\'m building from the ground up, spanning a React Native client, Express API, MongoDB and Redis backend, Next.js admin, and shared design system in a TypeScript monorepo.',
  longDescription: `Cosmic Flow brings menstrual cycle tracking and astrology together in a mobile experience. I'm building it independently, owning everything from product architecture and data modeling through backend development, AI integration, and the supporting frontend infrastructure.

I started with the system design, working through requirements, entities, API structure, and infrastructure before moving into implementation. The resulting data model has seven core entities. Five are persisted in MongoDB, while two are derived and managed in Redis with TTLs. MongoDB is a required dependency at startup, but Redis is optional, allowing the API to continue operating if the cache becomes unavailable rather than treating an outage as a critical failure.

Authentication and security are built into the foundation. Phone and SMS verification sits behind a provider abstraction, keeping authentication providers independent of the API's route logic. Sensitive profile fields are encrypted at rest, API endpoints are rate limited, and authentication, token handling, and error handling have dedicated test coverage. That coverage has already caught a couple of issues early in development.

I'm also working through how AI should fit into reading generation. Not every part of a reading needs an LLM call: cycle phase is identified through deterministic logic, and its reference content, including symptoms, energy patterns, and rest considerations, is reusable rather than regenerated for each user. AI is reserved for the dynamic, interpretive work: reading current planetary placements against a sun sign and synthesizing that with cycle context into a cohesive reading. Rather than generating each user's reading on demand, I'm exploring an overnight batch process that prepares fresh sign-level interpretations several days ahead, providing a buffer if a generation run fails. Individual readings can then be assembled from that pre-generated content without requiring a new generation call on every request.

The frontend architecture is designed around shared foundations. The React Native app and Next.js admin will use the same design system, including reusable components, typography, themes, design tokens, and icons. Keeping those resources in shared packages means improvements can carry across both applications rather than being implemented twice.

The project is currently in its early implementation stages, with backend development taking priority before the full frontend buildout. I'm keeping the initial release focused on getting the core experience and underlying architecture right before expanding the feature set.`,
  techStack: ['React Native', 'Expo', 'TypeScript', 'Express', 'MongoDB', 'Redis', 'Next.js', 'shadcn/ui'],
  imgSrc: '/images/cosmic-flow.webp',
  ogImage: '/images/cosmic-flow-og.jpg',
  images: [],
  liveUrl: null,
  githubUrl: null,
},
{
  slug: 'cdllife-student-site',
  featured: false,
  title: 'CDLLife Student Site Revamp',
  shortDescription:
    'Owned a full revamp of CDLLife\'s student-facing driver-education hub: a Svelte site pulling live articles from partner-school WordPress feeds, a nightly-compiled school directory fed by marketing-entered Google Docs, and a custom analytics dashboard, with minimal product direction during a team rebuild.',
  longDescription: `## Overview

The student site needed a full rebuild to support a growing set of school partnerships, and I owned it largely on my own while the product team was being rebuilt mid-project, with no concise direction to work from.

## Content and data

Articles are pulled directly from CVTA's XML blog feed and from partner schools' WordPress RSS feeds, so partner content surfaces on the CDLLife side without manual syncing, a piece I found and built independently, without a spec to follow.

The school directory (80+ listings, filterable by certification type, class type, and location) is sourced differently: a marketing team member filled out each school's details in a Google Doc, which fed into the site's database through a nightly compile job, so content updates didn't require a deploy or direct database access from someone non-technical.

## Directory search

The existing directory filters were unreliable across multiple filter types, and the site lacked program-level detail. I rebuilt the filtering experience and introduced individual program displays.

The work included updating the data schema and TypeScript types to support program-level information, displaying carrier details alongside online and in-person training options, and extending the upload workflow to associate assets with individual programs.

I also replaced the broken location filtering with radius-based search. By combining a ZIP code lookup package with a geospatial query against school data, I enabled users to find schools within an actual search radius instead of relying on the previous, nonfunctional filtering behavior.

## Visibility

Once the new site shipped, marketing had no way to judge whether it was working. Before proposing any new tracking, I audited what was already there: the first-party cpix "Open Pixel" (ID-606028304) was already firing a pageload event on every page, with the data landing in BigQuery, so no new instrumentation was needed. While auditing it I mapped the site's whole tracking stack: cpix, TikTok, Meta, and Google pixels, all injected directly into the SvelteKit HTML shell rather than through npm packages.

The raw numbers needed real caveats attached before anyone could quote them, not after. Over a trailing 30-day sample, 208 pageload events came from about 178 distinct device/cookie ids, which I reported as "~178 unique devices/sessions" rather than people, since the id over-counts one person across devices and under-counts cleared cookies and ad-blocked pixels. Bot traffic was in the sample (bingbot showed up directly), so any credible number had to filter crawlers first. The pixel's own aid-update housekeeping events weren't visits and got excluded, and a reported "mobile" flag turned out to be unreliable: one sample row flagged mobile was a Windows desktop.

With the instrumentation audited and the caveats in hand, I delivered a Google Data Studio dashboard built on that same cpix data: total visits, unique visitors, traffic source, top landing pages, and traffic over time, with UTM campaign attribution landing cleanly for the newsletter/email student campaign, plus date-range filters the marketing team could run themselves instead of asking me for one-off pulls.`,
  techStack: ['Svelte', 'Node.js', 'Mongoose', 'RSS/XML Feeds', 'BigQuery', 'Google Data Studio'],
  imgSrc: '/images/student-site-home.webp',
  images: ['/images/student-site-directory.webp'],
  liveUrl: 'https://student.cdllife.com/',
  githubUrl: null,
},
{
  slug: 'legacy-node-api-modernization',
  featured: false,
  title: 'Legacy Node.js API Modernization',
  shortDescription:
    'Upgraded two production APIs off Node.js 10: a mobile API to Node 20 with a TypeScript 2.6 to 5.9 overhaul across ~160 files and ~1,000 imports, and a lead-generation API to Node 16 using an incremental strategy after an earlier Node 18 attempt had stalled.',
  longDescription: `## Overview

I worked on modernizing two APIs that had been running on Node.js 10: a mobile API upgraded to Node.js 20 and a lead-generation API upgraded to Node.js 16.

Although both projects started with the same underlying problem, they required different approaches. The mobile API involved a broader runtime and TypeScript modernization across a large codebase. The lead-generation API required a more incremental migration strategy that accounted for compatibility constraints, legacy build tooling, and deployment behavior.

## Project 1: Mobile API Modernization

**Node.js 10 to 20 | TypeScript 2.6 to 5.9**

### The challenge

The mobile API was running on an outdated Node.js runtime and an older TypeScript toolchain. Modernizing the runtime meant addressing compatibility issues throughout the codebase, including changes in language tooling and deprecated Mongoose APIs. This wasn't a simple runtime configuration change: it required coordinated changes across a substantial number of files while maintaining compatibility with the existing application.

### The approach

- **Runtime modernization:** Upgraded Node.js from 10 to 20.
- **TypeScript modernization:** Upgraded TypeScript from 2.6 to 5.9 and handled the resulting codebase compatibility changes.
- **Large-scale refactoring:** Updated approximately 160 files and converted approximately 1,000 imports as part of the migration.
- **Database compatibility:** Addressed Mongoose deprecations introduced by the modernization effort.
- **Legacy integration constraints:** Some modern SDKs weren't viable within the old runtime, which made direct HTTPS integration the more practical choice for external API communication.

## Project 2: Lead Generation API Modernization

**Node.js 10 to 16 | Heroku**

### The challenge

Roughly eight months earlier, a different engineer had attempted a direct jump from Node 10 to Node 18 alongside a MongoDB 7 upgrade, which stalled under the weight of too many simultaneous changes and left our CTO wary of another attempt. Staying on Node 10 was a growing security liability, though, and it was quietly blocking the team from adopting the modern AI tooling everyone wanted to use. I pushed to try again with a different approach: a staged migration from 10 to 14 to 16 to 18 to 20+, with each phase independently revertable, its own documented test surface, and a decisions ledger recording the reasoning behind every call, so a bad step could be rolled back on its own instead of threatening the whole effort.

### The approach

Phase 1 targeted Node 14 as a low-risk first hop. It hit an Apple Silicon compatibility issue partway through, so I adapted the plan and jumped from 10 straight to 16, skipping 14 entirely. I deliberately deferred the crypto migration (Node 17 removed \`createCipher\`/\`createDecipher\` outright) and a sweep of 16 \`new Buffer()\` call sites to a later 16-to-18 phase, since neither was required to reach 16 safely. Node 18, and eventually 20+, remained the intended next destinations, but I left the role before that work was tasked.

- **Build pipeline debugging:** Traced a Gulp build hang to a missing callback in an asynchronous series.
- **Dependency conflict prevention:** Identified a latent Lodash version collision before it reached production.
- **Deployment troubleshooting:** Addressed two Heroku-specific issues affecting the deployment workflow.
- **Production verification:** Used Heroku Review Apps to validate the application end to end.

## What This Demonstrates

- **Incremental modernization:** Choosing migration boundaries based on actual compatibility constraints, not pursuing every upgrade simultaneously.
- **Root-cause analysis:** Investigating the actual causes of build and dependency failures instead of applying superficial fixes.
- **Production verification:** Validating deployed behavior under production-like conditions, not just that it compiled.`,
  techStack: ['Node.js', 'TypeScript', 'MongoDB', 'Mongoose', 'Heroku', 'Gulp'],
  imgSrc: '/images/node-modernization.webp',
  images: [],
  liveUrl: null,
  githubUrl: null,
},
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}
