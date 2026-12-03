import { ArrowUpRight } from "lucide-react";
const experiences = [
  {
    company: "AuxioAI",
    title: "AI Applications Developer",
    duration: "OCT 2026 — PRESENT",
    description: [
      "Architected an LLM pipeline extracting structured job data from transcripts with 100% accuracy across 150 fields.",
      "Implemented caller recognition, identifying 72% of returning callers, with identity matching, customer history retrieval, and tenant isolation.",
      "Built an automated LLM evaluation framework with deterministic scoring, adversarial testing, and regression detection.",
    ],
    skills: [
      "Python",
      "FastAPI",
      "Pydantic",
      "PostgreSQL",
      "TypeScript",
      "OpenRouter",
    ],
    kind: "INTELLIGENT SYSTEMS",
  },
  {
    company: "Ontario Power Generation",
    title: "Software Developer",
    duration: "MAY 2026 — PRESENT",
    description: [
      "Shipped ConstHub, a schema-driven reporting platform, cutting manual work 5x and $6M/year in projected savings.",
      "Built a tool-calling LLM agent for automated form filling and natural-language dashboard queries, saving 15 hrs/wk.",
      "Developed a Model Context Protocol (MCP) server exposing enterprise tools and resources, reducing agent hallucinations from 12% to 3%.",
      "Migrated 10K+ legacy forms and aggregated 250K+ records into interactive safety analytics covering criticality trends, deficiencies, and compliance metrics.",
    ],
    skills: [
      "TypeScript",
      "React",
      "C#",
      "ASP.NET Core",
      "Azure",
      "Docker",
      "Kubernetes",
      "LiteLLM",
      "OpenAI SDK",
    ],
    kind: "ENTERPRISE & PROJECT OFFICE APPLICATIONS",
  },
  {
    company: "Accelerate Alberta",
    title: "Software Developer",
    duration: "JAN 2026 — MAR 2026",
    description: [
      "Built and launched a production lead-capture and onboarding website, increasing online submissions by ~35%.",
      "Achieved a 95+ Lighthouse score and cut page load times from ~3s to ~1.2s through rendering and asset optimizations.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Resend", "Vercel"],
    kind: "WEB DEVELOPMENT",
    link: "https://acceleratealberta.ca",
  },
];
// Figures like 10K+, 5x, ~35%, ~1.2s, $6M/year, 15 hrs/wk and "150 fields"
// get highlighted and count up on reveal.
const METRIC =
  /(~?\$?\d+[KM]?(?:[+×%]|x\b|\/year)|~\d+(?:\.\d+)?s\b|\d+ hrs\/wk|\d+(?= fields))/;
function withMetrics(line: string) {
  return line.split(METRIC).map((part, i) =>
    i % 2 ? (
      <span className="metric" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
export default function Experience() {
  return (
    <section id="experience" className="experience light-section">
      <div className="section-top" data-reveal>
        <span className="eyebrow">01 / THE JOURNEY</span>
        <span className="eyebrow">REAL TEAMS. REAL IMPACT.</span>
      </div>
      <div className="section-heading" data-reveal>
        <h2>
          Good code.
          <br />
          <span className="serif">Real-world impact.</span>
        </h2>
        <p>
          From energy infrastructure to AI automation,
          <br />I build software that makes people’s
          <br />
          everyday work a little better.
        </p>
      </div>
      <div className="experience-list">
        <div className="experience-line" />
        <span className="line-star" aria-hidden="true">
          ✳
        </span>
        {experiences.map((exp, i) => (
          <article className="experience-row" key={exp.company} data-reveal>
            <div className="experience-date">
              <span className="timeline-dot" />
              <span>{exp.duration}</span>
              <span className="experience-number">0{i + 1}</span>
            </div>
            <div className="experience-content">
              <p className="eyebrow experience-kind">{exp.kind}</p>
              <h3>
                <span className="company">{exp.company}</span>
                {exp.link && (
                  <a
                    href={exp.link}
                    aria-label="Visit Accelerate Alberta"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight size={24} />
                  </a>
                )}
              </h3>
              <p className="experience-role">{exp.title}</p>
              <ul>
                {exp.description.map((line) => (
                  <li key={line}>{withMetrics(line)}</li>
                ))}
              </ul>
              <div className="tags">
                {exp.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="resume-strip" id="resume" data-reveal>
        <div>
          <span className="eyebrow">THE FULL STORY, ON PAPER.</span>
          <h3>Like what you’re seeing?</h3>
        </div>
        <div className="resume-paper" aria-hidden="true">
          <b>AL✳</b>
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <a
          className="dark-button"
          href="/April_Li_Resume.pdf"
          download
          data-magnetic
        >
          Download my résumé <ArrowDownIcon />
        </a>
      </div>
    </section>
  );
}
function ArrowDownIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
    </svg>
  );
}
