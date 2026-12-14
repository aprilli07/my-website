import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "../ProjectVisual";
import Roll from "../Roll";
import { projects } from "@/content";

const pad = (n: number) => String(n).padStart(2, "0");
const SHOWN = 6;

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-pin">
        <div className="container projects-head">
          <div className="section-head">
            <p className="label">
              <span>(03)</span> Projects
            </p>
            <h2 className="section-title">
              Selected <em>work</em>
            </h2>
          </div>
          <div className="projects-progress" aria-hidden="true">
            <span className="projects-count">
              <span className="projects-count-window">
                <span className="projects-count-track">
                  {projects.map((_, i) => (
                    <span key={i}>{pad(i + 1)}</span>
                  ))}
                </span>
              </span>
              <span>/{pad(projects.length)}</span>
            </span>
            <span className="projects-bar">
              <i />
            </span>
          </div>
        </div>
        <div className="projects-track">
          {projects.map((project, i) => {
            const href = project.link ?? project.github;
            return (
              <article className="project-card" key={project.title}>
                <a
                  className="project-cover"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  data-cursor={project.link ? "Live" : "Code"}
                  style={{ background: project.tone }}
                >
                  <span className="project-cover-inner">
                    <ProjectVisual type={project.visual} />
                  </span>
                </a>
                <div className="project-meta">
                  <span>{pad(i + 1)}</span>
                  <span>{project.category}</span>
                </div>
                <h3 className="project-title">
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <p className="project-desc">{project.description}</p>
                <div className="chips">
                  {project.tech.slice(0, SHOWN).map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > SHOWN && (
                    <span
                      className="chip chip-more"
                      title={project.tech.slice(SHOWN).join(", ")}
                    >
                      +{project.tech.length - SHOWN}
                    </span>
                  )}
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Roll>Source ↗</Roll>
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Roll>Live site ↗</Roll>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
          <a
            className="project-more"
            href="https://github.com/aprilli07"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
          >
            <span>
              More on
              <br />
              <em>GitHub</em>
            </span>
            <ArrowUpRight size={56} strokeWidth={1.2} />
          </a>
        </div>
      </div>
    </section>
  );
}
