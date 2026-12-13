export const additionalProjects = [
  {
    id: "agentforge",
    title: "AgentForge API",
    stage: "Prototype",
    stack: "TypeScript · React · Express · Gemini",
    description: "Turns selected operations from API specifications into structured tool definitions with input schemas. The prototype makes approval and confirmation requirements explicit in the generated definitions.",
    href: "https://github.com/AnirudhK710/AgentForge-API",
  },
  {
    id: "akapply",
    title: "AKApply",
    stage: "MVP",
    stack: "Next.js · React · TypeScript",
    description: "A job-search workspace for importing opportunities, drafting outreach, and tracking application status. Drafts stay in a review queue rather than going out automatically.",
    href: "https://github.com/AnirudhK710/akapply",
  },
] as const;

export const researchManuscripts = [
  {
    id: "caffeinated-manuscript",
    title: "Caffeinated Professor: Toward Mimetic AI for Replicating Professor Knowledge and Pedagogy",
    role: "Co-authored draft",
    description: "Examines the design and evaluation of a course-grounded AI assistant that draws on an instructor’s materials and teaching approach.",
  },
  {
    id: "human-centered-manuscript",
    title: "Human-Centered AI: A Framework for Normalizing Ethical AI Use in Daily Life",
    role: "Independent draft",
    description: "Proposes a practical framework for bringing transparency, autonomy, and accountability to everyday uses of AI.",
  },
] as const;

export const additionalTraining = [
  { title: "Generative AI: Impact, Considerations, and Ethical Issues", issuer: "IBM", area: "Generative AI and ethics" },
  { title: "Responsible AI", issuer: "Microsoft", area: "Responsible AI principles" },
  { title: "Responsible AI", issuer: "All Tech Is Human", area: "Responsible technology" },
] as const;
