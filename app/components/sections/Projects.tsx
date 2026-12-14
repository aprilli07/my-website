import { ArrowUpRight, Github } from "lucide-react";
import ProjectVisual from "../ProjectVisual";

const projects = [
  {
    title: "Tangent",
    category: "AI · Content discovery",
    description:
      "Follow the rabbit hole. An AI content discovery engine that maps 200K concepts and recommends where your curiosity should go next.",
    tech: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Kafka",
      "PostgreSQL",
      "pgvector",
      "LightGBM",
      "Terraform",
      "EC2",
      "S3",
      "Docker",
      "React Native",
    ],
    github: "https://github.com/aprilli07/tangent",
    visual: "graph",
  },
  {
    title: "Earnings Voice Alpha",
    category: "ML · Stock return prediction",
    description:
      "Listen between the lines. Turning how executives sound on earnings calls into signals for predicting stock returns.",
    tech: [
      "Python",
      "PyTorch",
      "Whisper",
      "pyannote",
      "openSMILE",
      "FinBERT",
      "LightGBM",
      "DuckDB",
      "PyArrow",
      "FFmpeg",
      "pytest",
    ],
    github: "https://github.com/aprilli07/earnings-voice-alpha",
    visual: "earnings",
  },
  {
    title: "CityWatch",
    category: "AI · HackCanada 2026",
    description:
      "A smarter lens on the city. AI-powered infrastructure monitoring and prediction, built for the places we call home.",
    tech: [
      "Python",
      "TypeScript",
      "React Native",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "OpenCV",
      "FastAPI",
      "PostgreSQL",
      "GeoPandas",
      "PostGIS",
    ],
    github: "https://github.com/aprilli07/CityWatch",
    visual: "city",
  },
  {
    title: "NutriLens",
    category: "Mobile · Technova 2025",
    description:
      "Know what’s on your plate. A barcode-scanning mobile app that checks food against your dietary needs, built with a team of four.",
    tech: [
      "React Native",
      "TypeScript",
      "Expo",
      "Node.js",
      "MySQL",
      "Gemini API",
    ],
    github: "https://github.com/aprilli07/NutriLens",
    visual: "nutrition",
  },
  {
    title: "MailGest",
    category: "AI · Productivity",
    description:
      "Less inbox. More clarity. An AI-powered web app that summarizes your emails and sorts them by priority.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "GCP",
      "Gemini API",
      "OAuth",
    ],
    github: "https://github.com/aprilli07/MailGest",
    link: "https://mail-gest.vercel.app/",
    visual: "mail",
  },
  {
    title: "Guess Who",
    category: "Java · Desktop game",
    description:
      "A familiar game, built from scratch. Bringing the classic character-guessing board game to the desktop.",
    tech: ["Java", "Swing", "AWT"],
    github: "https://github.com/aprilli07/GuessWho",
    visual: "game",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Projects</p>
            <h2>Selected work</h2>
            <p className="lead">
              Things I’ve built to solve real problems, from ML research and
              recommendation engines to hackathon-winning apps.
            </p>
          </div>
          <a
            className="text-link"
            href="https://github.com/aprilli07"
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic
          >
            View all on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="project-list">
          {projects.map((project, i) => (
            <article className="project-row" key={project.title} data-index={i}>
              <div className="project-row-cover">
                <ProjectVisual type={project.visual} />
              </div>
              <span className="project-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="project-main">
                <h3>
                  <a
                    href={project.link ?? project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                </h3>
                <p>{project.description}</p>
                <div className="chips">
                  {project.tech.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-side">
                <span className="project-category">{project.category}</span>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} /> Source
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ArrowUpRight size={16} /> Live site
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* Desktop: the hovered project's cover follows the cursor. */}
      <div className="project-preview" aria-hidden="true">
        {projects.map((project) => (
          <div className="preview-item" key={project.title}>
            <ProjectVisual type={project.visual} />
          </div>
        ))}
      </div>
    </section>
  );
}
