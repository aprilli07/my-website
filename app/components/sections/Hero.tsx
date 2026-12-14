import { ArrowDown, ArrowRight } from "lucide-react";

const companies = [
  { name: "AuxioAI", short: "AX" },
  { name: "Ontario Power Generation", short: "OP" },
  { name: "Accelerate Alberta", short: "AA" },
  { name: "University of Waterloo", short: "UW" },
];

const stats = [
  { value: "$6M/year", label: "Projected savings from ConstHub at OPG" },
  { value: "99.9%", label: "Availability on Azure Kubernetes" },
  { value: "100%", label: "LLM extraction accuracy across 150 fields" },
  { value: "250K+", label: "Records turned into safety analytics" },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-glow two" />
      </div>
      <div className="container">
        <a className="hero-pill" href="#contact" data-hero>
          <span className="status-dot live" />
          Open to new opportunities
          <b>
            Let’s talk <ArrowRight size={13} />
          </b>
        </a>
        <h1 className="hero-title" data-hero>
          Building reliable software and{" "}
          <span className="gradient-text">practical AI.</span>
        </h1>
        <p className="hero-sub" data-hero>
          I’m <strong>April Li</strong>, a Computer Science student at the
          University of Waterloo. I ship production software, from cloud
          platforms at Ontario Power Generation to LLM pipelines at AuxioAI.
        </p>
        <div className="hero-actions" data-hero>
          <a className="button button-primary" href="#projects">
            View my work <ArrowRight size={16} className="nudge" />
          </a>
          <a
            className="button button-secondary"
            href="/April_Li_Resume.pdf"
            download
          >
            Download résumé <ArrowDown size={16} className="nudge-down" />
          </a>
        </div>
        <div className="logo-cloud" data-hero>
          <p>Experience at</p>
          <div className="logo-row">
            {companies.map((company) => (
              <span key={company.name}>
                <i aria-hidden="true">{company.short}</i>
                {company.name}
              </span>
            ))}
          </div>
        </div>
        <div className="stats" data-hero>
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong className="count">{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
