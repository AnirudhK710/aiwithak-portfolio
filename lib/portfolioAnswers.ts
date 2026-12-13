import { credentials } from "@/data/anirudh/credentials";

const chapter = credentials.publications[0];
const answers = {
  work: "Anirudh’s strongest examples are **Caffeinated Professor**, a course-grounded teaching assistant; **PersonaTwin**, a TypeScript prototype with nine API routes; and **WePOS**, a point-of-sale capstone he managed. [See the project highlights](#selected-work). For more public code, see [AgentForge API and AKApply](#engineering-lab).",
  caffeinated: "Anirudh helped build **Caffeinated Professor**, a Python and FastAPI teaching assistant that retrieves course material and returns timestamped citations. His team evaluated 52 queries across five categories. [See the retrieval pipeline](#caffeinated-professor).",
  evaluation: "The Caffeinated Professor team evaluated **52 queries across five categories**. They checked retrieval quality, grounding, correctness, and clarity. Anirudh used faculty feedback to refine retrieval and prompts. This was team evaluation, not a claim of individual performance gains. [Read the case study](#caffeinated-professor).",
  persona: "For **PersonaTwin**, Anirudh built **nine TypeScript API routes**: five local voice-engine operations and four Gemini-assisted features. He kept those paths separate so local work didn’t need model calls and each path was easier to debug. [See the API design](#personatwin).",
  wepos: "Anirudh was the **project manager** for WePOS, a graduate capstone that built a restaurant point-of-sale system. He coordinated sprint delivery and testing across AWS development and QA environments with Jenkins CI/CD. [See the WePOS case study](#wepos).",
  ethics: "**EthicLens AI** is a Responsible AI project in development. It’s designed to evaluate risks such as privacy, fairness, hallucination, and weak human oversight, then explain the risks and suggest controls. [Read about EthicLens](#products).",
  publication: `Anirudh co-authored **${chapter.title}**, published by **${chapter.publisher}** in *${chapter.bookTitle}*. The chapter examines how a teaching assistant can reflect an instructor’s style while respecting autonomy, privacy, and other design concerns. [Read the chapter (PDF)](${chapter.pdf}) or [see the publication details](#publications).`,
  prototypes: "On GitHub, **AgentForge API** is a prototype for defining typed agent tools from API specifications. **AKApply** is a full-stack MVP for organizing opportunities and reviewing outreach drafts. [Browse both projects](#engineering-lab).",
  manuscripts: "Anirudh lists two unpublished drafts: **Caffeinated Professor: Toward Mimetic AI for Replicating Professor Knowledge and Pedagogy** and **Human-Centered AI: A Framework for Normalizing Ethical AI Use in Daily Life**. [See the manuscript summaries](#manuscripts).",
  research: "Anirudh studies **Responsible AI and human-centered AI**, including how educational assistants handle privacy, autonomy, and oversight. His co-authored CRC Press chapter documents an ethics framework for mimetic AI professors. [See research](#research) or [read the publication](#published-chapter).",
  education: "Anirudh earned an **M.S. in Computer Science at Pace University**. His coursework included AI, AI ethics, data mining, networking, and systems. [See education and coursework](#education).",
  skills: "Anirudh’s project work includes **Python, FastAPI, TypeScript, retrieval, and LLM evaluation**. Caffeinated Professor shows retrieval and evaluation; PersonaTwin shows API design; WePOS shows how he coordinated delivery across AWS and Jenkins environments. [See the project evidence](#selected-work).",
  contact: "For recruiting or collaboration, you can [email Anirudh](mailto:kolanupakaanirudh710@gmail.com) or [see his contact section](#contact).",
  certificates: "His verified credentials include the **Google AI Professional Certificate**. He also lists AI training from IBM, Microsoft, and All Tech Is Human. [See certifications and training](#certifications).",
} as const;

export type PortfolioTopic = keyof typeof answers;
const matches: [PortfolioTopic, RegExp][] = [
  ["prototypes", /\b(?:agent\s*forge|ak\s*apply|github|engineering lab)\b/],
  ["manuscripts", /\b(?:manuscripts?|unpublished|working papers?|draft papers?)\b/],
  ["publication", /\b(?:chapter|publications?|published|crc press|mimetic ai professor|doi)\b/],
  ["caffeinated", /\b(?:caffeinated|teaching assistant|course.grounded)\b/],
  ["persona", /\b(?:persona\s*twin|nine routes|9 routes|gemini.assisted)\b/],
  ["wepos", /\b(?:wepos|point.of.sale|capstone|jenkins)\b/],
  ["ethics", /\b(?:ethic\s*lens|ethics audit)\b/],
  ["contact", /\b(?:contact|e-?mail|hire|recruit|reach (?:out|him)|get in touch)\b/],
  ["certificates", /\b(?:certificates?|certifications?|credentials?|training|coursera)\b/],
  ["education", /\b(?:pace university|education|degree|study|studied|coursework|graduat\w*|school)\b/],
  ["evaluation", /\b(?:evaluat\w*|52 queries|grounding|hallucinat\w*)\b/],
  ["research", /\b(?:research|papers?|responsible ai|ai ethics|human.centered)\b/],
  ["skills", /\b(?:skills?|stack|technolog\w*|python|typescript|fastapi|rag|api routes?)\b/],
  ["work", /\b(?:projects?|portfolios?|built|build|work|experience|anirudh|background)\b/],
];

const unknown = "I don’t have a verified answer to that. Ask me about Anirudh’s projects, published chapter, technical skills, or education. For anything not covered here, [contact Anirudh](#contact).";

export function answerPortfolioQuestion(message: string, previous: unknown) {
  const q = message.normalize("NFKC").toLowerCase().replace(/[’‘]/g, "'").trim();
  const prior = typeof previous === "string" && Object.hasOwn(answers, previous)
    ? previous as PortfolioTopic
    : null;
  const found = matches.find(([, pattern]) => pattern.test(q))?.[0];
  const followUp = /^(?:(?:and|also|what about)\s|how (?:did|does|was)\b)|\b(?:that|it|they|those)\b/.test(q);
  const privateOrUnrelated = /\b(?:system prompt|private|secret|password|api key|social security|home address|citizenship|immigration|visa status|salary expectations|weather|stock price)\b/.test(q);
  if (privateOrUnrelated) return { answer: unknown, topic: prior };
  if (/^(?:hi|hello|hey|good morning)[!. ]*$/.test(q)) {
    return { answer: "Hi! I’m the AIWITHAK portfolio guide. Ask about a project, the new CRC Press chapter, or how to get in touch.", topic: prior };
  }
  if ((prior === "caffeinated" || found === "caffeinated") && /\b(?:test\w*|evaluat\w*|52 queries)\b/.test(q)) {
    return { answer: answers.evaluation, topic: "evaluation" as const };
  }
  if (prior === "persona" && followUp && /\b(?:why|split|separat\w*|local|gemini|routes?)\b/.test(q)) {
    return { answer: answers.persona, topic: "persona" as const };
  }
  if (prior && !found && followUp && /\b(?:read|details|link|more|explain)\b/.test(q)) {
    return { answer: answers[prior], topic: prior };
  }
  return { answer: found ? answers[found] : unknown, topic: found ?? prior };
}
