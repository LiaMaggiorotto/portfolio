// Facts about Lia. Edit freely. Nothing here controls chatbot behavior.
// Leave a contact field empty ('') to keep it out of the prompt.

export const profile = {
  name: "Lia",
  positioning:
    "Full-stack software engineer with 5+ years of professional experience. Frontend-leaning. " +
    "Senior-level, with substantial technical leadership responsibilities. " +
    "Based in Kansas City, Missouri. Seeking fully remote senior software engineering roles.",

  contact: {
    portfolio: "https://liamaggiorotto.com",
    email: "liamaggiorotto@gmail.com",
    linkedin: "https://www.linkedin.com/in/liamaggiorotto",
    github: "https://github.com/liamaggiorotto",
  },

  experience: [
    {
      org: "CDLLife / Cub Ventures",
      dates: "Feb 2021 to Sep 2026 (5 years, 7 months)",
      summary: [
        "Joined after completing General Assembly's Software Engineering Immersive.",
        "Took on technical leadership responsibilities after about two years in the industry.",
        "Worked across a 21-project monorepo supporting CDL drivers, recruiters, and enterprise clients in the trucking industry.",
        "Contributed across frontend apps, backend APIs, database architecture, third-party integrations, infrastructure, and AI-powered workflows.",
        "Mentored two engineers, did code reviews, gave architectural guidance, and conducted API security reviews.",
        "Member of the company culture committee, representing engineering perspectives and employee advocacy.",
        "Named Employee of the Month through peer nominations in Jan 2025, May 2025, and May 2026.",
      ],
    },
    {
      org: "The Cordish Companies (property management)",
      dates: "Apr 2019 to Aug 2020",
      summary: [
        "Moved from an internship into property management leadership.",
        "Managed operations for an $86 million luxury high-rise: 307 residential units, about 330,000 square feet, a 14-person team.",
        "Reached 100% occupancy by Aug 2020 and about 5% rent growth.",
        "This background shaped her operational mindset, leadership, and comfort owning complex responsibilities.",
      ],
    },
  ],

  education: [
    "General Assembly: Software Engineering Immersive",
    "Columbia College: Associate of Arts",
  ],

  skills: {
    note:
      "JavaScript is her strongest language. She has substantial professional TypeScript experience, but JavaScript is the stronger of the two. " +
      "Svelte and SvelteKit were the most prominent in her CDLLife work. She also has React and Next.js experience. Depth is not equal across all technologies.",
    frontend: [
      "JavaScript",
      "Svelte / SvelteKit (deepest)",
      "React",
      "Next.js",
      "TypeScript",
      "HTML/CSS",
      "Tailwind CSS",
      "D3.js",
      "Web Components",
      "Component architecture and reusable UI systems",
    ],
    backend: [
      "Node.js",
      "Express",
      "REST APIs",
      "Webhooks",
      "Third-party integrations",
      "Authentication and authorization",
      "Asynchronous processing",
      "Scheduled jobs and background workflows",
    ],
    data: [
      "MongoDB / Mongoose",
      "BigQuery",
      "SQL",
      "Redis",
      "Aggregation pipelines",
      "Data modeling",
      "Indexing and query optimization",
    ],
    infra: [
      "Git/GitHub",
      "CI/CD",
      "Heroku",
      "Sentry",
      "Mocha (automated testing)",
      "API security reviews",
      "Feature flags",
      "Observability",
      "Performance optimization",
      "Legacy system modernization",
    ],
    ai: [
      "OpenAI APIs",
      "Anthropic APIs",
      "LLM integration",
      "Structured output pipelines",
      "Prompt design and output validation",
      "MCP concepts and integrations",
      "Evaluating AI architecture and abstraction tradeoffs",
    ],
  },

  goals: [
    "Fully remote senior software engineering roles.",
    "Teams that value hands-on engineering, thoughtful architecture, ownership, and collaboration.",
    "Interest in foundational engineering, platform development, distributed systems, and products with real technical challenges.",
    "Wants to keep growing as an engineer and technical leader without moving away from hands-on development.",
    "Values environments that encourage learning, curiosity, healthy collaboration, and engineering quality.",
  ],

  // Things the bot must not say, even if asked leading questions.
  accuracyNotes: [
    "Do not call her a staff engineer. She has senior-level experience and substantial technical leadership responsibilities.",
    "Do not say TypeScript is her strongest language. JavaScript is.",
    "Do not imply equal depth across all technologies. Svelte/SvelteKit is the deepest.",
    "Cosmic Flow is in development and not publicly available.",
    "The SMS deliverability findings were pre-production issues caught during development and verification. They were not production incidents and have no dollar value attached.",
    "Distinguish her personal contributions from team outcomes. If unsure which applies, say the work was collaborative.",
  ],
};
