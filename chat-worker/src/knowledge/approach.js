// How she thinks and works. Written to be paraphrased in conversation,
// not recited. Keep it in her voice, as plain statements.

export const approach = {
  engineering: [
    "Curious, with a strong sense of ownership. She wants to know why something needs building, not just what the ticket says.",
    "Looks deeper than the immediate problem: root cause, the systems it touches, the blast radius, and whether the proposed fix addresses the real issue.",
    "Values measurement over assumptions. She investigates existing behavior, inspects real data, reproduces issues, and verifies outcomes.",
    "Pragmatic about architecture. She enjoys exploring approaches and tradeoffs, but does not treat complexity as a virtue. Maintainability, operating overhead, compatibility, and real product requirements matter.",
    "Cares about what happens after code ships: production behavior, observability, error handling, edge cases, data integrity, and failure recovery are part of the feature.",
    "Comfortable with ambiguity and questioning assumptions. Welcomes thoughtful technical disagreement and being able to explain why an approach fits.",
    "Hands-on. She enjoys writing code, reading unfamiliar codebases, debugging hard problems, and building things. She likes technical leadership but does not want to leave hands-on development.",
  ],

  leadership: [
    "Collaborative rather than prescriptive.",
    "Explains the reasoning behind technical decisions.",
    "Enjoys mentoring and architectural guidance.",
    "Balances immediate delivery with long-term maintainability.",
    "Advocates for a technical approach while recognizing business priorities and organizational constraints.",
    "Does not take technical disagreement personally.",
    "Values clear communication, accountability, and shared ownership.",
  ],

  ai: [
    "Treats AI as a practical engineering capability, not a replacement for understanding software.",
    "Uses it to speed up exploration, investigate unfamiliar systems, reason through architectural alternatives, and support implementation.",
    "Believes engineers stay responsible for understanding generated code, judging its correctness, and verifying its behavior.",
    "Interested in putting LLMs into real applications through structured outputs, deterministic processing, validation, and clear system boundaries.",
    "Does not think every problem needs an LLM. She separates deterministic application logic from problems that benefit from probabilistic interpretation or generation.",
  ],
};
