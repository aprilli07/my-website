import { ArrowUpRight } from "lucide-react";
const experiences = [
  {
    company: "AuxioAI",
    title: "AI Applications Developer",
    duration: "OCT 2026 — DEC 2026",
    description: [
      "Developed an LLM pipeline extracting structured job data from transcripts with 100% accuracy across 150 evaluated fields.",
      "Implemented caller recognition and customer history retrieval using PostgreSQL, identifying 72% of returning callers with secure tenant isolation.",
      "Built an automated LLM testing framework with deterministic scoring, adversarial testing, and regression detection.",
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
    duration: "MAY 2026 — DEC 2026",
    description: [
      "Delivered ConstHub, a cloud-based reporting platform, cutting manual work 5x with $6M/year in projected savings.",
      "Deployed containerized microservices on Azure Kubernetes with autoscaling and CI/CD, maintaining 99.9% availability.",
      "Designed schema-driven forms and REST APIs supporting digital signatures, approval automation, and PDF generation.",
      "Developed a tool-calling GenAI agent integrating enterprise tools via MCP, automating form filling and natural-language queries to save 15 hrs/wk.",
      "Migrated 10K+ legacy forms and aggregated 250K+ records into interactive safety and compliance analytics.",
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
      "Delivered a production onboarding platform using Next.js and TypeScript, increasing online submissions by ~35%.",
      "Achieved a 95+ Lighthouse score and cut page load times from 3s to 1.2s through rendering and asset optimizations.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Resend", "Vercel"],
    kind: "WEB DEVELOPMENT",
    link: "https://acceleratealberta.ca",
  },
];
// Figures like 10K+, 5x, ~35%, 99.9%, 1.2s, $6M/year, 15 hrs/wk and
// "150 evaluated fields" get highlighted and count up on reveal.
const METRIC =
  /(~?\$?\d+(?:\.\d+)?[KM]?(?:[+×%]|x\b|\/year|s\b)|\d+ hrs\/wk|\d+(?= (?:evaluated )?fields))/;
function withMetrics(line: string) {
  return line.split(METRIC).map((part, i) =>
    i % 2 ? (
      <span className="metric count" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}
const badges: Record<string, { short: string; color: string }> = {
  AuxioAI: { short: "AX", color: "#6d5dfc" },
  "Ontario Power Generation": { short: "OP", color: "#0e7490" },
  "Accelerate Alberta": { short: "AA", color: "#ea580c" },
};
const sentenceCase = (text: string) =>
  text.charAt(0) + text.slice(1).toLowerCase();

export default function Experience() {
  return (
    <section id="experience" className="section section-subtle">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Where I’ve shipped</h2>
            <p className="lead">
              From energy infrastructure to AI automation, I build software that
              makes people’s everyday work measurably better.
            </p>
          </div>
        </div>
        <div className="roles">
          {experiences.map((exp, i) => (
            <article
              className="role"
              key={exp.company}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="role-side">
                <span
                  className="company-badge"
                  style={{ background: badges[exp.company]?.color }}
                  aria-hidden="true"
                >
                  {badges[exp.company]?.short}
                </span>
                <h3 className="role-company">
                  {exp.company}
                  {exp.link && (
                    <a
                      href={exp.link}
                      aria-label={`Visit ${exp.company}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </h3>
                <span className="role-dates">{formatDates(exp.duration)}</span>
                <span className="role-kind">{sentenceCase(exp.kind)}</span>
              </div>
              <div>
                <p className="role-title">{exp.title}</p>
                <ul>
                  {exp.description.map((line) => (
                    <li key={line}>{withMetrics(line)}</li>
                  ))}
                </ul>
                <div className="chips">
                  {exp.skills.map((skill) => (
                    <span className="chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// "OCT 2026 — DEC 2026" → "Oct 2026 – Dec 2026"
function formatDates(range: string) {
  return range
    .replace(/[A-Z]{3,}/g, (month) => sentenceCase(month))
    .replace(" — ", " – ");
}
