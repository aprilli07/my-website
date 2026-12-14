import { BrainCircuit, Cloud, Code2, Layers, Server } from "lucide-react";

const groups = [
  {
    title: "AI & machine learning",
    blurb: "LLM pipelines, agents, evaluation, and classic ML models.",
    icon: BrainCircuit,
    wide: true,
    tools: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "LightGBM",
      "Whisper",
      "FinBERT",
      "LiteLLM",
      "OpenAI SDK",
      "OpenRouter",
      "MCP",
      "pgvector",
    ],
  },
  {
    title: "Languages",
    blurb: "What I reach for day to day.",
    icon: Code2,
    tools: ["Python", "TypeScript", "Java", "C#", "SQL"],
  },
  {
    title: "Frontend & mobile",
    blurb: "Fast, accessible interfaces.",
    icon: Layers,
    tools: ["React", "Next.js", "React Native", "Vercel"],
  },
  {
    title: "Backend & data",
    blurb: "APIs, event streams, and the data behind them.",
    icon: Server,
    tools: [
      "FastAPI",
      "Spring Boot",
      "ASP.NET Core",
      "Kafka",
      "PostgreSQL",
      "DuckDB",
    ],
  },
  {
    title: "Cloud & DevOps",
    blurb: "Containerized services that stay up.",
    icon: Cloud,
    tools: ["Azure", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
  },
];

export default function Toolkit() {
  return (
    <section id="toolkit" className="section section-subtle">
      <div className="container">
        <div className="section-header" data-reveal>
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2>The stack behind the work</h2>
            <p className="lead">
              Full-stack by default, with a focus on AI systems and the cloud
              infrastructure that keeps them reliable.
            </p>
          </div>
        </div>
        <div className="toolkit">
          {groups.map(({ icon: Icon, ...group }) => (
            <div
              className={`tool-group${group.wide ? " wide" : ""}`}
              key={group.title}
              data-reveal
            >
              <span className="tool-icon">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
              <div className="chips">
                {group.tools.map((tool) => (
                  <span className="chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
