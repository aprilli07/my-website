import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/content";

// Figures like 10K+, 5x, ~35%, 99.9%, 1.2s, $6M/year, 15 hrs/wk and
// "150 evaluated fields" get highlighted.
const METRIC =
  /(~?\$?\d+(?:\.\d+)?[KM]?(?:[+×%]|x\b|\/year|s\b)|\d+ hrs\/wk|\d+(?= (?:evaluated )?fields))/;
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

const pad = (n: number) => String(n).padStart(2, "0");

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <header className="section-head">
          <p className="label">
            <span>(02)</span> Experience
          </p>
          <h2 className="section-title">
            Where I’ve <em>shipped</em>
          </h2>
        </header>
        <div className="exp-layout">
          <aside className="exp-aside" aria-hidden="true">
            <div className="exp-counter">
              <span className="exp-counter-window">
                <span className="exp-counter-track">
                  {experiences.map((_, i) => (
                    <span key={i}>{pad(i + 1)}</span>
                  ))}
                </span>
              </span>
              <span className="exp-counter-total">/{pad(experiences.length)}</span>
            </div>
            <ul className="exp-index">
              {experiences.map((role) => (
                <li key={role.company}>{role.company}</li>
              ))}
            </ul>
          </aside>
          <div className="exp-list">
            {experiences.map((role) => (
              <article className="exp-item" key={role.company}>
                <span className="exp-line" aria-hidden="true" />
                <div className="exp-head">
                  <h3 className="exp-company">
                    {role.link ? (
                      <a
                        href={role.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Visit"
                      >
                        {role.company}
                        <ArrowUpRight className="exp-arrow" size={28} />
                      </a>
                    ) : (
                      role.company
                    )}
                  </h3>
                  <span className="exp-dates">{role.dates}</span>
                </div>
                <p className="exp-role">
                  {role.title} <span>— {role.kind}</span>
                </p>
                <ul className="exp-points">
                  {role.points.map((point) => (
                    <li key={point}>{withMetrics(point)}</li>
                  ))}
                </ul>
                <div className="chips">
                  {role.skills.map((skill) => (
                    <span className="chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
