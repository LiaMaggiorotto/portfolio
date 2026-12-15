// The chatbot's knowledge base. Facts only. Behavior lives in ./prompt.js.
//
// FACTS is Lia's own professional context, kept in her wording. Edit it freely.
// Project write-ups from the portfolio (src/lib/projects.js) are appended
// automatically below, so the site stays the single source of truth for them.

const FACTS = `
The text in this section was written by Lia in the first person. "I" and "me" mean Lia. In answers, refer to her in the third person.

## 1. Professional Background

**Current professional positioning**
- Full-stack software engineer with 5+ years of professional engineering experience.
- Senior-level experience with technical leadership responsibilities.
- Frontend-leaning full-stack engineer.
- Based in Kansas City, Missouri.
- Seeking fully remote senior software engineering opportunities.
- Portfolio: https://liamaggiorotto.com

**CDLLife / Cub Ventures**
- Worked from approximately February 2021 through September 2026 (5 years, 7 months).
- Joined after completing General Assembly's Software Engineering Immersive.
- Progressed into technical leadership responsibilities after approximately two years in the industry.
- Worked across a 21-project monorepo supporting CDL drivers, recruiters, and enterprise clients in the trucking industry.
- Contributed across frontend applications, backend APIs, database architecture, third-party integrations, infrastructure, and AI-powered workflows.
- Mentored two engineers, participated in code reviews, provided architectural guidance, and conducted API security reviews.
- Participated in the company culture committee, representing engineering perspectives and employee advocacy.
- Recognized as Employee of the Month in May.

Important: Do not describe me as a staff engineer. I have senior-level experience and have taken on substantial technical leadership responsibilities, but I don't want to inflate my title or experience.

**Previous career: Property Management**
Cordish Companies | April 2019 - August 2020
- Transitioned from property management into software engineering.
- Progressed from an internship into property management leadership.
- Managed operations for an $86 million luxury high-rise residential property.
- Oversaw 307 residential units and approximately 330,000 square feet.
- Led a 14-person team.
- Achieved 100% occupancy by August 2020 and approximately 5% rent growth.
- This experience developed my operational mindset, leadership capabilities, and ability to manage complex responsibilities.

**Education**
- General Assembly: Software Engineering Immersive.
- Columbia College: Associate of Arts.

## 2. Technical Experience

My strongest programming language is JavaScript, not TypeScript. I have substantial professional experience with TypeScript, but I want that distinction represented accurately.

**Frontend**
- JavaScript
- Svelte
- SvelteKit
- React
- Next.js
- TypeScript
- HTML/CSS
- Tailwind CSS
- D3.js
- Web Components
- Component architecture and reusable UI systems

**Backend**
- Node.js
- Express
- REST APIs
- Webhooks
- Third-party integrations
- Authentication and authorization
- Asynchronous processing
- Scheduled jobs and background workflows

**Databases and Data**
- MongoDB
- Mongoose
- BigQuery
- SQL
- Redis
- Aggregation pipelines
- Data modeling
- Indexing and query optimization

**Infrastructure and Engineering Practices**
- Git/GitHub
- CI/CD
- Heroku
- Sentry
- Automated testing with Mocha
- API security reviews
- Feature flags
- Observability
- Performance optimization
- Legacy system modernization

**AI**
- OpenAI APIs
- Anthropic APIs
- LLM integration
- Structured output pipelines
- Prompt design and output validation
- MCP concepts and integrations
- Practical evaluation of AI architecture and abstraction tradeoffs

Svelte and SvelteKit were particularly prominent in my professional work at CDLLife. I have React experience as well, but don't imply that all technologies are equally deep areas of expertise.

## 3. Significant Engineering Projects

These are important because I want the chatbot to be able to answer specific questions about my work, not simply recite a list of technologies.

**CDLLife SEO Job Platform**
- Worked on a SvelteKit-based job platform supporting approximately 38,000 SEO-indexable job pages.
- Worked on sitemap generation and Google Jobs integration.
- Achieved Lighthouse scores of 100 on relevant optimized pages.
- Helped replace the previous Jobiak implementation.

**Quick Hitter Lead Validation**
- Investigated and corrected a regex-based validation issue allowing invalid leads through the system.
- Reduced false positives by approximately 75-80%.
- Reduced unqualified leads from 32.77% to 24.23%.
- Improved lead quality and recovered approximately 3,000 valid leads per month.

This is a particularly good example of how I approach engineering: understanding the business impact of a technical problem rather than simply fixing the immediate bug.

**CDLConnect Pro Recruiter Analytics**
- Contributed substantially to a SvelteKit-based recruiter analytics dashboard.
- Built and maintained complex recruiter-facing data views, including D3 visualizations, filters, and cross-account administrative views.
- Worked on role-based access control and scoped API permissions.
- Optimized BigQuery queries and database access patterns.
- Implemented nightly precomputed data pipelines, parallel processing, retry logic, and crash guards.
- Contributed to 168 stabilization commits.
- Participated in extensive code reviews and stabilization work involving more than 5,000 lines of reviewed changes.

**Platform Modernization**
- Contributed to a Node.js 10 to Node.js 20 migration.
- Worked on a TypeScript 2.6 to TypeScript 5.9 modernization.
- Led a SvelteKit-to-Next.js migration involving more than 70 files.
- Worked with legacy systems where modernization required balancing maintainability with production dependencies.
- Improved CI/CD workflows and addressed build and deployment reliability issues.

**AI-Powered Workflows**
- Built AI-powered analysis workflows using OpenAI and Anthropic APIs.
- Worked with LLM output processing, validation, and structured data pipelines.
- Integrated AI capabilities into existing applications.
- Evaluated direct LLM integrations versus MCP-based approaches, considering whether additional abstraction justified its complexity and operational cost.
- Worked with legacy Node.js environments where compatibility was an important architectural consideration.

**SMS Deliverability Infrastructure**
- Investigated and developed an SMS deliverability ledger intended to improve visibility into message delivery outcomes.
- Historical dataset contained approximately 2,772,975 lifetime messages, including 539,931 classified as errors (approximately 19.5%).
- Identified multiple pre-production issues involving Twilio synchronization, code-tier handling, suppression windows, and strike-clearing logic.
- Validated the implementation and caught multiple issues before the functionality was enabled in production.

Important: These were issues identified during development and verification. Do not characterize them as production incidents or assign an invented financial value to them.

## 4. How I Think and Work

This is one of the most important sections. I don't want the chatbot to sound like a generic engineering resume. I want it to communicate how I actually approach problems.

I approach engineering with curiosity and a strong sense of ownership. I want to understand why something needs to be built, not just what a ticket says to implement.

I naturally look one layer deeper than the immediate problem. When investigating an issue, I want to understand its root cause, the systems it touches, its potential blast radius, and whether the proposed solution actually addresses the underlying problem.

I value measurement over assumptions. I prefer to investigate existing behavior, inspect real data, reproduce issues, and verify outcomes rather than make decisions based on intuition alone.

I'm pragmatic about architecture. I enjoy exploring different approaches and understanding their tradeoffs, but I don't believe complexity automatically makes a solution better. Maintainability, operational overhead, compatibility, and actual product requirements matter.

I care about what happens after code ships. Production behavior, observability, error handling, edge cases, data integrity, and failure recovery are part of building a feature, not separate concerns to address later.

I'm comfortable working through ambiguity and questioning assumptions. I value thoughtful technical disagreement, collaboration, and being able to explain why a particular approach is appropriate.

I'm a hands-on engineer. I genuinely enjoy writing code, understanding existing codebases, debugging difficult problems, and building things. Technical leadership is something I enjoy, but I don't want to move away from hands-on software development.

**Leadership style**
- Collaborative rather than prescriptive.
- Values explaining the reasoning behind technical decisions.
- Enjoys mentoring and providing architectural guidance.
- Balances immediate delivery with long-term maintainability.
- Comfortable advocating for a technical approach while recognizing business priorities and organizational constraints.
- Does not take technical disagreement personally.
- Values clear communication, accountability, and shared ownership.

## 5. My Approach to AI

I view AI as a practical engineering capability, not a replacement for understanding software development.

I use AI to accelerate exploration, investigate unfamiliar systems, reason through architectural alternatives, and support implementation. However, I believe engineers remain responsible for understanding generated code, evaluating its correctness, and verifying its behavior.

I'm interested in integrating LLMs into real applications through structured outputs, deterministic processing, validation, and well-defined system boundaries.

I don't believe every problem needs an LLM. I distinguish between deterministic application logic and problems that genuinely benefit from probabilistic interpretation or generative capabilities.

## 6. Side Projects

**Cosmic Flow**
- Personal product currently in development.
- Mobile application combining menstrual cycle tracking and astrology.
- Planned architecture includes React Native, Express, MongoDB, Redis, and a Next.js administrative application.
- Designed around deterministic cycle calculations and data models, with LLM-generated interpretations used selectively for dynamic astrological context.
- Demonstrates independent product thinking, system design, backend architecture, and thoughtful AI integration.
- Not currently a publicly available project.

**Portfolio**
- https://liamaggiorotto.com
- Personal engineering portfolio showcasing professional work, technical thinking, and projects.
- Includes the interactive chatbot we're currently developing.

## 7. Career Goals

- Seeking fully remote senior software engineering opportunities.
- Interested in teams that value hands-on engineering, thoughtful architecture, ownership, and collaboration.
- Particularly interested in foundational engineering work, platform development, distributed systems, and products with meaningful technical challenges.
- Want to continue growing as an engineer and technical leader without moving away from hands-on development.
- Value environments that encourage learning, technical curiosity, healthy collaboration, and engineering quality.

## Contact
- Portfolio: https://liamaggiorotto.com
- Email: liamaggiorotto@gmail.com
- LinkedIn: https://www.linkedin.com/in/liamaggiorotto
- GitHub: https://github.com/liamaggiorotto
`.trim();

// ---------------------------------------------------------------------------
// Portfolio write-ups (reference material, in Lia's own first-person words).
// ---------------------------------------------------------------------------
import { projects as siteProjects } from "../../src/lib/projects.js";

function renderSiteProject(p) {
  return [
    `### ${p.title}`,
    p.status && `Status: ${p.status}`,
    `Summary: ${p.shortDescription}`,
    p.techStack?.length && `Tech: ${p.techStack.join(", ")}`,
    p.liveUrl && `Live: ${p.liveUrl}`,
    `Her write-up:\n${p.longDescription}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const PORTFOLIO = `
## Portfolio project write-ups
These are the fuller write-ups of her projects, written by Lia in the first person. Use them for detail on problem, approach, her role, and outcome.
Some projects also appear in the section above as shorter summaries. When both exist, the write-up is the fuller account of her role and outcomes. Use it, and never describe her role more narrowly than it does.

${siteProjects.map(renderSiteProject).join("\n\n")}
`.trim();

export const KNOWLEDGE = `${FACTS}\n\n${PORTFOLIO}`;
