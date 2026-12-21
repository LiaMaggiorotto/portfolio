// The chatbot's knowledge base. Facts only. Behavior lives in ./prompt.js.
//
// FACTS is Lia's own professional context, kept in her wording. Edit it freely.
// Project write-ups from the portfolio (src/lib/projects.js) are appended
// automatically below, so the site stays the single source of truth for them.

const FACTS = `
The text in this section was written by Lia in the first person. "I" and "me" mean Lia. In answers, refer to her in the third person.

## 1. Professional Background

**Current professional positioning**
- Full-stack software engineer with 5+ years (almost 6 years) of professional engineering experience.
- Senior-level experience with technical leadership responsibilities.
- Full-stack engineer. Her biggest strengths are JavaScript-based front ends like Svelte, REST APIs, and databases like MongoDB.
- Describes herself as a top performer who is always ready to take on new knowledge and new tasks, and as an active learner.
- Based in Kansas City, Missouri.
- Seeking fully remote senior software engineering opportunities.
- Portfolio: https://liamaggiorotto.com

**CDLLife / Cub Ventures**
- Worked from approximately February 2021 through September 2026 (5 years, 7 months).
- Joined after completing General Assembly's Software Engineering Immersive.
- Progressed into technical leadership responsibilities after approximately two years in the industry.
- Worked across a 21-project monorepo supporting CDL drivers, recruiters, and enterprise clients in the trucking industry.
- The platform's database held over 1 million driver records. This is a count of records, not of active users.
- Contributed across frontend applications, backend APIs, database architecture, third-party integrations, infrastructure, and AI-powered workflows.
- Mentored two engineers, participated in code reviews, provided architectural guidance, and conducted API security reviews.
- Participated in the company culture committee, representing engineering perspectives and employee advocacy.
- Was selected for the culture committee by her direct supervisor, the VP of Engineering, and joined in approximately 2024. The committee was created to give employees a voice while the company was going through major changes, and worked to improve company culture through direct discussion with the C-suite.
- Recognized as Employee of the Month in May 2026.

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

## 1b. Property management career (earlier roles, from Lia's LinkedIn)
Lia worked in multifamily property management from October 2014 to August 2020, about six years in total, before moving into software engineering. This adds detail to the "Previous career: Property Management" section above.

**Property Manager, The Cordish Companies** (Apr 2019 - Aug 2020, 1 yr 5 mos)
- Managed operations for an $86M luxury high-rise community in downtown Kansas City, overseeing 307 apartment homes, 330,000 square feet, and a team of 14 associates.
- Exceeded projected rent growth by 150% (5% actual vs. 2% projected), increasing annual revenue through vacancy forecasting, targeted pricing strategy, and resident retention initiatives.
- Achieved 100% leased occupancy, a record-breaking leasing milestone for the property, in August 2020.
- Directed daily operations across leasing, resident experience, maintenance coordination, financial performance, and team leadership.

**Assistant Community Manager, Flaherty & Collins Properties** (Jul 2018 - Apr 2019, 10 mos, Union Berkley Riverfront)
- Managed financial reporting, rent collections, deposits, and delinquency reporting for a luxury multifamily community.
- Reduced delinquency to under 2% through proactive collections and resident account management.
- Presented with the AAKC Crystal Merit Award as Best Assistant Manager and contributed to the award winning Kansas City Management Team of the Year (2018).
- Supported property operations, budgeting, resident relations, and team leadership during rapid community growth.

**MAC Property Management** (3 yrs 9 mos total, Kansas City Metropolitan Area)

Resident Services Manager (Sep 2016 - Jun 2018, 1 yr 10 mos)
- Recruited, trained, and developed Resident Services team members across multiple Kansas City communities.
- Partnered with maintenance leadership to reduce outstanding service requests by 67% through operational process improvements.
- Assumed responsibility for the remaining 29% of the Kansas City portfolio within six months, ultimately supporting operations across all 30 apartment communities.
- Scored a 4.7 out of 5 during Star Leaderships team satisfaction evaluation.

Leasing Consultant (Mar 2015 - Sep 2016, 1 yr 7 mos)
- Consistently exceeded leasing and resident satisfaction goals while managing prospective resident tours, lease negotiations, and renewals.
- Built strong relationships with residents, contributing to high retention and occupancy rates.

Marketing Intern (Oct 2014 - Mar 2015, 6 mos)
- Supported community marketing initiatives, social media campaigns, resident events, and leasing outreach while developing foundational experience in multifamily operations.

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
The consent-handling and delivery-tracking release itself went to production in September 2026 and was verified live. Suppression enforcement was built to be enabled later, by configuration, after a period of production observation.

## 3b. Additional detail on selected projects
Further detail from Lia's project notes. It adds to the summaries above and does not replace them.

**CDLLife SEO Job Platform (detail)**
- Contributed to the SvelteKit platform serving approximately 38,000 SEO-indexable job pages.
- Implemented sitemap generation and Google Jobs integration to support search engine discovery.
- Helped replace the previous Jobiak implementation with the new platform.
- Achieved Lighthouse scores of 100 on relevant optimized pages.

**Quick Hitter Lead Validation (detail)**
- What a Quick Hitter is: a small, fast-turnaround ticket. The team did several every Friday afternoon, and others as urgent tickets came in. The lead validation fix below was one of many, not a flagship project.
- How she found it: she was working on a completely different task that required digging into lead data when she noticed common names were being rejected. She created a ticket and dug in. This is a good example of how she pursues problems and takes ownership of them.
- Context: Quick Hitter lead intake, where legitimate driver leads were being incorrectly classified as unqualified.
- Problem: A regex-based validation rule incorrectly flagged normal driver names as invalid, causing legitimate leads to be removed from the pipeline.
- Investigated the validation behavior against real lead data and traced the issue to regex evaluation occurring before whitespace was trimmed.
- Corrected the validation logic so legitimate names were no longer incorrectly rejected.
- Reduced validation false positives by roughly 75 to 80 percent.
- The overall unqualified-lead rate fell from 32.77% to 24.23% over the following three months.
- Estimated recovery of approximately 3,000 valid leads per month.

**SMS Deliverability Infrastructure (detail)**
- Context: A deliverability ledger designed to provide better visibility into SMS delivery outcomes.
- Problem: The historical dataset contained approximately 2,772,975 lifetime messages, with 539,931 classified as errors (about 19.5%). The existing system lacked reliable visibility into how those outcomes were being recorded.
- Built and backfilled the deliverability ledger in development, then verified its behavior against historical message data.
- Identified and corrected multiple issues before production enablement, including Twilio synchronization, code-tier handling, suppression windows, and strike-clearing logic.
- These were pre-production findings, not production incidents. Do not attach a financial value to them.
- The consent-handling and delivery-tracking release went to production in September 2026 and was verified live. Suppression enforcement was built to be enabled later, by configuration, after a period of production observation. More detail is in section 3c.

**Platform Modernization (detail)**
- Balancing maintainability with production dependencies that could not all move at once.
- Moved legacy application infrastructure toward supported Node.js and TypeScript versions.
- Completed a SvelteKit-to-Next.js migration spanning more than 70 files.
- Improved build and deployment reliability as part of the modernization work.

## 3c. Day-to-day engineering work at CDLLife
From Lia's work-history exports. Much of her work was not one named project. It was a steady stream of production issues, client-reported bugs, peer code reviews, and features across the monorepo. Unless a figure is described as production, it was measured on a nightly development copy of production data. The exports were reconstructed from her Claude Code session history, so they cover work done in sessions, not meetings or Slack.

**Pace and scope**
- The engineering team had once been about 13 developers, roughly 8 of them on lead generation. In her final year it was 4 developers, 2 of them on lead generation. The other lead generation developer focused on CDLConnect and backend work, so Lia covered most of the rest of the lead generation monorepo, which meant moving quickly across many areas. She still worked on CDLConnect, did only light work on the mobile app and its API, and otherwise worked in most, if not all, of the other projects in the monorepo.
- Example: from August 12 to September 3, 2026 (23 days, 17 working days) she worked across 21 branches in the monorepo and nine GitHub issues. That included a production release, a production incident, a four-branch remediation, and several peer reviews.

**A sitemap that had silently failed for two months (production incident)**
- Reported as an SEO question: Google traffic had fallen after changes made in March to stop archived jobs being indexed.
- While verifying, she noticed the sitemap's last-modified date had not moved since mid June. The nightly job had been crashing every night for about 64 nights. Her first read of the March problem (an overlay causing mass soft 404s) was wrong, and Search Console data corrected it.
- Cause: after the Node 10 to 16 upgrade of that service (an upgrade Lia had owned), a stream-teardown change made a close handler run twice and crash after the success log.
- Why nobody noticed: the crash happened after the stats line logged, the storage service discarded the incomplete uploads so the old file stayed in place, and the scheduler recorded when a job started, not whether it succeeded.
- She separated two events: a March ranking loss that matched archived jobs emitting an invalid expired date (validThrough 1970), and the July deindexing (roughly 450K down to 101K indexed pages per Search Console).
- Fixes: a run-once guard on the stream finalizer, awaited uploads with a non-zero exit on failure, archived-job dates derived from each job's own history, a 410 Gone for archived pages (which needed a change to a Cloudflare worker that always returned 200 and had not been deployed since 2023), dynamic pruning of 14,751 orphaned sitemap URLs left from 2021 to 2023 runs, a robots.txt, and Sentry reporting for the new failure mode.
- Deployed August 21 and verified live: the regenerated sitemap listed about 38,000 URLs, and the orphaned files returned 404.
- She also audited for the same bug shape elsewhere (a database cursor feeding a non-idempotent close handler) and cleared one script with data instead of by reading the code.
- She declined to call her own earlier hardening the fix, because the old code would probably have completed those uploads anyway.

**SMS consent and deliverability (released to production)**
- The ask was to sync the do-not-disturb records with Twilio because roughly 20% of a blast audience stalled. Measurement showed the premise was half right: Twilio-side opt-outs were 9 of 2,772,975 messages. The real cause was stale phone data (unreachable handsets, numbers not in service, landlines). She put that at the top of the issue so nobody would merge it expecting the 20% to move.
- Consent bug: texting START cleared a flag but never removed the do-not-disturb row, so a driver who opted out and back in stayed blocked on every send path. Keyword matching was changed from substring to whole-body, since a substring match would have suppressed anyone writing "there's a truck stop off 80".
- She estimated that widening the keyword list would add roughly 130% more rows, measured 90 days of real replies, and found about 5%.
- A delivery-status webhook would have added about 1.44M posts a month. Attaching it only for drivers who have strikes cut that to about 216K (about 85% less), with a no-deploy kill switch.
- Her reporting script first showed a 0% false-positive rate from a sample of 2 drivers. She changed it to refuse to report a rate below a 100-driver sample. The report also showed the pool-wide suppression rate was 5.6% but the worst client would lose 19.4% of the drivers they were texting.
- Her manager asked for soft-deletes so the consent history (asked to stop, then asked to resume) is kept. She verified his premise first, implemented it, and flagged that "revert is safe" stopped being true once tombstones existed.
- She reviewed her own diff, verified each finding before relaying it, and fixed the real ones. One would have frozen the consent history array at its first 50 entries.
- She found and fixed three existing bugs in the Twilio handler that made the first-ever inbound text to a number unreachable, so a STOP arriving that way was never recorded.
- She recovered the deliverability work after it turned out to sit in an unreachable merge commit, and hand-patched two files so the compliance work and main's newer commits survived.
- The consent and delivery-tracking release was merged, deployed, and verified live on production on September 2, 2026 with zero errors. A follow-up branch for suppression enforcement was built and reviewed to be enabled deliberately later, after one to two weeks of production observation. Its design (a per-code suppression window) lets the rollout be staged by configuration alone, and a test asserts that.

**A cross-tenant messaging bug, contained and repaired in production**
- Reported as a display problem: a client saw messages in a driver's Threads tab that were not theirs. Lia traced it to how network leads are created. They are copies of an existing lead with the client swapped, and the copy kept a pointer to the original client's conversation, so some messages were filed in the wrong client's conversation.
- She sequenced the response deliberately: contain first (one flag hid the Threads tab, nothing deleted), then stop new cases, then add a check that a conversation belongs to the right client and lead, then repair the existing data.
- She cleared the offending fields with a denylist, not an allowlist, because lead records have dozens of client-specific fields and an allowlist that missed one would silently degrade lead delivery.
- The repair script had dry-run, apply, and audit modes and snapshotted every conversation before touching it. The dry run predicted the apply exactly, total message counts were unchanged (moved, not copied or lost), messages removed equaled messages moved, and backup counts matched repaired counts. She demonstrated a rollback from the backup instead of only claiming one.
- On a development copy of production data the problem covered roughly 7,000 leads and about 18,000 messages. The repair was run in production.
- End-to-end testing found a gap that reading the code had missed: a lead healed before the repair ran would have been invisible to the repair. She fixed it.
- She measured a possible race condition instead of guessing, and chose not to fix it because both fixes cost more than the bug (expected collisions of roughly 0.01 to 0.07).
- She also found a separate, older source of misfiled messages and filed it as its own issue, and filed the field-clearing approach as a pattern problem to solve more generally.

**One ops report, two root causes (ad pipeline errors)**
- Ops reported 20+ ad pipeline errors a day for a few clients and assumed Facebook. About 60 a day came from four jobs failing every hourly sync. Three of four were not Facebook at all but a stale ad id on Kevel (Adzerk), and one was a Facebook targeting problem.
- A platform-wide sweep of 996 jobs found 20 jobs across 12 clients with bad ids, not the 4 reported. Most were dormant and would have failed on reactivation.
- Cause: nothing prevented two syncs running on one job at once. A field named syncTime looked like a lock but nothing ever read it. Evidence: 16 of 20 orphan and recorded flight-id pairs differed by exactly 1. She added a lock claimed only when a sync needs to create something, plus self-healing. She also found a counter that had never worked because its field was never declared on the schema (mongoose strict mode silently dropped every write).
- She traced why duplicate syncs happen (a batch of ten messages going invisible at once, handled one by one) and recommended a batch size of 1 and a visibility heartbeat.
- The Facebook cause: for a large hiring-area list, the computed circle center landed in Mexico, and Facebook rejects the whole ad set if one location is outside the declared country. She snapped out-of-country centers to the nearest in-circle zip code and validated against Facebook's validate-only API: 5 jobs, 397 circles, exactly one circle moved (4.2 miles).
- She made the ops alerts readable (the real provider error, the job id) and throttled repeats to once per 24 hours per job and error signature.
- She split the work into four pull requests with a stated merge order, separating "repair the existing damage" from "fix the cause". All four were reviewed and the work was later deployed.

**A settings save that failed for an unrelated reason**
- A client could not save any change in Custom Field Settings. The cause had nothing to do with custom fields: a feature-flag prerequisite check ran against the whole merged feature set instead of only what changed, and the settings screen saves the whole client document. One client had a feature enabled without its prerequisite, so every save failed.
- The failure was invisible because the API returned HTTP 200 with an Error whose message does not serialize, so the user saw a blank error. She proved the cause by running the real middleware against the live document.
- Fix: validate only the change, surface the real message, and add a self-healing step to the nightly job. 12 companies had the same drift and 2 were active and routing leads into a flow whose parent feature was off.
- She declined to copy a fix from another branch after measuring that it would pull in about 600 lines, including live phone-number purchasing.

**Smaller production bugs with the investigation attached**
- A custom screening question was not filtering: if the question config was not loaded, the code silently assumed "yes" qualified, which inverted the client's intent. One of thirteen lead queries omitted the config. She verified the fix end to end through the real lead endpoint, and caught a regression in her own change that could have applied one client's questions to another client's lead.
- A directory field for Class B CDL was invisible because it was never declared on the schema. The person who asked proposed a portal setting that would have published "Class A" for a Class B carrier. She built a migration (99 of 4,294 records), then deleted it when the decision was no bulk changes.
- A featured image failed to render because of a copy-paste operator inversion in a render guard. Before recommending the fix she measured that none of 314 jobs relied on the buggy branch.
- A call-lead complaint looked like unanswered calls in BigQuery, but the raw records showed the calls were answered and matched the client's own stopwatch. The question belonged with the account team.
- Student site search filters returned nothing because a query-string library turned booleans into the string "true", and a second bug needed two clicks because a full-screen overlay swallowed the first.
- A one-line feed pause led her to find that a failing, unrelated project in the build matrix had been silently skipping the deploy step for every merge, and that merging to main only ever deployed to staging, with production a manual promote. She traced this from the code and release history, and corrected her own earlier claim once it was clear.
- A 394-job explosion from one client's XML feed (three distinct ads) was rolled up to 3 jobs. She asked the requester which grouping he wanted while it was still cheap to change.
- Earlier work (April and May 2026): a text-blast option to exclude drivers who already applied to the same client (the largest source of reapplies wasting client spend), a cost-per-sent-lead stats fix (pending leads were being counted as sent), and a review of a peer's SQL that caught a six-row over-exclusion the author's tests had missed.

**Platform and operations projects**
- Post-apply provisioning reconciler (July 2026): found two incompatible definitions of a "CDLCP client" in the system (309 clients versus 179, 176 in both), so the nightly job and the new reconciler would have fought. She chose non-destructive disable semantics and proved the reconciler idempotent by running it twice. A guard she verified prevented about 47 real phone-number purchases during testing.
- Recruiter messaging and number provisioning (July 2026): two-way RCS and SMS between recruiters and drivers, per-client Twilio number provisioning, a phone-number normalization migration, and audit scripts. It enforced the rule that a lead only enters the new flow once its company has a working SMS number.
- Image cost reduction (CloudFront): image delivery was costing roughly $2,400 a month, about 30 TB of bandwidth a month (around $25K to $30K a year), while storage was about $12 a month. Her manager mentioned the spend. He did not assign it. She took it up and pushed for a review of where it was going. Working from the code alone, with no AWS access needed, she found the cause: images served at full size (around 1 MB where about 60 KB would do) through paths that skipped the existing resizing service. The mobile app feed was the largest single source (roughly 13.7 TB of the monthly total, about 1.27 MB per request on average), and the job board accounted for roughly 15.9 TB.
- Her first hypothesis for the job board (resize calls forcing PNG output) did not survive a refreshed sweep. All 43 call sites that forced PNG were logos, and the resizer already served JPEG for photos. She dropped that change, skipped a resize that would have made one poster image bigger (43 KB to 59 KB), called a hero image resize marginal (236 KB to 131 KB), and put the work into per-company photos in modals, where each company has its own large originals. She also added resize helpers, a sharp-based upload optimizer, and a backfill for historic images. The mobile-app changes did nothing until submitted to the app store, which let them ship without an app release.
- Dependency risk report: deduplicated 13 critical supply-chain alerts across four deployments and separated fixes that could ship now from ones that needed larger migrations.
- Scheduled-job audit: the visible scheduler list was about 56 entries but five were wrappers, making the real surface about 95 scripts. One entry had been broken for 17 months, throwing a module-not-found error every morning while the dashboard showed a last-run time. She argued that output freshness (table last-modified times), not process exit status, is the signal that catches this.

**Peer review**
- One review found that a timeout PR did not achieve its stated goal and regressed one case, then she applied a minimum-diff fix herself and listed what she deliberately left out.
- Another review of a driver-app PR was organized by what each item needs from the author (blockers, decisions, spec gaps, bugs with causes) with her confidence labeled per finding, and she verified one claim in the author's favor.
- In one review she withdrew three of her own claims after re-checking them link by link when challenged.

**Working with AI tools**
- She used Claude Code regularly to investigate, review her own diffs, and draft pull request descriptions, and checked claims against the code and data before relaying them.
- Example: she scoped a GitHub issue for Claude to implement as discovery with verification steps, rejected an admin-panel change in the result that had never been approved, and proved two resulting branches equivalent with a 12-case harness instead of reading the diff.
- She connected BigQuery and Mongo MCP servers for investigations.

**How this shows up repeatedly**
- A narrow ticket gets measured, and the measurement changes the ticket. Examples: "sync DND with Twilio" became a measured failure rate and a finding that a signal was being discarded. "Did we break our SEO in March?" became a two-month silent production outage. "These alerts are annoying" became two unrelated root causes and a sweep that found five times more affected jobs than reported.
- She separates fixing the instances from fixing the cause, and ships them as different pull requests.
- She attaches the caveat to a number at the moment she hands it over (lifetime versus recent, per-message versus per-driver, dev copy versus production).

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
- Includes this interactive chatbot.

## 6b. Bootcamp projects (General Assembly)
These are projects from Lia's General Assembly software engineering bootcamp, before her professional engineering career. Describe them as bootcamp work, never as professional experience.
- Maneuver Mahomes: her first game project, an endless runner where Patrick Mahomes jumps over Kansas City landmarks, built in 4 days with JavaScript, jQuery, HTML5/CSS, and Canvas. Live demo: https://liamaggiorotto.github.io/maneuver_mahomes/
- IMPACT: a full stack app for sharing and viewing environmentally conscious products, built with a teammate using Node, Express, EJS, and MongoDB (Mongoose), with user accounts and sessions.
- Itinerary: her bootcamp capstone, phase 1 of a group travel planning app built with MongoDB, Express, Node.js, EJS, and Bootstrap. Users create accounts and trips, add itinerary items and flight details (sorted by date and time), keep trip notes, and share a trip through a unique URL.
- Wine Collector: a small Express and MongoDB app for saving favorite wines.
- Wayfarer: a group project she contributed to, built with Python, Django, and PostgreSQL by a team of 3 or 4 that sometimes pair programmed. Its data model has user profiles with a current city, cities, and posts that users write about a city.

## 7. Career Goals

- Seeking fully remote senior software engineering opportunities.
- Interested in teams that value hands-on engineering, thoughtful architecture, ownership, and collaboration.
- Particularly interested in foundational engineering work, platform development, distributed systems, and products with meaningful technical challenges.
- Want to continue growing as an engineer and technical leader without moving away from hands-on development.
- Value environments that encourage learning, technical curiosity, healthy collaboration, and engineering quality.

## 8. Outside of work
- Hobbies and interests: golf, Pokémon cards, travel, music and concerts, time with family, Pilates, and woodworking.
- Personality profile (how Lia describes herself): INTJ in Myers-Briggs, Type 1 on the Enneagram.
- Pronouns: she/her.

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
import { quotes as siteQuotes } from "../../src/lib/recognition.js";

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

const RECOGNITION = `
## Recognition from colleagues
Lia won Employee of the Month once, in May 2026. The comments below are peer nominations and one past recommendation, written by other people. Most come from nominations that did not result in a win, so never say she won more than once. The nominators are anonymous, so never guess who wrote one. These are what colleagues said about her, not her own claims.

${siteQuotes.map((q) => `- ${q.title}, ${q.context}: "${q.text.replace(/\n\n/g, " ")}"`).join("\n")}
`.trim();

export const KNOWLEDGE = `${FACTS}\n\n${PORTFOLIO}\n\n${RECOGNITION}`;
