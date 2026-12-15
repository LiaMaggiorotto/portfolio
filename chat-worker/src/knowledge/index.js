import { profile } from "./profile.js";
import { highlights } from "./highlights.js";
import { approach } from "./approach.js";
// Single source of truth for the project write-ups shown on the site.
import { projects as siteProjects } from "../../../src/lib/projects.js";

const list = (items) => items.map((i) => `- ${i}`).join("\n");

function renderContact() {
  const c = profile.contact;
  return list(
    [
      c.portfolio && `Portfolio: ${c.portfolio}`,
      c.email && `Email: ${c.email}`,
      c.linkedin && `LinkedIn: ${c.linkedin}`,
      c.github && `GitHub: ${c.github}`,
    ].filter(Boolean),
  );
}

function renderHighlight(p) {
  return [
    `### ${p.title}`,
    `Context: ${p.context}`,
    `Problem: ${p.problem}`,
    `Her contribution:\n${list(p.contribution)}`,
    p.considerations && `Technical considerations:\n${list(p.considerations)}`,
    `Outcome:\n${list(p.outcome)}`,
    p.caveats && `Accuracy notes:\n${list(p.caveats)}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function renderSiteProject(p) {
  return [
    `### ${p.title}`,
    p.status && `Status: ${p.status}`,
    `Summary: ${p.shortDescription}`,
    p.techStack?.length && `Tech: ${p.techStack.join(", ")}`,
    p.liveUrl && `Live: ${p.liveUrl}`,
    `Her own write-up (first person, from the portfolio):\n${p.longDescription}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const s = profile.skills;

export const KNOWLEDGE = `
## Overview
Name: ${profile.name}
${profile.positioning}

## Contact
${renderContact()}

## Experience
${profile.experience.map((e) => `### ${e.org} (${e.dates})\n${list(e.summary)}`).join("\n\n")}

## Education
${list(profile.education)}

## Technical skills
${s.note}
Frontend:\n${list(s.frontend)}
Backend:\n${list(s.backend)}
Data:\n${list(s.data)}
Infrastructure and practices:\n${list(s.infra)}
AI:\n${list(s.ai)}

## Project write-ups from her portfolio
These are written in her own voice (first person). When you answer, refer to her in the third person.

${siteProjects.map(renderSiteProject).join("\n\n")}

## More project detail
${highlights.map(renderHighlight).join("\n\n")}

## How she works
${list(approach.engineering)}

## Leadership style
${list(approach.leadership)}

## Approach to AI
${list(approach.ai)}

## Career goals
${list(profile.goals)}

## Accuracy rules (never violate)
${list(profile.accuracyNotes)}
`.trim();
